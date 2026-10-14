# BÓC LÀ MÊ

Website cửa hàng blindbox BÓC LÀ MÊ, xây dựng bằng Next.js. Dự án gồm trang sản phẩm, giỏ hàng, đặt đơn COD, tra cứu đơn, quản trị đơn hàng và tồn kho.

> **Bản thử nghiệm:** Đơn đặt trên website hiện chỉ phục vụ kiểm tra, shop chưa tiếp nhận hoặc giao hàng. Không nhập thông tin cá nhân thật. Dùng database thử nghiệm riêng; đơn thử được lưu vào database và làm giảm tồn kho.

## Chạy website trên máy tính

Cần cài Node.js và Git. Mở PowerShell trong thư mục dự án rồi chạy:

```powershell
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000). Dừng máy chủ bằng `Ctrl+C`.

Để kiểm tra bản production trên máy:

```powershell
npm run build
npm run start
```

## Database Neon

Website dùng Neon Postgres cho đơn hàng và tồn kho. Cần tạo Neon project, thiết lập biến môi trường `DATABASE_URL`, sau đó chạy tập lệnh SQL khởi tạo database.

Hướng dẫn từng bước tại [DATABASE_SETUP.md](./DATABASE_SETUP.md). Tập lệnh tạo bảng và các hàm cơ sở dữ liệu nằm ở [database/schema.sql](./database/schema.sql).

**Không đưa connection string, mật khẩu hoặc tệp `.env.local` lên GitHub.** Tệp `.env*` đã được Git bỏ qua.

## Biến môi trường quản trị

Để đăng nhập quản trị, cấu hình các biến sau trong **Vercel → Project Settings → Environment Variables** (và trong `.env.local` nếu cần chạy admin trên máy):

| Tên biến | Công dụng |
| --- | --- |
| `DATABASE_URL` | Connection string Neon |
| `ADMIN_EMAIL` | Email đăng nhập quản trị |
| `ADMIN_PASSWORD` | Mật khẩu quản trị |
| `ADMIN_PIN` | Mã PIN gồm 4 chữ số |
| `ADMIN_SESSION_SECRET` | Chuỗi bí mật ngẫu nhiên dùng ký phiên đăng nhập |

Tự tạo `ADMIN_SESSION_SECRET` bằng PowerShell/Node.js:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Không chia sẻ các giá trị này trong mã nguồn, commit, ảnh chụp màn hình hoặc cuộc trò chuyện. Sau khi thêm hoặc đổi biến trên Vercel, hãy redeploy project.

## Triển khai lên Vercel

1. Đẩy mã nguồn lên nhánh `main` của GitHub.
2. Import repository vào Vercel hoặc mở project đã kết nối.
3. Cấu hình các biến môi trường cần thiết trong Vercel.
4. Tạo database Neon **thử nghiệm riêng** và chạy `database/schema.sql` một lần trên SQL Editor của Neon.
5. Kiểm tra project có kết nối đúng Neon thử nghiệm, rồi deploy/redeploy.

Mỗi lần cập nhật website, chạy các lệnh sau trong PowerShell tại thư mục dự án:

```powershell
git add .
git commit -m "Mo ta thay doi"
git push
```

Vercel sẽ tự tạo deployment mới khi nhận commit trên nhánh đã kết nối.

## Trước khi mở bán thật

- Tạo database Neon Production riêng, chạy `database/schema.sql`, rồi đặt `DATABASE_URL` Production trỏ đúng database đó.
- Xác nhận giá bán, tồn kho, phí vận chuyển, chính sách đổi trả và thông tin liên hệ.
- Gỡ thông báo bản thử nghiệm sau khi đã sẵn sàng tiếp nhận đơn thật.
- Thanh toán hiện hỗ trợ COD; QR, MoMo và VNPAY chưa kết nối cổng thanh toán.
- Đơn thử cũ không được tự chuyển sang database Production.
