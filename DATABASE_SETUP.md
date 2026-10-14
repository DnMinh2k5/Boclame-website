# Nối đơn hàng và tồn kho với Neon trên Vercel

Website dùng Neon Postgres qua biến môi trường `DATABASE_URL`. Database lưu đơn hàng, lịch sử cập nhật trạng thái và tồn kho dùng chung giữa khách và trang quản trị.

## Tạo database từ Vercel

1. Mở project `Boclame-website` trên Vercel.
2. Chọn **Storage** hoặc **Integrations → Browse Marketplace**, tìm **Neon**, rồi chọn tạo database mới và kết nối với project.
3. Kết nối database cho **Production** và **Preview**. Neon/Vercel sẽ thêm biến kết nối `DATABASE_URL` vào môi trường đã chọn.
4. Mở database trong Neon Console, chọn **SQL Editor**.
5. Mở `database/schema.sql` trong repository, sao chép toàn bộ nội dung, dán vào SQL Editor rồi chạy một lần. Câu lệnh tạo bảng, khởi tạo chức năng đặt đơn/trừ kho nguyên tử và lịch sử tồn kho.
6. Trên Vercel, tạo deployment mới từ nhánh `main` (**Deployments → Redeploy**) để ứng dụng nhận `DATABASE_URL`.

## Thử đơn hàng

- Giao diện hiện hiển thị rõ đây là bản thử nghiệm: đơn chỉ để kiểm tra, shop chưa tiếp nhận/giao hàng; người thử không nên nhập thông tin cá nhân thật.
- Dùng một Neon database riêng cho bản thử nghiệm. Đơn thử sẽ được lưu trong database và trừ tồn kho như đơn bình thường, vì vậy không nối bản thử nghiệm vào database dùng cho bán hàng thật.
- Trang sản phẩm đọc tồn kho từ database. Khi database mới tạo, hệ thống tự thêm số tồn khởi điểm theo 4 sản phẩm hiện có; sau đó giữ nguyên số kho do admin quản lý.
- Checkout gửi đơn tới máy chủ. Máy chủ tự tính giá, giảm giá và phí ship từ dữ liệu sản phẩm hiện tại, rồi tạo đơn và trừ kho trong cùng giao dịch.
- Đơn xuất hiện ở **Admin → Quản lý đơn hàng**. Khi admin hủy đơn, kho được hoàn lại; nếu mở lại đơn, hệ thống kiểm tra kho trước.
- Trang tra cứu yêu cầu cả mã đơn và số điện thoại khớp với đơn.

## Chạy local với cùng database (tùy chọn)

Lấy connection string từ Neon Console, thêm vào `.env.local` (tệp này bị Git bỏ qua), rồi khởi động lại `npm run dev`:

```env
DATABASE_URL="postgresql://..."
```

Không commit hoặc gửi connection string này qua chat. Tệp `database/schema.sql` chỉ cần chạy một lần cho mỗi database mới.

## Giới hạn hiện tại

- Thanh toán hiện chỉ hỗ trợ COD. QR, MoMo và VNPAY vẫn chưa kết nối cổng thanh toán.
- Phí ship/mã giảm giá là cấu hình trong mã nguồn, chưa đồng bộ với hãng vận chuyển hoặc hệ thống coupon thực tế.
- Trước khi nhận đơn thật, hãy xác nhận giá, phí ship, điều kiện đổi trả và dữ liệu sản phẩm. Đơn mẫu local cũ không được chuyển thành dữ liệu database.
- Khi mở bán, tạo database Production riêng, chạy `database/schema.sql` trên database đó, đặt biến `DATABASE_URL` cho môi trường Production và xác nhận banner thử nghiệm đã được gỡ khỏi giao diện.
