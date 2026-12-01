import fs from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';
import { checkPermission } from '@/lib/auth';
import { detectImageFormatFromBuffer } from '@/lib/security';

const ALLOWED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'avif']);
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB limit

/**
 * Converts a human-readable title to a URL-safe filename slug.
 * e.g. "Premium Cushion Sofa Wrapping" → "premium-cushion-sofa-wrapping"
 */
function titleToSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[&]/g, 'and')          // & → and
    .replace(/[^a-z0-9\s-]/g, '')    // remove special chars
    .replace(/\s+/g, '-')            // spaces → hyphens
    .replace(/-+/g, '-')             // collapse multiple hyphens
    .replace(/^-|-$/g, '');          // trim leading/trailing hyphens
}

export async function POST(request) {
  try {
    // 1. Session Auth Check
    const allowed = (await checkPermission('blogs')) || (await checkPermission('gallery'));
    if (!allowed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Parse FormData
    const formData = await request.formData();
    const file = formData.get('file');
    const title = formData.get('title') || '';  // Admin-provided title

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // 3. File validation (extension, MIME, size)
    const ext = ((file.name || 'image.jpg').split('.').pop() || 'jpg').toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json({ error: 'Invalid file format. Allowed: JPG, PNG, WebP, AVIF.' }, { status: 400 });
    }

    if (file.type && !ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json({ error: 'Invalid file MIME type. Only images are allowed.' }, { status: 400 });
    }

    if (file.size && file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json({ error: 'File size exceeds 5MB limit.' }, { status: 400 });
    }

    // 4. Build SEO-friendly filename from title (or fallback to timestamp)
    const slug = title && title.trim().length > 0 ? titleToSlug(title) : '';
    const filename = slug
      ? `${slug}-${Date.now()}.${ext}`
      : `gallery-photo-${Date.now()}.${ext}`;

    // 5. Convert file to buffer & verify actual binary magic bytes match extension
    const bytes = await file.arrayBuffer();
    if (bytes.byteLength > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json({ error: 'File buffer exceeds 5MB limit.' }, { status: 400 });
    }
    const buffer = Buffer.from(bytes);
    const detectedFormat = detectImageFormatFromBuffer(buffer);
    const expectedFamily = ext === 'jpg' ? 'jpeg' : ext;
    if (!detectedFormat || detectedFormat !== expectedFamily) {
      return NextResponse.json(
        { error: 'File contents do not match the declared image format.' },
        { status: 400 }
      );
    }

    // 6. Save locally to public/photos/ (Self-hosted on Hostinger / Local)
    const publicPhotosDir = path.join(process.cwd(), 'public', 'photos');
    await fs.mkdir(publicPhotosDir, { recursive: true });
    const localFilePath = path.join(publicPhotosDir, filename);
    await fs.writeFile(localFilePath, buffer);
    console.log(`[MEDIA UPLOAD] Successfully saved file locally: ${localFilePath}`);

    // Also persist in persistent external media directory on Hostinger if it exists
    const persistentHostingerDir = '/home/u373069423/media_uploads';
    try {
      await fs.mkdir(persistentHostingerDir, { recursive: true });
      await fs.writeFile(path.join(persistentHostingerDir, filename), buffer);
    } catch {}

    // 7. Return local self-hosted URL
    const publicUrl = `/photos/${filename}`;
    return NextResponse.json({ url: publicUrl, filename }, { status: 200 });

  } catch (error) {
    console.error('Error in POST /api/admin/upload:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
