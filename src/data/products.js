// ===== BÓC LÀ MÊ – Product & Pricing Data Store =====

export const products = [
  {
    id: 1,
    code: "SP01",
    slug: "blindbox-hop-mu-bi-an-capybara",
    name: "Blindbox hộp mù bí ẩn Capybara",
    shortName: "Hộp mù Capybara",
    unit: "Hộp",
    // Customer price (ONLY this is shown to buyers)
    price: 19000,
    originalPrice: 29000,
    // Product details
    collection: "Bộ sưu tập Capybara Chill",
    category: "capybara",
    image: "/images/product-capybara-display.jpg",
    images: [
      "/images/product-capybara-display.jpg",
    ],
    stock: 48,
    totalStock: 60,
    badges: ["hot", "sale"],
    description: "Blindbox hộp mù bí ẩn Capybara siêu đáng yêu và thư giãn. Bên trong chứa ngẫu nhiên 1 mô hình Capybara với nhiều tư thế cute như đội quả cam, tắm bồn thư thái, đeo balo rùa xanh...",
    models: 8,
    secretModels: 1,
    size: "6-8cm",
    material: "Nhựa PVC cao cấp an toàn",
    brand: "Bóc Là Mê Official",
    rarity: { common: 70, rare: 25, secret: 5 },
    reviews: { avg: 4.9, count: 184, stars: [1, 2, 4, 28, 149] },
  },
  {
    id: 2,
    code: "SP02",
    slug: "blindbox-hop-mu-bi-an-zootopia",
    name: "Blindbox hộp mù bí ẩn Zootopia",
    shortName: "Hộp mù Zootopia",
    unit: "Hộp",
    price: 19000,
    originalPrice: 29000,
    collection: "Bộ sưu tập Thành Phố Zootopia",
    category: "zootopia",
    image: "/images/product-zootopia-display.jpg",
    images: [
      "/images/product-zootopia-display.jpg",
    ],
    stock: 35,
    totalStock: 50,
    badges: ["new", "hot"],
    description: "Blindbox hộp mù bí ẩn Zootopia tái hiện thế giới động vật sống động: cảnh sát Thỏ Judy Hopps dũng cảm, Cáo Nick Wilde thông minh, chú lười Flash cực đỉnh...",
    models: 8,
    secretModels: 1,
    size: "6-8.5cm",
    material: "PVC + ABS chống trầy",
    brand: "Bóc Là Mê Official",
    rarity: { common: 68, rare: 26, secret: 6 },
    reviews: { avg: 4.8, count: 142, stars: [1, 1, 6, 32, 102] },
  },
  {
    id: 3,
    code: "SP03",
    slug: "blindbox-hop-mu-bi-an-nhan-vat-brainrot",
    name: "Blindbox hộp mù bí ẩn nhân vật Brainrot",
    shortName: "Hộp mù Meme Brainrot",
    unit: "Hộp",
    price: 19000,
    originalPrice: 25000,
    collection: "Bộ sưu tập Meme Brainrot Trendy",
    category: "brainrot",
    image: "/images/product-brainrot-display.jpg",
    images: [
      "/images/product-brainrot-display.jpg",
    ],
    stock: 52,
    totalStock: 60,
    badges: ["hot"],
    description: "Hộp mù blindbox nhân vật meme Brainrot trendy cực hài hước, độc lạ và xả stress cực tốt. Mô hình sắc nét, biểu cảm sống động bóc là cười vui bất tận!",
    models: 10,
    secretModels: 2,
    size: "5.5-8cm",
    material: "PVC đúc đặc tinh xảo",
    brand: "Bóc Là Mê Official",
    rarity: { common: 72, rare: 22, secret: 6 },
    reviews: { avg: 4.9, count: 215, stars: [0, 2, 5, 30, 178] },
  },
  {
    id: 4,
    code: "SP04",
    slug: "blindbox-hop-mu-bi-an-than-tai",
    name: "Blindbox hộp mù bí ẩn Thần tài",
    shortName: "Hộp mù Thần Tài May Mắn",
    unit: "Hộp",
    price: 19000,
    originalPrice: 29000,
    collection: "Bộ sưu tập Thần Tài Chiêu Lộc",
    category: "thantai",
    image: "/images/product-thantai-display.jpg",
    images: [
      "/images/product-thantai-display.jpg",
    ],
    stock: 40,
    totalStock: 50,
    badges: ["new", "hot"],
    description: "Hộp mù Thần Tài rước lộc may mắn, mang lại bình an cát khí và thịnh vượng. Chi tiết mạ ánh kim lấp lánh sang trọng, rất thích hợp để bàn học, bàn làm việc.",
    models: 8,
    secretModels: 1,
    size: "6-8cm",
    material: "Resin + Mạ ánh kim cao cấp",
    brand: "Bóc Là Mê Official",
    rarity: { common: 70, rare: 25, secret: 5 },
    reviews: { avg: 4.9, count: 168, stars: [0, 1, 3, 24, 140] },
  },
];

export const categories = [
  { id: "capybara", name: "Hội Capybara Chill", emoji: "🍊", color: "cat-yellow" },
  { id: "zootopia", name: "Hội Zootopia Vui Nhộn", emoji: "🦊", color: "cat-mint" },
  { id: "brainrot", name: "Hội Meme Brainrot Trend", emoji: "🤪", color: "cat-purple" },
  { id: "thantai", name: "Hội Thần Tài Rước Lộc", emoji: "🏮", color: "cat-pink" },
];

export const unboxReviews = [
  {
    id: 1,
    user: "Minh Trang",
    stars: 5,
    text: "Mở trúng Capybara đội cam tắm bồn cưng xỉu luôn! Hộp đóng gói chống sốc kỹ càng, bóc siêu đã tay 😭🍊",
    image: "/images/product-capybara-display.jpg",
    tag: "Blindbox Capybara",
    verified: true,
  },
  {
    id: 2,
    user: "Hoàng Nam",
    stars: 5,
    text: "Hộp mù Zootopia mở ra chú cáo Nick Wilde siêu nét. Giá chỉ 19k mà chất liệu PVC đúc đặc quá hời!",
    image: "/images/product-zootopia-display.jpg",
    tag: "Đã mua hàng",
    verified: true,
  },
  {
    id: 3,
    user: "Bảo Anh",
    stars: 5,
    text: "Mua 2 hộp Brainrot với bạn bè cùng bóc, vừa mở ra cả phòng cười rũ rượi, xịn xò lắm nha!",
    image: "/images/product-brainrot-display.jpg",
    tag: "Hộp mù Brainrot",
    verified: true,
  },
  {
    id: 4,
    user: "Hương Giang",
    stars: 5,
    text: "Vía đầu năm bóc hộp Thần Tài ra mẫu ánh kim cầm thỏi vàng! Để bàn làm việc ai cũng khen đẹp.",
    image: "/images/product-thantai-display.jpg",
    tag: "Bản Ánh Kim",
    verified: true,
  },
  {
    id: 5,
    user: "Khánh Duy",
    stars: 5,
    text: "Đặt 4 hộp cả 4 bộ khác nhau, shop bọc seal cẩn thận giao hỏa tốc cực nhanh. Sẽ ủng hộ dài dài!",
    image: "/images/product-capybara-display.jpg",
    tag: "Đã mua 4 hộp",
    verified: true,
  },
  {
    id: 6,
    user: "Lan Phương",
    stars: 5,
    text: "Chỉ 19.000đ/hộp mà trải nghiệm bóc hồi hộp không thua gì các hãng lớn trăm nghìn. 10/10 điểm!",
    image: "/images/product-zootopia-display.jpg",
    tag: "Đã mua hàng",
    verified: true,
  },
];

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
