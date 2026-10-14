# 🎁 BÓC LÀ MÊ – Website Cửa Hàng Hộp Mù Blindbox

<p align="center">
  <img src="public/images/logo-icon.png" alt="Bóc Là Mê Logo" width="96" height="96" style="border-radius: 20px;" />
</p>

<p align="center">
  <strong>Website thương mại điện tử chuyên bán túi mù, hộp mù blindbox uy tín tại Hà Nội.</strong><br />
  Hàng nguyên seal 100%, freeship nội thành Hà Nội, hỗ trợ thanh toán COD khi nhận hàng.
</p>

<p align="center">
  <a href="https://boclame-website.vercel.app"><img src="https://img.shields.io/badge/Live_Demo-Vercel-7C3AED?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/Next.js-16_Turbopack-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Database-Supabase_PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License" />
</p>

---

## 🌟 Tổng Quan Dự Án

**BÓC LÀ MÊ** là giải pháp website bán hàng Fullstack hoàn chỉnh được tối ưu cho ngành hàng Blindbox / Đồ chơi sưu tầm mini. Dự án tích hợp đầy đủ từ trải nghiệm mua sắm của khách hàng ngoài storefront đến hệ thống quản trị vận hành kho bãi, định mức giá vốn và phân tích lợi nhuận chi tiết cho chủ shop.

### 🔗 Liên Kết Trực Tuyến
* **Website:** [https://boclame-website.vercel.app](https://boclame-website.vercel.app)
* **Kho lưu trữ GitHub:** [https://github.com/DnMinh2k5/Boclame-website](https://github.com/DnMinh2k5/Boclame-website)

---

## ✨ Tính Năng Nổi Bật

### 🛍️ Dành Cho Khách Hàng (Storefront)
* **Giao diện hiện đại & mượt mà:** Thiết kế theo phong cách kẹo ngọt pastel sang trọng, chuẩn Responsive trên cả điện thoại (Mobile-First) và máy tính.
* **Cơ chế giá bậc thang linh hoạt:**
  * Mua hộp lẻ mở thử.
  * Combo 3 hộp tiết kiệm.
  * Combo 6 hộp ưu đãi sâu.
  * Nguyên set 24 hộp fullbox đủ bộ nhân vật.
* **Chính sách Freeship 100%:** Tự động áp dụng miễn phí vận chuyển cho khách hàng tại khu vực Hà Nội.
* **Đặt hàng không cần tài khoản (Guest Checkout):** Quy trình thanh toán tinh gọn chỉ trong 30 giây với hình thức nhận hàng trả tiền (COD).
* **Tra cứu đơn hàng trực tuyến:** Khách hàng chủ động kiểm tra trạng thái đóng gói, vận chuyển và chi tiết kiện hàng theo mã `BLM-XXXXXX`.

### ⚡ Dành Cho Quản Trị Viên (Admin Dashboard)
* **Đăng nhập quản trị hợp nhất:** Đăng nhập an toàn trực tiếp từ giao diện trang web.
* **Quản lý đơn hàng & Khách hàng:** Xem danh sách đơn, lọc theo trạng thái (`Chờ duyệt`, `Đang đóng gói`, `Đang giao`, `Hoàn thành`, `Đã hủy`).
* **Quản lý số lượng từng món trong đơn:** Cho phép Admin linh hoạt tăng giảm số lượng hoặc thêm món vào đơn của khách.
* **Tự động hoàn trả kho khi hủy đơn:** Khi chuyển đơn sang `Đã hủy`, hệ thống tự động cộng hoàn số lượng về kho hàng và ghi nhật ký xuất nhập kho.
* **Bảng định mức giá vốn & Tính lãi trên hộp:**
  * Theo dõi chi tiết: Giá nhập 1 set, Giá nhập / hộp, Chi phí phát sinh / đơn (300đ), Giá vốn / hộp, Giá bán đề xuất, Chốt giá bán và Lãi / hộp (% lãi).
  * **Chỉnh sửa giá trực tiếp:** Cho phép Admin cập nhật giá vốn và giá bán ngay trên bảng, hệ thống tự động đồng bộ ra website và tính lại lợi nhuận của toàn bộ đơn hàng.
* **Thêm mẫu sản phẩm mới:** Form thêm hàng trực quan, hỗ trợ tải ảnh trực tiếp từ máy tính, cấu hình giá lẻ, giá combo và tồn kho ban đầu.
* **Tạo đơn hàng tại quầy (POS):** Bán trực tiếp cho khách mua tại cửa hàng và tự động trừ kho tức thì.

---

## 🏗️ Kiến Trúc Hệ Thống (Architecture)

```
┌────────────────────────────────────────────────────────┐
│                   Vercel Cloud Server                  │
│                                                        │
│  ┌─────────────────────────┐  ┌─────────────────────┐  │
│  │   Next.js App Router    │  │  Serverless API     │  │
│  │   Frontend Storefront   │  │  Backend Endpoints  │  │
│  │   & Admin Dashboard     │  │  (/api/*, /admin/*) │  │
│  └─────────────────────────┘  └──────────┬──────────┘  │
└──────────────────────────────────────────┼─────────────┘
                                           │ Transaction Pooler
                                           │ Port 6543 (SSL)
                                           ▼
┌────────────────────────────────────────────────────────┐
│               Supabase Cloud (PostgreSQL)              │
│                                                        │
│  • blm_orders (Lưu trữ đơn hàng, khách hàng, tổng tiền)│
│  • blm_inventory (Quản lý số lượng tồn kho từng mẫu)   │
│  • blm_inventory_movements (Nhật ký xuất/nhập/hoàn kho)│
│  • Stored Procedures (blm_place_order, blm_update_status)
└────────────────────────────────────────────────────────┘
```

* **Frontend:** Next.js (App Router), React, Vanilla CSS Design System, Responsive UI.
* **Backend:** Next.js Serverless Route Handlers, Node.js Runtime.
* **Database:** Supabase Cloud PostgreSQL (kết nối qua Transaction Pooler PgBouncer cổng `6543`).
* **Deployment & CI/CD:** Tự động kích hoạt Build & Deploy qua Vercel mỗi khi push code lên nhánh `main`.

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Cục Bộ (Local Development)

### 1. Yêu Cầu Cài Đặt
* [Node.js](https://nodejs.org/) (phiên bản 18 trở lên).
* [Git](https://git-scm.com/).

### 2. Tải Mã Nguồn & Cài Thư Viện
```bash
# Clone repository về máy tính
git clone https://github.com/DnMinh2k5/Boclame-website.git

# Di chuyển vào thư mục dự án
cd Boclame-website/boc-la-me

# Cài đặt các gói phụ thuộc
npm install
```

### 3. Khởi Chạy Máy Chủ Phát Triển
```bash
npm run dev
```
Truy cập trình duyệt tại địa chỉ: **[http://localhost:3000](http://localhost:3000)**.

---

## 🗄️ Cấu Hình Cơ Sở Dữ Liệu (Supabase Setup)

1. Đăng ký tài khoản và tạo dự án mới trên [Supabase](https://supabase.com).
2. Vào mục **SQL Editor** trên Supabase, mở file [`database/schema.sql`](database/schema.sql), sao chép toàn bộ nội dung và bấm **Run**.
3. Vào **Project Settings ➔ Database ➔ Connection string**:
   * Chọn tab **URI**.
   * Chọn chế độ **Transaction pooler** (cổng `6543`).
   * Copy chuỗi kết nối và thay `[YOUR-PASSWORD]` bằng mật khẩu database của bạn.

---

## ⚙️ Cấu Hình Biến Môi Trường (Environment Variables)

Thêm các biến môi trường sau vào file `.env.local` (khi chạy local) hoặc trong phần **Settings ➔ Environment Variables** trên Vercel:

| Tên biến | Bắt buộc | Mô tả | Ví dụ |
| :--- | :---: | :--- | :--- |
| `DATABASE_URL` | Có | Chuỗi kết nối Supabase Postgres Transaction Pooler | `postgresql://postgres.[id]:[pass]@...pooler.supabase.com:6543/postgres` |
| `ADMIN_USERNAME` | Tùy chọn | Tài khoản đăng nhập quản trị (Mặc định: `admin`) | `admin` |
| `ADMIN_PASSWORD` | Tùy chọn | Mật khẩu quản trị (Mặc định: `boclame@2024`) | `boclame@2024` |
| `ADMIN_SESSION_SECRET`| Tùy chọn | Chuỗi bí mật ký cookie phiên làm việc | `any-random-32-character-secret` |

---

## 📊 Bảng Định Mức Giá Vốn & Lợi Nhuận Chuẩn

| Mã SP | Tên Sản Phẩm | Giá nhập 1 set | Giá nhập / hộp | Chi phí / đơn | Giá vốn / hộp | Giá bán đề xuất | CHỐT GIÁ BÁN | Lãi / hộp | % Lãi |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **SP03** | Túi mù Meme Brainrot | 108.000 đ | 4.500 đ | 300 đ | 4.800 đ | 8.000 đ | **9.000 đ** | **+4.200 đ** | **47%** |
| **SP01** | Hộp mù Capybara Điệu Đà | 150.000 đ | 6.250 đ | 300 đ | 6.550 đ | 11.000 đ | **15.000 đ** | **+8.450 đ** | **56%** |
| **SP04** | Hộp mù Thần Tài Bé Bự | 198.000 đ | 8.250 đ | 300 đ | 8.550 đ | 15.000 đ | **20.000 đ** | **+11.450 đ** | **57%** |
| **SP02** | Hộp mù Zootopia | 150.000 đ | 6.250 đ | 300 đ | 6.550 đ | 11.000 đ | **15.000 đ** | **+8.450 đ** | **56%** |

*(Admin có thể tùy chỉnh trực tiếp các giá trị này bất kỳ lúc nào trên Dashboard Quản trị).*

---

## 📦 Cấu Trúc Thư Mục Dự Án

```text
boc-la-me/
├── database/
│   └── schema.sql                # Tập lệnh khởi tạo bảng & stored procedures Postgres
├── public/
│   ├── images/
│   │   ├── logo-icon.png         # Logo nhận diện thương hiệu
│   │   └── products/             # Ảnh mô hình sản phẩm chụp thực tế
├── src/
│   ├── app/
│   │   ├── admin/                # Bảng điều khiển quản trị (Dashboard, Inventory, POS, Orders)
│   │   ├── api/                  # API endpoints (Đơn hàng, Tồn kho, Upload ảnh, Sản phẩm)
│   │   ├── chinh-sach/           # Trang chính sách giao hàng, đổi trả & nguyên seal
│   │   ├── dang-nhap/            # Trang đăng nhập người dùng & quản trị viên
│   │   ├── goc-boc-tui/          # Trang chia sẻ video/ảnh mở hộp thực tế
│   │   ├── san-pham/             # Danh mục sản phẩm & trang chi tiết từng mẫu
│   │   ├── thanh-toan/           # Trang đặt hàng và thanh toán COD
│   │   ├── tra-cuu-don-hang/     # Trang tra cứu tiến độ đơn theo mã
│   │   ├── globals.css           # Design System & bảng màu chuẩn CSS
│   │   ├── layout.js             # Layout khung (Header, Footer, CartDrawer)
│   │   └── page.js               # Trang chủ giới thiệu sản phẩm & ưu đãi
│   ├── components/               # Các UI components (Header, Footer, ProductCard, CartDrawer)
│   ├── context/                  # Quản lý trạng thái React (Giỏ hàng, Tồn kho, Phiên Admin)
│   ├── data/                     # Dữ liệu sản phẩm gốc, tính toán tài chính & danh mục
│   └── lib/                      # Thư viện kết nối Database Supabase, Auth & Storage
├── package.json
└── README.md
```

---

## 🤝 Đóng Góp & Phát Triển
Mọi ý kiến đóng góp, báo lỗi hoặc yêu cầu tính năng vui lòng mở **Issue** hoặc tạo **Pull Request** trên repository này.

* **Email:** [boclame@gmail.com](mailto:boclame@gmail.com)
* **Fanpage:** [Bóc Là Mê Facebook](https://www.facebook.com/profile.php?id=61595107913027)
* **TikTok:** [@boc_la_me](https://www.tiktok.com/@boc_la_me)

---

<p align="center">
  Phát triển với ❤️ dành riêng cho cộng đồng đam mê Hộp Mù Blindbox Việt Nam.<br />
  <strong>© 2026 BÓC LÀ MÊ. All Rights Reserved.</strong>
</p>
