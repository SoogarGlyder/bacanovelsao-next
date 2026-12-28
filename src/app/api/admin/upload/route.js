import { NextResponse } from 'next/server';
import sharp from 'sharp';
import {
  ALLOWED_UPLOAD_MIME_TYPES,
  MAX_UPLOAD_BYTES,
  isCloudinaryConfigured,
  isEmbeddedRasterSvg,
  resolveUploadFolder,
  sanitizeFolderSegment,
  uploadBufferToCloudinary,
} from '@/lib/cloudinary';

export const runtime = 'nodejs';

function isLocalAdminAllowed() {
  return process.env.ADMIN_ENABLED === 'true' && !process.env.VERCEL;
}

function forbiddenResponse() {
  return NextResponse.json(
    {
      success: false,
      error: 'Admin access is disabled outside local environment',
    },
    { status: 403 }
  );
}

export async function GET() {
  if (!isLocalAdminAllowed()) {
    return forbiddenResponse();
  }

  return NextResponse.json({
    success: true,
    data: {
      configured: isCloudinaryConfigured(),
      maxUploadBytes: MAX_UPLOAD_BYTES,
    },
  });
}

export async function POST(request) {
  if (!isLocalAdminAllowed()) {
    return forbiddenResponse();
  }

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      {
        success: false,
        error:
          'Cloudinary belum dikonfigurasi di .env.local (isi CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET).',
      },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const category = String(formData.get('category') || 'misc');
    const novelSlug = String(formData.get('novelSlug') || '');
    const requestedPublicId = String(formData.get('publicId') || '').trim();
    const overwriteFlag = String(formData.get('overwrite') || '').toLowerCase() === 'true';

    if (!file || typeof file === 'string' || typeof file.arrayBuffer !== 'function') {
      return NextResponse.json(
        { success: false, error: 'File gambar wajib dipilih.' },
        { status: 400 }
      );
    }

    const mimeType = (file.type || '').toLowerCase();
    if (mimeType && !ALLOWED_UPLOAD_MIME_TYPES.has(mimeType)) {
      return NextResponse.json(
        {
          success: false,
          error: `Format file tidak didukung (${mimeType}). Gunakan JPG, PNG, WebP, GIF, AVIF, atau SVG.`,
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: 'Ukuran file maksimal 10 MB.',
        },
        { status: 400 }
      );
    }

    let buffer = Buffer.from(await file.arrayBuffer());
    let uploadMimeType = mimeType || 'application/octet-stream';
    let uploadFilename = file.name || 'image';

    // Jika file adalah SVG hasil export (mis. Canva) yang membungkus raster base64,
    // konversi otomatis ke WebP agar ukuran jauh lebih hemat di Cloudinary & pembaca.
    const isSvgFile =
      uploadMimeType === 'image/svg+xml' || /\.svg$/i.test(uploadFilename);

    if (isSvgFile && isEmbeddedRasterSvg(buffer)) {
      try {
        buffer = await sharp(buffer, { density: 144 })
          .webp({ quality: 88 })
          .toBuffer();
        uploadMimeType = 'image/webp';
        uploadFilename = uploadFilename.replace(/\.svg$/i, '.webp');
      } catch (convertErr) {
        console.warn('Konversi SVG ke WebP gagal, mengunggah SVG asli:', convertErr);
      }
    }

    const folder = resolveUploadFolder({ category, novelSlug });

    // Gunakan publicId rapi: prioritas dari form (mis. aincrad-i-cover),
    // fallback ke nama file asli tanpa ekstensi yang disanitasi.
    const fileStem = uploadFilename.replace(/\.[^.]+$/, '');
    const cleanPublicId = sanitizeFolderSegment(requestedPublicId || fileStem);

    const uploaded = await uploadBufferToCloudinary({
      buffer,
      filename: uploadFilename,
      mimeType: uploadMimeType,
      folder,
      publicId: cleanPublicId || undefined,
      overwrite: Boolean(cleanPublicId) && overwriteFlag,
      uniqueFilename: !cleanPublicId || !overwriteFlag,
      tags: ['linkstart', category],
    });

    return NextResponse.json({
      success: true,
      data: uploaded,
    });
  } catch (err) {
    console.error('Upload Cloudinary error:', err);
    return NextResponse.json(
      {
        success: false,
        error: err.message || 'Gagal mengunggah gambar ke Cloudinary.',
      },
      { status: 500 }
    );
  }
}
