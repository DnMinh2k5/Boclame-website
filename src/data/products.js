// ===== BÓC LÀ MÊ – Product & Pricing Data Store =====

export const products = [
  {
    id: 1,
    code: "SP01",
    slug: "blindbox-hop-mu-bi-an-capybara",
    name: "Blindbox hộp mù bí ẩn Capybara",
    shortName: "Hộp mù Capybara",
    unit: "Hộp",
    price: 15000,
    originalPrice: 25000,
    packPricing: {
      single: { price: 15000, units: 1, label: "1 Hộp lẻ", sub: "Mở thử 1 bé" },
      combo3: { price: 38000, units: 3, label: "Combo 3 hộp", sub: "Tiết kiệm 7k" },
      combo6: { price: 72000, units: 6, label: "Combo 6 hộp", sub: "Tiết kiệm 18k" },
      set24: { price: 216000, units: 24, label: "Nguyên set 24 hộp", sub: "Bóc thả ga" },
    },
    collection: "Bộ sưu tập Capybara Chill",
    category: "capybara",
    image: "/images/product-capybara-display.jpg",
    images: [
      "/images/product-capybara-display.jpg",
      "/images/products/capy-1.jpg",
      "/images/products/capy-2.jpg",
      "/images/products/capy-3.jpg",
      "/images/products/capy-4.jpg",
      "/images/products/capy-5.jpg",
      "/images/products/capy-6.jpg",
    ],
    stock: 48,
    totalStock: 60,
    badges: ["hot", "sale"],
    description: "Hộp mù Capybara dễ thương với nhiều mẫu ngẫu nhiên: Capybara đội cam, tắm bồn, đeo balo rùa... Chất liệu PVC an toàn, để bàn học hay bàn làm việc rất xinh.",
    models: 8,
    secretModels: 1,
    size: "6-8cm",
    material: "Nhựa PVC an toàn",
    brand: "Bóc Là Mê",
    reviews: { avg: 5.0, count: 0, stars: [0, 0, 0, 0, 0] },
  },
  {
    id: 2,
    code: "SP02",
    slug: "blindbox-hop-mu-bi-an-zootopia",
    name: "Blindbox hộp mù bí ẩn Zootopia",
    shortName: "Hộp mù Zootopia",
    unit: "Hộp",
    price: 15000,
    originalPrice: 25000,
    packPricing: {
      single: { price: 15000, units: 1, label: "1 Hộp lẻ", sub: "Mở thử 1 bé" },
      combo3: { price: 38000, units: 3, label: "Combo 3 hộp", sub: "Tiết kiệm 7k" },
      combo6: { price: 72000, units: 6, label: "Combo 6 hộp", sub: "Tiết kiệm 18k" },
      set24: { price: 216000, units: 24, label: "Nguyên set 24 hộp", sub: "Bóc thả ga" },
    },
    collection: "Bộ sưu tập Zootopia",
    category: "zootopia",
    image: "/images/product-zootopia-display.jpg",
    images: [
      "/images/product-zootopia-display.jpg",
    ],
    stock: 0,
    totalStock: 50,
    badges: ["new"],
    description: "Hộp mù Zootopia với các nhân vật quen thuộc: thỏ Judy, cáo Nick, lười Flash... Mô hình nhỏ gọn, chi tiết sắc nét.",
    models: 8,
    secretModels: 1,
    size: "6-8.5cm",
    material: "PVC",
    brand: "Bóc Là Mê",
    reviews: { avg: 5.0, count: 0, stars: [0, 0, 0, 0, 0] },
  },
  {
    id: 3,
    code: "SP03",
    slug: "blindbox-hop-mu-bi-an-nhan-vat-brainrot",
    name: "Blindbox hộp mù bí ẩn nhân vật Brainrot",
    shortName: "Hộp mù Meme Brainrot",
    unit: "Hộp",
    price: 9000,
    originalPrice: 15000,
    packPricing: {
      single: { price: 9000, units: 1, label: "1 Hộp lẻ", sub: "Chỉ 9k/hộp" },
      combo3: { price: 22000, units: 3, label: "Combo 3 hộp", sub: "Tiết kiệm 5k" },
      combo6: { price: 43000, units: 6, label: "Combo 6 hộp", sub: "Tiết kiệm 11k" },
      set24: { price: 129000, units: 24, label: "Nguyên set 24 hộp", sub: "Cực hời" },
    },
    collection: "Bộ sưu tập Meme Brainrot",
    category: "brainrot",
    image: "/images/product-brainrot-display.jpg",
    images: [
      "/images/product-brainrot-display.jpg",
      "/images/products/brainrot-1.jpg",
      "/images/products/brainrot-2.jpg",
      "/images/products/brainrot-3.jpg",
      "/images/products/brainrot-4.jpg",
      "/images/products/brainrot-5.jpg",
      "/images/products/brainrot-6.jpg",
    ],
    stock: 52,
    totalStock: 60,
    badges: ["hot", "sale"],
    description: "Hộp mù meme Brainrot siêu bựa và hài hước. Tượng mô hình đúc đặc cầm chắc tay, biểu cảm độc lạ mang lại tiếng cười vui vẻ.",
    models: 10,
    secretModels: 2,
    size: "5.5-8cm",
    material: "PVC đúc đặc",
    brand: "Bóc Là Mê",
    reviews: { avg: 5.0, count: 0, stars: [0, 0, 0, 0, 0] },
  },
  {
    id: 4,
    code: "SP04",
    slug: "blindbox-hop-mu-bi-an-than-tai",
    name: "Blindbox hộp mù bí ẩn Thần tài",
    shortName: "Hộp mù Thần Tài May Mắn",
    unit: "Hộp",
    price: 20000,
    originalPrice: 30000,
    packPricing: {
      single: { price: 20000, units: 1, label: "1 Hộp lẻ", sub: "20k/hộp" },
      combo3: { price: 51000, units: 3, label: "Combo 3 hộp", sub: "Tiết kiệm 9k" },
      combo6: { price: 96000, units: 6, label: "Combo 6 hộp", sub: "Tiết kiệm 24k" },
      set24: { price: 288000, units: 24, label: "Nguyên set 24 hộp", sub: "Đủ bộ lộc" },
    },
    collection: "Bộ sưu tập Thần Tài May Mắn",
    category: "thantai",
    image: "/images/product-thantai-display.jpg",
    images: [
      "/images/product-thantai-display.jpg",
      "/images/products/thantai-1.jpg",
      "/images/products/thantai-2.jpg",
      "/images/products/thantai-3.jpg",
      "/images/products/thantai-4.jpg",
      "/images/products/thantai-5.jpg",
      "/images/products/thantai-6.jpg",
    ],
    stock: 0,
    totalStock: 50,
    badges: ["new", "hot"],
    description: "Hộp mù Thần Tài rước lộc may mắn, chi tiết mạ ánh kim vàng sáng đẹp, rất thích hợp để bàn làm việc lấy vía buôn may bán đắt.",
    models: 8,
    secretModels: 1,
    size: "6-8cm",
    material: "Resin mạ ánh kim",
    brand: "Bóc Là Mê",
    reviews: { avg: 5.0, count: 0, stars: [0, 0, 0, 0, 0] },
  },
];

export const categories = [
  { id: "brainrot", name: "Meme Brainrot (9k)", badge: "9k/hộp", color: "cat-purple" },
  { id: "capybara", name: "Capybara Chill (15k)", badge: "15k/hộp", color: "cat-yellow" },
  { id: "thantai", name: "Thần Tài May Mắn (20k)", badge: "20k/hộp", color: "cat-pink" },
  { id: "zootopia", name: "Zootopia Đáng Yêu", badge: "Bộ sưu tập", color: "cat-mint" },
];

// Feedback / Unbox reviews cleared for shop to add later
export const unboxReviews = [];

// Helper: format price for customer display
export function formatPrice(price) {
  if (price === null || price === undefined) return '';
  return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
}

// Helper: format exact VND for admin display (e.g. "10.976 vnđ")
export function formatAdminPrice(amount) {
  if (amount === null || amount === undefined) return '0 vnđ';
  return new Intl.NumberFormat('vi-VN').format(Math.round(amount)) + ' vnđ';
}

// Badge labels
export const badgeLabels = {
  new: "Mới",
  hot: "Hot",
  low: "Sắp hết",
  sale: "Ưu đãi",
};

// Badge classes
export const badgeClasses = {
  new: "badge-new",
  hot: "badge-hot",
  low: "badge-low",
  sale: "badge-sale",
};
