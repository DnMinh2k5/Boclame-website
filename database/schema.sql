-- Chạy một lần trong Neon Console → SQL Editor sau khi tạo database.

CREATE SEQUENCE IF NOT EXISTS blm_order_number_seq START WITH 100001;

CREATE TABLE IF NOT EXISTS blm_inventory (
  product_id INTEGER PRIMARY KEY,
  stock INTEGER NOT NULL CHECK (stock >= 0),
  total_stock INTEGER NOT NULL CHECK (total_stock >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS blm_inventory_movements (
  id BIGSERIAL PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES blm_inventory(product_id),
  movement_type TEXT NOT NULL CHECK (movement_type IN ('inbound', 'adjustment', 'sale', 'return')),
  quantity INTEGER NOT NULL,
  order_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS blm_orders (
  order_id TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  customer JSONB NOT NULL,
  payment_method TEXT NOT NULL,
  shipping_method TEXT NOT NULL,
  shipping_fee INTEGER NOT NULL DEFAULT 0 CHECK (shipping_fee >= 0),
  discount INTEGER NOT NULL DEFAULT 0 CHECK (discount >= 0),
  coupon_code TEXT,
  total INTEGER NOT NULL CHECK (total >= 0),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'delivering', 'completed', 'cancelled')),
  items JSONB NOT NULL
);

CREATE INDEX IF NOT EXISTS blm_orders_created_at_idx ON blm_orders (created_at DESC);
CREATE INDEX IF NOT EXISTS blm_inventory_movements_product_idx ON blm_inventory_movements (product_id, created_at DESC);

CREATE OR REPLACE FUNCTION blm_place_order(p_order JSONB)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
  v_order_id TEXT := 'BLM-' || nextval('blm_order_number_seq')::TEXT;
  v_item JSONB;
  v_product_id INTEGER;
  v_quantity INTEGER;
  v_created_at TIMESTAMPTZ := NOW();
  v_status TEXT := COALESCE(p_order->>'status', 'pending');
BEGIN
  IF jsonb_typeof(p_order->'items') <> 'array' OR jsonb_array_length(p_order->'items') = 0 THEN
    RAISE EXCEPTION 'EMPTY_ORDER';
  END IF;

  FOR v_item IN SELECT value FROM jsonb_array_elements(p_order->'items')
  LOOP
    v_product_id := COALESCE(
      (v_item->>'productId')::INTEGER,
      (SPLIT_PART(v_item->>'id', '-', 1))::INTEGER,
      (v_item->>'id')::INTEGER
    );
    v_quantity := COALESCE(
      (v_item->>'unitsDeducted')::INTEGER,
      (v_item->>'quantity')::INTEGER
    );
    IF v_quantity < 1 OR v_quantity > 1000 THEN RAISE EXCEPTION 'INVALID_QUANTITY'; END IF;

    UPDATE blm_inventory
      SET stock = stock - v_quantity, updated_at = v_created_at
      WHERE product_id = v_product_id AND stock >= v_quantity;
    IF NOT FOUND THEN RAISE EXCEPTION 'OUT_OF_STOCK:%', v_product_id; END IF;

    INSERT INTO blm_inventory_movements (product_id, movement_type, quantity, order_id, created_at)
      VALUES (v_product_id, 'sale', -v_quantity, v_order_id, v_created_at);
  END LOOP;

  INSERT INTO blm_orders (order_id, created_at, customer, payment_method, shipping_method, shipping_fee, discount, coupon_code, total, status, items)
    VALUES (v_order_id, v_created_at, p_order->'customer', p_order->>'paymentMethod', p_order->>'shippingMethod',
      (p_order->>'shippingFee')::INTEGER, (p_order->>'discount')::INTEGER, NULLIF(p_order->>'couponCode', ''),
      (p_order->>'total')::INTEGER, v_status, p_order->'items');

  RETURN jsonb_build_object('orderId', v_order_id, 'createdAt', v_created_at, 'status', v_status);
END;
$$;

CREATE OR REPLACE FUNCTION blm_receive_stock(p_product_id INTEGER, p_quantity INTEGER, p_mode TEXT)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
  v_row blm_inventory%ROWTYPE;
  v_type TEXT;
BEGIN
  IF p_mode NOT IN ('add', 'set', 'set_total') OR p_quantity < 0 OR (p_mode = 'add' AND p_quantity = 0) OR p_quantity > 1000000 THEN
    RAISE EXCEPTION 'INVALID_STOCK_INPUT';
  END IF;

  UPDATE blm_inventory
    SET stock = CASE WHEN p_mode = 'set' THEN p_quantity ELSE stock + CASE WHEN p_mode = 'add' THEN p_quantity ELSE 0 END END,
        total_stock = CASE WHEN p_mode = 'set_total' THEN p_quantity WHEN p_mode = 'set' THEN GREATEST(total_stock, p_quantity) ELSE total_stock + p_quantity END,
        updated_at = NOW()
    WHERE product_id = p_product_id
    RETURNING * INTO v_row;
  IF NOT FOUND THEN RETURN jsonb_build_object('error', 'Không tìm thấy sản phẩm trong kho.'); END IF;

  v_type := CASE WHEN p_mode = 'set_total' THEN 'adjustment_total' WHEN p_mode = 'set' THEN 'adjustment' ELSE 'inbound' END;
  INSERT INTO blm_inventory_movements (product_id, movement_type, quantity)
    VALUES (p_product_id, v_type, p_quantity);
  RETURN jsonb_build_object('productId', v_row.product_id, 'stock', v_row.stock, 'totalStock', v_row.total_stock);
END;
$$;

CREATE OR REPLACE FUNCTION blm_update_order_status(p_order_id TEXT, p_new_status TEXT)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
  v_order blm_orders%ROWTYPE;
  v_item JSONB;
  v_product_id INTEGER;
  v_quantity INTEGER;
BEGIN
  IF p_new_status NOT IN ('pending', 'processing', 'delivering', 'completed', 'cancelled') THEN RAISE EXCEPTION 'INVALID_STATUS'; END IF;
  SELECT * INTO v_order FROM blm_orders WHERE order_id = p_order_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ORDER_NOT_FOUND:%', p_order_id; END IF;
  IF p_new_status = 'cancelled' AND v_order.status IN ('delivering', 'completed') THEN
    RAISE EXCEPTION 'CANNOT_CANCEL_SHIPPED_ORDER';
  END IF;

  IF p_new_status = 'cancelled' AND v_order.status <> 'cancelled' THEN
    FOR v_item IN SELECT value FROM jsonb_array_elements(v_order.items)
    LOOP
      v_product_id := COALESCE(
        (v_item->>'productId')::INTEGER,
        (SPLIT_PART(v_item->>'id', '-', 1))::INTEGER,
        (v_item->>'id')::INTEGER
      );
      v_quantity := COALESCE(
        (v_item->>'unitsDeducted')::INTEGER,
        (v_item->>'quantity')::INTEGER
      );
      UPDATE blm_inventory SET stock = stock + v_quantity, updated_at = NOW()
        WHERE product_id = v_product_id;
      INSERT INTO blm_inventory_movements (product_id, movement_type, quantity, order_id)
        VALUES (v_product_id, 'return', v_quantity, p_order_id);
    END LOOP;
  END IF;

  IF v_order.status = 'cancelled' AND p_new_status <> 'cancelled' THEN
    FOR v_item IN SELECT value FROM jsonb_array_elements(v_order.items)
    LOOP
      v_product_id := COALESCE(
        (v_item->>'productId')::INTEGER,
        (SPLIT_PART(v_item->>'id', '-', 1))::INTEGER,
        (v_item->>'id')::INTEGER
      );
      v_quantity := COALESCE(
        (v_item->>'unitsDeducted')::INTEGER,
        (v_item->>'quantity')::INTEGER
      );
      UPDATE blm_inventory SET stock = stock - v_quantity, updated_at = NOW()
        WHERE product_id = v_product_id AND stock >= v_quantity;
      IF NOT FOUND THEN RAISE EXCEPTION 'OUT_OF_STOCK:%', v_product_id; END IF;
      INSERT INTO blm_inventory_movements (product_id, movement_type, quantity, order_id)
        VALUES (v_product_id, 'sale', -v_quantity, p_order_id);
    END LOOP;
  END IF;

  UPDATE blm_orders SET status = p_new_status WHERE order_id = p_order_id;
  RETURN jsonb_build_object('success', TRUE, 'orderId', p_order_id, 'status', p_new_status);
END;
$$;
