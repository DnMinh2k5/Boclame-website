import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/admin-auth';
import { readContentCollection, writeContentCollection, slugifyVi } from '@/lib/content-store';

export const runtime = 'nodejs';

function parseSections(rawSections, rawContent) {
  if (Array.isArray(rawSections) && rawSections.length > 0) {
    return rawSections
      .map((s) => ({
        heading: String(s?.heading || '').trim(),
        body: String(s?.body || '').trim(),
      }))
      .filter((s) => s.heading || s.body);
  }
  const text = String(rawContent || '').trim();
  if (!text) return [];
  return text
    .split(/\n\s*\n/)
    .map((block, idx) => {
      const lines = block.trim().split('\n').filter(Boolean);
      if (lines.length > 1 && lines[0].length <= 120) {
        return {
          heading: lines[0].replace(/^#+\s*/, '').trim(),
          body: lines.slice(1).join(' ').trim(),
        };
      }
      return {
        heading: idx === 0 ? 'Nội dung chi tiết' : `Phần ${idx + 1}`,
        body: lines.join(' ').trim(),
      };
    })
    .filter((s) => s.body);
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');
  const posts = await readContentCollection('blog_posts');

  if (slug) {
    const found = posts.find((p) => p.slug === slug);
    if (!found) {
      return NextResponse.json({ message: 'Không tìm thấy bài viết.' }, { status: 404 });
    }
    return NextResponse.json(found, { headers: { 'Cache-Control': 'no-store' } });
  }

  return NextResponse.json(posts, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ message: 'Chỉ Quản trị viên mới có quyền thêm bài viết.' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Dữ liệu bài viết không hợp lệ.' }, { status: 400 });
  }

  const title = String(body.title || '').trim();
  if (!title) {
    return NextResponse.json({ message: 'Vui lòng nhập tiêu đề bài viết.' }, { status: 400 });
  }

  const excerpt = String(body.excerpt || '').trim();
  const sections = parseSections(body.sections, body.content);
  if (!excerpt && sections.length === 0) {
    return NextResponse.json({ message: 'Vui lòng nhập mô tả ngắn hoặc nội dung bài viết.' }, { status: 400 });
  }

  const posts = await readContentCollection('blog_posts');
  let slug = slugifyVi(body.slug || title);
  if (posts.some((p) => p.slug === slug)) {
    slug = `${slug}-${Date.now().toString().slice(-4)}`;
  }

  const newPost = {
    slug,
    title,
    category: String(body.category || 'Tin tức & Cẩm nang').trim(),
    date: new Date().toISOString().slice(0, 10),
    readTime: String(body.readTime || '4 phút đọc').trim(),
    coverImage: String(body.coverImage || '/images/products/capy-1.jpg').trim(),
    relatedSlug: String(body.relatedSlug || 'blindbox-hop-mu-bi-an-capybara').trim(),
    excerpt: excerpt || sections[0]?.body?.slice(0, 180) || '',
    sections: sections.length > 0 ? sections : [{ heading: 'Chia sẻ từ Bóc Là Mê', body: excerpt }],
  };

  const updated = [newPost, ...posts];
  await writeContentCollection('blog_posts', updated);

  return NextResponse.json({ success: true, post: newPost, posts: updated }, { status: 201 });
}

export async function PATCH(request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ message: 'Chỉ Quản trị viên mới có quyền sửa bài viết.' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Dữ liệu không hợp lệ.' }, { status: 400 });
  }

  const slug = String(body.slug || '').trim();
  if (!slug) {
    return NextResponse.json({ message: 'Thiếu slug bài viết cần cập nhật.' }, { status: 400 });
  }

  const posts = await readContentCollection('blog_posts');
  const idx = posts.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    return NextResponse.json({ message: 'Không tìm thấy bài viết.' }, { status: 404 });
  }

  const existing = posts[idx];
  const sections = body.sections || body.content !== undefined
    ? parseSections(body.sections, body.content)
    : existing.sections;

  const updatedPost = {
    ...existing,
    title: body.title !== undefined ? String(body.title).trim() || existing.title : existing.title,
    category: body.category !== undefined ? String(body.category).trim() || existing.category : existing.category,
    readTime: body.readTime !== undefined ? String(body.readTime).trim() || existing.readTime : existing.readTime,
    coverImage: body.coverImage !== undefined ? String(body.coverImage).trim() || existing.coverImage : existing.coverImage,
    relatedSlug: body.relatedSlug !== undefined ? String(body.relatedSlug).trim() || existing.relatedSlug : existing.relatedSlug,
    excerpt: body.excerpt !== undefined ? String(body.excerpt).trim() : existing.excerpt,
    sections: sections.length > 0 ? sections : existing.sections,
  };

  const nextPosts = [...posts];
  nextPosts[idx] = updatedPost;
  await writeContentCollection('blog_posts', nextPosts);

  return NextResponse.json({ success: true, post: updatedPost, posts: nextPosts });
}

export async function DELETE(request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ message: 'Chỉ Quản trị viên mới có quyền xóa bài viết.' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');
  if (!slug) {
    return NextResponse.json({ message: 'Thiếu slug bài viết cần xóa.' }, { status: 400 });
  }

  const posts = await readContentCollection('blog_posts');
  const nextPosts = posts.filter((p) => p.slug !== slug);
  if (nextPosts.length === posts.length) {
    return NextResponse.json({ message: 'Không tìm thấy bài viết.' }, { status: 404 });
  }

  await writeContentCollection('blog_posts', nextPosts);
  return NextResponse.json({ success: true, posts: nextPosts });
}
