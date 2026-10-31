import 'server-only';
import { neon } from '@neondatabase/serverless';

let databaseClient;

export function getDatabase() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('Cơ sở dữ liệu chưa được kết nối. Hãy thêm DATABASE_URL trên Vercel hoặc Supabase.');
  }
  if (databaseClient) return databaseClient;

  // Use Neon serverless driver for PostgreSQL connection
  databaseClient = neon(connectionString);
  return databaseClient;
}

export function databaseErrorResponse(error) {
  console.error('Database request failed:', error);
  const message = String(error?.message || '');
  if (message.includes('OUT_OF_STOCK:')) {
    return { status: 409, message: 'Một sản phẩm vừa hết hàng hoặc không đủ số lượng. Vui lòng tải lại giỏ hàng.' };
  }
  if (message.includes('ORDER_NOT_FOUND:')) {
    return { status: 404, message: 'Không tìm thấy đơn hàng.' };
  }
  if (message.includes('CANNOT_CANCEL_SHIPPED_ORDER')) {
    return { status: 409, message: 'Không thể hủy đơn đã bàn giao vận chuyển hoặc hoàn tất.' };
  }
  if (message.includes('does not exist')) {
    return { status: 503, message: 'Cơ sở dữ liệu chưa được khởi tạo bảng. Hãy chạy file database/schema.sql trong Supabase SQL Editor.' };
  }
  return { status: 503, message: 'Không kết nối được cơ sở dữ liệu. Vui lòng thử lại sau.' };
}
