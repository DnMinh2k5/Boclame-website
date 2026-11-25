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
    reviews: { avg: 5.0, count: 2, stars: [0, 0, 0, 0, 2] },
    initialReviews: [
      {
        id: 'rev-capy-1',
        author: 'Minh Anh (Cầu Giấy)',
        stars: 5,
        date: '19/11/2026',
        verified: true,
        comment: 'Mình đặt combo 3 hộp Capybara, giao trong 2 tiếng đã tới. Hộp còn nguyên seal, mở trúng bé Capybara đội cam siêu cưng luôn!',
      },
      {
        id: 'rev-capy-2',
        author: 'Tuấn Kiệt (Đống Đa)',
        stars: 5,
        date: '22/11/2026',
        verified: true,
        comment: 'Đóng gói chống sốc kỹ, không bị móp góc hộp. Giá 15k mà freeship Hà Nội quá ổn áp.',
      },
    ],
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
    reviews: { avg: 5.0, count: 2, stars: [0, 0, 0, 0, 2] },
    initialReviews: [
      {
        id: 'rev-brain-1',
        author: 'Gia Huy (Hai Bà Trưng)',
        stars: 5,
        date: '20/11/2026',
        verified: true,
        comment: 'Rủ nhóm bạn ở ký túc xá mua chung combo 6 hộp, bóc ra cười xỉu. Mô hình đúc đặc nặng tay hơn mình tưởng.',
      },
      {
        id: 'rev-brain-2',
        author: 'Khánh Linh (Thanh Xuân)',
        stars: 5,
        date: '23/11/2026',
        verified: true,
        comment: '9k một hộp mà chi tiết nét, shop tư vấn Zalo nhanh và nhiệt tình.',
      },
    ],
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
    reviews: { avg: 5.0, count: 1, stars: [0, 0, 0, 0, 1] },
    initialReviews: [
      {
        id: 'rev-than-1',
        author: 'Ngọc Hà (Ba Đình)',
        stars: 5,
        date: '18/11/2026',
        verified: true,
        comment: 'Màu ánh kim ở ngoài sáng và mịn lắm, đặt cạnh màn hình máy tính nhìn rất có lộc. Mong shop sớm về thêm hàng đợt mới!',
      },
    ],
  },
];

export const categories = [
  { id: "brainrot", name: "Meme Brainrot (9k)", badge: "9k/hộp", color: "cat-purple" },
  { id: "capybara", name: "Capybara Chill (15k)", badge: "15k/hộp", color: "cat-yellow" },
  { id: "thantai", name: "Thần Tài May Mắn (20k)", badge: "20k/hộp", color: "cat-pink" },
];

// Feedback / Unbox reviews từ cộng đồng khách hàng Hà Nội
export const unboxReviews = [
  {
    id: 101,
    user: 'Minh Anh (Cầu Giấy)',
    collection: 'Bộ sưu tập Capybara Chill',
    figureName: 'Capybara Đội Cam',
    stars: 5,
    text: 'Bóc combo 3 hộp mà không trùng bé nào, màu sơn mịn và hộp nguyên seal từ xưởng. Giao hỏa tốc 2 tiếng freeship quá đỉnh!',
    image: '/images/products/capy-2.jpg',
    tag: 'Capybara Đội Cam',
    verified: true,
    createdAt: '2026-11-20T10:30:00Z',
  },
  {
    id: 102,
    user: 'Đức Mạnh (Bách Khoa)',
    collection: 'Bộ sưu tập Meme Brainrot',
    figureName: 'Brainrot Biểu Cảm Siêu Bựa',
    stars: 5,
    text: 'Mua 6 hộp về bóc cùng phòng trọ, cả phòng cười bể bụng. 9k/hộp mà đúc đặc cầm chắc tay lắm luôn.',
    image: '/images/products/brainrot-2.jpg',
    tag: 'Meme Brainrot',
    verified: true,
    createdAt: '2026-11-22T14:15:00Z',
  },
  {
    id: 103,
    user: 'Lan Phương (Đống Đa)',
    collection: 'Bộ sưu tập Thần Tài May Mắn',
    figureName: 'Thần Tài Ôm Thỏi Vàng',
    stars: 5,
    text: 'Mạ ánh kim sáng đẹp, đặt góc bàn làm việc xinh xỉu. Được đồng kiểm trước khi thanh toán nên cực kỳ yên tâm.',
    image: '/images/products/thantai-2.jpg',
    tag: 'Thần Tài Ôm Thỏi Vàng',
    verified: true,
    createdAt: '2026-11-23T09:00:00Z',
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
