import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export const runtime = 'nodejs';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!file || typeof file === 'string') {
      return NextResponse.json({ message: 'Vui lòng chọn file ảnh để tải lên.' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(process.cwd(), 'public', 'images', 'products');
    await mkdir(uploadDir, { recursive: true });

    const rawExt = path.extname(file.name) || '.jpg';
    const ext = rawExt.toLowerCase();
    const cleanName = path.basename(file.name, rawExt).replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
    const fileName = `sp-${Date.now()}-${cleanName.slice(0, 30) || 'upload'}${ext}`;
    const filePath = path.join(uploadDir, fileName);

    await writeFile(filePath, buffer);

    const publicUrl = `/images/products/${fileName}`;
    return NextResponse.json({ success: true, url: publicUrl, fileName }, { status: 201 });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ message: 'Lỗi khi tải ảnh lên server: ' + (error?.message || '') }, { status: 500 });
  }
}
