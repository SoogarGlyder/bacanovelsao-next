export const ADMIN_SESSION_COOKIE = 'linkstart_admin_session';
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 hari

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function getAdminEnv() {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;

  return {
    password: typeof password === 'string' && password.length > 0 ? password : null,
    secret: typeof secret === 'string' && secret.trim().length > 0 ? secret : null,
  };
}

/**
 * Fail-closed check: both ADMIN_PASSWORD and ADMIN_SESSION_SECRET must be set.
 */
export function isAdminAuthConfigured() {
  const { password, secret } = getAdminEnv();
  return Boolean(password && secret);
}

function bytesToBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(base64Url) {
  if (typeof base64Url !== 'string' || !/^[A-Za-z0-9_-]+$/.test(base64Url)) {
    return null;
  }

  try {
    const padded = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padLength = (4 - (padded.length % 4)) % 4;
    const binary = atob(padded + '='.repeat(padLength));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

/**
 * Constant-time comparison of two Uint8Arrays (Edge-compatible).
 */
function timingSafeEqualBytes(a, b) {
  if (!(a instanceof Uint8Array) || !(b instanceof Uint8Array)) {
    return false;
  }

  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;

  for (let i = 0; i < maxLen; i += 1) {
    diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  }

  return diff === 0;
}

async function importHmacKey(secret) {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
}

async function signHmacSha256(message, secret) {
  const key = await importHmacKey(secret);
  const signatureBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return new Uint8Array(signatureBuffer);
}

/**
 * Constant-time password verification using HMAC-SHA256 digests so password length
 * is never leaked via comparison timing. Fail-closed if env vars are missing.
 */
export async function verifyAdminPassword(candidatePassword) {
  if (typeof candidatePassword !== 'string' || candidatePassword.length === 0) {
    return false;
  }

  const { password, secret } = getAdminEnv();
  if (!password || !secret) {
    return false;
  }

  const [expectedMac, candidateMac] = await Promise.all([
    signHmacSha256(`admin-password:${password}`, secret),
    signHmacSha256(`admin-password:${candidatePassword}`, secret),
  ]);

  return timingSafeEqualBytes(expectedMac, candidateMac);
}

/**
 * Creates an HMAC-SHA256 signed session token containing { role: 'admin', iat, exp }.
 */
export async function createAdminSessionToken(ttlSeconds = ADMIN_SESSION_TTL_SECONDS) {
  const { password, secret } = getAdminEnv();
  if (!password || !secret) {
    throw new Error('Admin auth environment variables are not configured');
  }

  const now = Math.floor(Date.now() / 1000);
  const payload = {
    role: 'admin',
    iat: now,
    exp: now + ttlSeconds,
  };

  const payloadSegment = bytesToBase64Url(encoder.encode(JSON.stringify(payload)));
  const signatureBytes = await signHmacSha256(payloadSegment, secret);
  const signatureSegment = bytesToBase64Url(signatureBytes);

  return `${payloadSegment}.${signatureSegment}`;
}

/**
 * Verifies an HMAC-SHA256 signed admin session token. Fail-closed on any error
 * or missing env configuration.
 */
export async function verifyAdminSessionToken(token) {
  if (typeof token !== 'string' || token.length === 0) {
    return { valid: false };
  }

  const { password, secret } = getAdminEnv();
  if (!password || !secret) {
    return { valid: false };
  }

  const parts = token.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return { valid: false };
  }

  const [payloadSegment, signatureSegment] = parts;
  const providedSigBytes = base64UrlToBytes(signatureSegment);
  if (!providedSigBytes) {
    return { valid: false };
  }

  try {
    const expectedSigBytes = await signHmacSha256(payloadSegment, secret);
    if (!timingSafeEqualBytes(expectedSigBytes, providedSigBytes)) {
      return { valid: false };
    }

    const payloadBytes = base64UrlToBytes(payloadSegment);
    if (!payloadBytes) {
      return { valid: false };
    }

    const payload = JSON.parse(decoder.decode(payloadBytes));
    const now = Math.floor(Date.now() / 1000);

    if (
      !payload ||
      payload.role !== 'admin' ||
      typeof payload.exp !== 'number' ||
      payload.exp <= now
    ) {
      return { valid: false };
    }

    return { valid: true, payload };
  } catch {
    return { valid: false };
  }
}

export async function hasValidAdminSession(request) {
  const token = request?.cookies?.get?.(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return false;

  const result = await verifyAdminSessionToken(token);
  return result.valid;
}

export function getSessionCookieOptions({ maxAge = ADMIN_SESSION_TTL_SECONDS } = {}) {
  return {
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge,
  };
}

export function getClearSessionCookieOptions() {
  return getSessionCookieOptions({ maxAge: 0 });
}
