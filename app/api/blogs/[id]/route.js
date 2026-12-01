import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { updateBlog, deleteBlog } from '@/lib/supabase';
import { checkPermission } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function PATCH(request, { params }) {
  try {
    // Auth Check
    const allowed = await checkPermission('blogs');
    if (!allowed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const updated = await updateBlog(id, body);
    revalidatePath('/blog');
    if (updated?.slug) revalidatePath(`/blog/${updated.slug}`);
    if (body?.slug && body.slug !== updated?.slug) revalidatePath(`/blog/${body.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error in PATCH /api/blogs:', error);
    return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    // Auth Check
    const allowed = await checkPermission('blogs');
    if (!allowed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    await deleteBlog(id);

    revalidatePath('/blog');
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ success: true, message: 'Blog deleted successfully' });
  } catch (error) {
    console.error('Error in DELETE /api/blogs:', error);
    return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 });
  }
}

