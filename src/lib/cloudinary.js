import crypto from 'node:crypto';

const DEFAULT_BASE_FOLDER = 'linkstart';
const DEFAULT_OPTIMIZATION = 'f_auto,q_auto';

export const ALLOWED_UPLOAD_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
  'image/svg+xml',
]);

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
      process.env.CLOUDINARY_API_KEY?.trim() &&
      process.env.CLOUDINARY_API_SECRET?.trim()
  );
}

export function getCloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim() || '';
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim() || '';
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim() || '';
  const baseFolder = sanitizeFolderPath(
    process.env.CLOUDINARY_BASE_FOLDER?.trim() || DEFAULT_BASE_FOLDER
  );

  const missing = [];
  if (!cloudName) missing.push('CLOUDINARY_CLOUD_NAME');
  if (!apiKey) missing.push('CLOUDINARY_API_KEY');
  if (!apiSecret) missing.push('CLOUDINARY_API_SECRET');

  if (missing.length > 0) {
    throw new Error(
      `Konfigurasi Cloudinary belum lengkap di .env.local (${missing.join(', ')}).`
    );
  }

  return {
    cloudName,
    apiKey,
    apiSecret,
    baseFolder: baseFolder || DEFAULT_BASE_FOLDER,
  };
}

export function sanitizeFolderSegment(value) {
  if (!value || typeof value !== 'string') return '';
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function sanitizeFolderPath(value) {
  if (!value || typeof value !== 'string') return '';
  return value
    .split('/')
    .map((segment) => sanitizeFolderSegment(segment))
    .filter(Boolean)
    .join('/');
}

export function resolveUploadFolder({ category = 'misc', novelSlug = '', baseFolder } = {}) {
  const root =
    sanitizeFolderPath(
      baseFolder || process.env.CLOUDINARY_BASE_FOLDER || DEFAULT_BASE_FOLDER
    ) || DEFAULT_BASE_FOLDER;

  const normalizedCategory = sanitizeFolderSegment(category);
  const normalizedNovelSlug = sanitizeFolderSegment(novelSlug);

  switch (normalizedCategory) {
    case 'covers':
      return `${root}/covers`;
    case 'chapters':
      return normalizedNovelSlug
        ? `${root}/chapters/${normalizedNovelSlug}`
        : `${root}/chapters`;
    case 'articles':
      return `${root}/articles`;
    case 'affiliates':
      return `${root}/affiliates`;
    case 'wiki':
      return `${root}/wiki`;
    default:
      return `${root}/misc`;
  }
}

export function signCloudinaryParams(params, apiSecret) {
  const ignoredKeys = new Set(['file', 'api_key', 'resource_type', 'signature']);

  const payload = Object.keys(params)
    .filter((key) => {
      if (ignoredKeys.has(key)) return false;
      const val = params[key];
      return val !== undefined && val !== null && String(val).length > 0;
    })
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join('&');

  return crypto.createHash('sha1').update(`${payload}${apiSecret}`).digest('hex');
}

export function buildOptimizedCloudinaryUrl(
  secureUrl,
  transformation = DEFAULT_OPTIMIZATION
) {
  if (!secureUrl || typeof secureUrl !== 'string') return '';
  const trimmed = secureUrl.trim();
  if (!transformation) return trimmed;

  // Jangan tambahkan f_auto pada SVG murni agar tetap vektor
  if (/\.svg(\?.*)?$/i.test(trimmed)) {
    return trimmed;
  }

  const marker = '/image/upload/';
  const idx = trimmed.indexOf(marker);
  if (idx === -1) return trimmed;

  const afterMarker = trimmed.slice(idx + marker.length);
  if (
    afterMarker.startsWith(`${transformation}/`) ||
    /(^|\/)f_auto(,|\/)/.test(afterMarker.split('/')[0] || '')
  ) {
    return trimmed;
  }

  return `${trimmed.slice(0, idx + marker.length)}${transformation}/${afterMarker}`;
}

export function isEmbeddedRasterSvg(buffer) {
  if (!buffer || buffer.length === 0) return false;
  const sample = buffer.toString('utf8', 0, Math.min(buffer.length, 4096));
  const looksLikeSvg = sample.includes('<svg');
  if (!looksLikeSvg) return false;
  const fullText = buffer.toString('utf8');
  return /data:image\/(jpeg|jpg|png|webp)/i.test(fullText);
}

async function postToCloudinaryUpload({
  fileValue,
  filename,
  folder,
  publicId,
  overwrite = false,
  uniqueFilename = true,
  tags = [],
  transformation = DEFAULT_OPTIMIZATION,
}) {
  const { cloudName, apiKey, apiSecret, baseFolder } = getCloudinaryConfig();
  const targetFolder = sanitizeFolderPath(folder) || `${baseFolder}/misc`;
  const timestamp = Math.floor(Date.now() / 1000);

  const signParams = {
    folder: targetFolder,
    timestamp,
  };

  if (publicId) {
    const cleanId = sanitizeFolderSegment(publicId);
    signParams.public_id = cleanId;
    signParams.display_name = cleanId;
    signParams.overwrite = overwrite ? 'true' : 'false';
    signParams.unique_filename = uniqueFilename ? 'true' : 'false';
  }

  if (Array.isArray(tags) && tags.length > 0) {
    const cleanTags = tags
      .map((tag) => sanitizeFolderSegment(tag))
      .filter(Boolean);
    if (cleanTags.length > 0) {
      signParams.tags = cleanTags.join(',');
    }
  }

  const signature = signCloudinaryParams(signParams, apiSecret);

  const formData = new FormData();
  if (typeof fileValue === 'string') {
    formData.append('file', fileValue);
  } else {
    formData.append('file', fileValue, filename || 'image.webp');
  }
  formData.append('api_key', apiKey);
  formData.append('timestamp', String(timestamp));
  formData.append('folder', targetFolder);
  formData.append('signature', signature);

  if (signParams.public_id) {
    formData.append('public_id', signParams.public_id);
    formData.append('display_name', signParams.display_name);
    formData.append('overwrite', signParams.overwrite);
    formData.append('unique_filename', signParams.unique_filename);
  }
  if (signParams.tags) {
    formData.append('tags', signParams.tags);
  }

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    cloudName
  )}/image/upload`;

  const response = await fetch(endpoint, {
    method: 'POST',
    body: formData,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok || !payload.secure_url) {
    const message =
      payload?.error?.message ||
      `Gagal mengunggah ke Cloudinary (HTTP ${response.status}).`;
    throw new Error(message);
  }

  const optimizedUrl = buildOptimizedCloudinaryUrl(
    payload.secure_url,
    transformation
  );

  return {
    url: optimizedUrl,
    rawUrl: payload.secure_url,
    publicId: payload.public_id,
    width: payload.width,
    height: payload.height,
    bytes: payload.bytes,
    format: payload.format,
  };
}

/**
 * Mengunggah Buffer gambar ke Cloudinary menggunakan Signed REST Upload API
 * (tanpa dependency eksternal tambahan).
 */
export async function uploadBufferToCloudinary({
  buffer,
  filename = 'image.webp',
  mimeType = 'image/webp',
  folder,
  publicId,
  overwrite = false,
  uniqueFilename = true,
  tags = [],
  transformation = DEFAULT_OPTIMIZATION,
}) {
  if (!buffer || !Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new Error('File gambar kosong atau tidak valid.');
  }

  if (buffer.length > MAX_UPLOAD_BYTES) {
    throw new Error('Ukuran file melebihi batas maksimal 10 MB.');
  }

  const blob = new Blob([buffer], { type: mimeType || 'application/octet-stream' });

  return postToCloudinaryUpload({
    fileValue: blob,
    filename,
    folder,
    publicId,
    overwrite,
    uniqueFilename,
    tags,
    transformation,
  });
}

/**
 * Mengunggah gambar dari URL remote secara langsung melalui server Cloudinary
 * (menghindari blokir DNS/ISP lokal pada host seperti i.postimg.cc).
 */
export async function uploadRemoteUrlToCloudinary({
  sourceUrl,
  folder,
  publicId,
  overwrite = false,
  uniqueFilename = true,
  tags = [],
  transformation = DEFAULT_OPTIMIZATION,
}) {
  if (!sourceUrl || typeof sourceUrl !== 'string' || !/^https?:\/\//i.test(sourceUrl.trim())) {
    throw new Error('URL sumber gambar remote tidak valid.');
  }

  return postToCloudinaryUpload({
    fileValue: sourceUrl.trim(),
    folder,
    publicId,
    overwrite,
    uniqueFilename,
    tags,
    transformation,
  });
}

/**
 * Mengubah public_id aset yang sudah ada di Cloudinary secara in-place
 * (tanpa menyisakan file duplikat di Media Library).
 */
export async function renameCloudinaryAsset({
  fromPublicId,
  toPublicId,
  overwrite = true,
  invalidate = true,
  transformation = DEFAULT_OPTIMIZATION,
}) {
  if (!fromPublicId || !toPublicId) {
    throw new Error('fromPublicId dan toPublicId wajib diisi.');
  }

  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();
  const timestamp = Math.floor(Date.now() / 1000);

  const signParams = {
    from_public_id: fromPublicId,
    invalidate: invalidate ? 'true' : 'false',
    overwrite: overwrite ? 'true' : 'false',
    timestamp,
    to_public_id: toPublicId,
  };

  const signature = signCloudinaryParams(signParams, apiSecret);

  const formData = new FormData();
  formData.append('from_public_id', fromPublicId);
  formData.append('to_public_id', toPublicId);
  formData.append('overwrite', signParams.overwrite);
  formData.append('invalidate', signParams.invalidate);
  formData.append('timestamp', String(timestamp));
  formData.append('api_key', apiKey);
  formData.append('signature', signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    cloudName
  )}/image/rename`;

  const response = await fetch(endpoint, {
    method: 'POST',
    body: formData,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok || !payload.secure_url) {
    const message =
      payload?.error?.message ||
      `Gagal rename aset Cloudinary (HTTP ${response.status}).`;
    throw new Error(message);
  }

  const nextDisplayName = String(payload.public_id || toPublicId)
    .split('/')
    .pop();
  if (nextDisplayName) {
    try {
      await updateCloudinaryDisplayName({
        publicId: payload.public_id,
        displayName: nextDisplayName,
      });
    } catch {
      // Abaikan jika akun memakai Fixed Folder Mode yang tidak memerlukan display_name
    }
  }

  return {
    url: buildOptimizedCloudinaryUrl(payload.secure_url, transformation),
    rawUrl: payload.secure_url,
    publicId: payload.public_id,
    displayName: nextDisplayName,
    bytes: payload.bytes,
    format: payload.format,
  };
}

/**
 * Memperbarui display_name aset di Cloudinary Media Library (Dynamic Folder Mode).
 */
export async function updateCloudinaryDisplayName({ publicId, displayName }) {
  if (!publicId || !displayName) {
    throw new Error('publicId dan displayName wajib diisi.');
  }

  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();
  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');
  const encodedPath = publicId
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    cloudName
  )}/resources/image/upload/${encodedPath}`;

  const body = new URLSearchParams({ display_name: displayName });

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok || payload.error) {
    throw new Error(
      payload?.error?.message ||
        `Gagal memperbarui display_name (HTTP ${response.status}).`
    );
  }

  return {
    publicId: payload.public_id,
    displayName: payload.display_name,
  };
}

/**
 * Mengambil daftar aset gambar di bawah prefix tertentu (via Cloudinary Admin API).
 */
export async function listCloudinaryResources({ prefix = 'linkstart/', maxResults = 500 } = {}) {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();
  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');

  const resources = [];
  let nextCursor = '';

  do {
    const params = new URLSearchParams({
      prefix,
      max_results: String(Math.min(maxResults, 500)),
    });
    if (nextCursor) {
      params.set('next_cursor', nextCursor);
    }

    const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
      cloudName
    )}/resources/image/upload?${params.toString()}`;

    const response = await fetch(endpoint, {
      headers: { Authorization: `Basic ${auth}` },
    });
    const payload = await response.json().catch(() => ({}));

    if (!response.ok || payload.error) {
      throw new Error(
        payload?.error?.message ||
          `Gagal mengambil daftar aset Cloudinary (HTTP ${response.status}).`
      );
    }

    if (Array.isArray(payload.resources)) {
      resources.push(...payload.resources);
    }
    nextCursor = payload.next_cursor || '';
  } while (nextCursor && resources.length < maxResults);

  return resources;
}
