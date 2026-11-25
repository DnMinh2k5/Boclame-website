import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export const runtime = 'nodejs';

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4MB

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!file || typeof file === 'string') {
      return NextResponse.json({ message: 'Vui lòng chọn file ảnh để tải lên.' }, { status: 400 });
    }

    const mimeType = file.type || 'image/jpeg';
    if (!mimeType.startsWith('image/')) {
      return NextResponse.json({ message: 'Chỉ hỗ trợ tải lên tập tin hình ảnh (JPG, PNG, WEBP).' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    if (bytes.byteLength > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ message: 'Ảnh quá lớn (tối đa 4MB). Vui lòng chọn ảnh nhẹ hơn.' }, { status: 400 });
    }

    const buffer = Buffer.from(bytes);

    // Thử lưu vào thư mục public/images/products (môi trường local / VPS)
    try {
      const uploadDir = path.join(process.cwd(), 'public', 'images', 'products');
      await mkdir(uploadDir, { recursive: true });

      const rawExt = path.extname(file.name) || '.jpg';
      const ext = rawExt.toLowerCase();
      const cleanName = path.basename(file.name, rawExt).replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
      const fileName = `upload-${Date.now()}-${cleanName.slice(0, 30) || 'img'}${ext}`;
      const filePath = path.join(uploadDir, fileName);

      await writeFile(filePath, buffer);
      const publicUrl = `/images/products/${fileName}`;
      return NextResponse.json({ success: true, url: publicUrl, fileName, storage: 'disk' }, { status: 201 });
    } catch {
      // Fallback an toàn cho Vercel Serverless (read-only filesystem): trả về Data URL
      const base64 = buffer.toString('base64');
      const dataUrl = `data:${mimeType};base64,${base64}`;
      return NextResponse.json({ success: true, url: dataUrl, storage: 'inline' }, { status: 201 });
    }
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ message: 'Lỗi khi tải ảnh lên: ' + (error?.message || '') }, { status: 500 });
  }
}
