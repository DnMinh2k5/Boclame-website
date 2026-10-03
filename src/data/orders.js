// ===== BÓC LÀ MÊ – Order Management & Financial Calculator for Admin =====
export const initialOrders = [
  {
    orderId: "BLM-88219",
    createdAt: "02/10/2026 14:15",
    customer: {
      fullName: "Nguyễn Văn Tuấn",
      phone: "0987654321",
      email: "tuan.nguyen@gmail.com",
      address: "Số 25 ngõ 180 Hoàng Quốc Việt",
      province: "Hà Nội",
      note: "Giao giờ hành chính, bọc seal chống sốc cẩn thận giúp mình",
    },
    paymentMethod: "cod",
    shippingMethod: "standard",
    shippingFee: 25000,
    status: "delivering", // pending, processing, delivering, completed, cancelled
    items: [
      { id: 1, code: "SP01", name: "Blindbox hộp mù bí ẩn Capybara", quantity: 2, price: 19000 },
      { id: 2, code: "SP02", name: "Blindbox hộp mù bí ẩn Zootopia", quantity: 1, price: 19000 },
    ],
  },
  {
    orderId: "BLM-90432",
    createdAt: "02/10/2026 11:30",
    customer: {
      fullName: "Trần Thị Mai Anh",
      phone: "0912345678",
      email: "maianh.tran@yahoo.com",
      address: "Chung cư Vinhomes Central Park, P. 22",
      province: "TP. Hồ Chí Minh",
      note: "Gọi trước khi tới 15 phút",
    },
    paymentMethod: "qr",
    shippingMethod: "express",
    shippingFee: 40000,
    status: "completed",
    items: [
      { id: 3, code: "SP03", name: "Blindbox hộp mù bí ẩn nhân vật Brainrot", quantity: 3, price: 19000 },
      { id: 4, code: "SP04", name: "Blindbox hộp mù bí ẩn Thần tài", quantity: 2, price: 19000 },
    ],
  },
  {
    orderId: "BLM-76120",
    createdAt: "01/10/2026 16:45",
    customer: {
      fullName: "Lê Hoàng Phúc",
      phone: "0938889999",
      email: "phucle.work@gmail.com",
      address: "Số 12 đường 3/2, Phường Xuân Khánh",
      province: "Cần Thơ",
      note: "Mua làm quà sinh nhật cho em gái",
    },
    paymentMethod: "momo",
    shippingMethod: "standard",
    shippingFee: 25000,
    status: "completed",
    items: [
      { id: 1, code: "SP01", name: "Blindbox hộp mù bí ẩn Capybara", quantity: 4, price: 19000 },
      { id: 4, code: "SP04", name: "Blindbox hộp mù bí ẩn Thần tài", quantity: 2, price: 19000 },
    ],
  },
  {
    orderId: "BLM-65901",
    createdAt: "01/10/2026 09:10",
    customer: {
      fullName: "Phạm Hải Đăng",
      phone: "0977112233",
      email: "dang.pham@gmail.com",
      address: "105 Lê Lợi, P. Thạch Thang",
      province: "Đà Nẵng",
      note: "Đóng gói kỹ",
    },
    paymentMethod: "cod",
    shippingMethod: "standard",
    shippingFee: 25000,
    status: "processing",
    items: [
      { id: 2, code: "SP02", name: "Blindbox hộp mù bí ẩn Zootopia", quantity: 2, price: 19000 },
      { id: 3, code: "SP03", name: "Blindbox hộp mù bí ẩn nhân vật Brainrot", quantity: 1, price: 19000 },
    ],
  },
];

// Helper: Calculate complete financials for an order
export function calculateOrderFinancials(order, products = []) {
  let totalRevenue = 0;
  let totalCostPrice = 0;
  let totalExtraCost = 0;
  let totalCombinedCost = 0;
  let totalBoxes = 0;

  const itemDetails = (order.items || []).map(item => {
    // Match with current product master data
    const master = products.find(p => p.id === item.id || p.code === item.code) || {
      costPrice: 0,
      extraCost: 0,
      totalCost: 0,
      price: item.price || 19000,
      unit: "Hộp"
    };

    const qty = item.quantity || 1;
    const unitsPerPack = item.unitsPerPack || 1;
    const totalUnits = qty * unitsPerPack;
    const price = item.price || master.price || 19000;
    const itemRevenue = qty * price;
    const itemCostPrice = totalUnits * master.costPrice;
    const itemExtraCost = totalUnits * master.extraCost;
    const itemTotalCost = totalUnits * master.totalCost;
    const itemProfit = itemRevenue - itemTotalCost;
    const itemMargin = itemRevenue > 0 ? (itemProfit / itemRevenue) * 100 : 0;

    totalRevenue += itemRevenue;
    totalCostPrice += itemCostPrice;
    totalExtraCost += itemExtraCost;
    totalCombinedCost += itemTotalCost;
    totalBoxes += totalUnits;

    return {
      ...item,
      unitsPerPack,
      totalUnits,
      code: master.code || item.code,
      unit: master.unit || "Hộp",
      price,
      costPrice: master.costPrice,
      extraCost: master.extraCost,
      totalCost: master.totalCost,
      itemRevenue,
      itemCostPrice,
      itemExtraCost,
      itemTotalCost,
      itemProfit,
      itemMargin,
    };
  });

  const totalProfit = totalRevenue - totalCombinedCost;
  const overallMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;

  return {
    ...order,
    totalBoxes,
    totalRevenue,
    totalCostPrice,
    totalExtraCost,
    totalCombinedCost,
    totalProfit,
    overallMargin,
    itemDetails,
  };
}

// LocalStorage Persistence helpers
const STORAGE_KEY = 'boc_la_me_orders_v1';

export function getStoredOrders() {
  if (typeof window === 'undefined') {
    return initialOrders;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialOrders));
      return initialOrders;
    }
    const parsed = JSON.parse(raw);
    return parsed;
  } catch (err) {
    console.error("Error reading orders:", err);
    return initialOrders;
  }
}

export function saveNewOrder(order) {
  if (typeof window === 'undefined') return order;

  try {
    const current = getStoredOrders();
    const formatted = {
      ...order,
      orderId: order.orderId || ('BLM-' + Math.floor(100000 + Math.random() * 900000)),
      createdAt: order.createdAt || new Date().toLocaleString('vi-VN', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      }),
      status: order.status || 'pending',
    };
    const updated = [formatted, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return formatted;
  } catch (err) {
    console.error("Error saving new order:", err);
    return order;
  }
}

export function updateOrderStatusInStorage(orderId, newStatus) {
  if (typeof window === 'undefined') return;
  try {
    const current = getStoredOrders();
    const updated = current.map(ord => ord.orderId === orderId ? { ...ord, status: newStatus } : ord);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error("Error updating order status:", err);
  }
}

export function resetOrdersToDefault() {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialOrders));
  return initialOrders;
}
