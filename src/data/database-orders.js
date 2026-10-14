import 'server-only';

export function mapDatabaseOrder(row) {
  return {
    orderId: row.order_id,
    createdAt: new Date(row.created_at).toLocaleString('vi-VN', {
      day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
    }),
    customer: row.customer,
    paymentMethod: row.payment_method,
    shippingMethod: row.shipping_method,
    shippingFee: row.shipping_fee,
    discount: row.discount,
    couponCode: row.coupon_code,
    total: row.total,
    status: row.status,
    items: row.items,
  };
}

