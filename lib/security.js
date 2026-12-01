import net from 'net';
export {
  escapeHtml,
  safeJsonLd,
  sanitizeUrl,
  sanitizePhone,
  isValidPhone,
} from './sanitize.js';

/**
 * Extracts and validates the client IP address from request headers.
 * Uses Node's net.isIP to reject spoofed header payloads and SSRF tricks.
 */
export function getClientIp(request) {
  if (!request || !request.headers) return '127.0.0.1';

  const candidates = [];
  const realIp = request.headers.get('x-real-ip');
  const forwardedFor = request.headers.get('x-forwarded-for');

  if (realIp) candidates.push(realIp.trim());
  if (forwardedFor) {
    for (const part of forwardedFor.split(',')) {
      const trimmed = part.trim();
      if (trimmed) candidates.push(trimmed);
    }
  }

  for (const candidate of candidates) {
    // Strip IPv4 port suffix if present (e.g., 1.2.3.4:12345)
    let normalized = candidate;
    if (/^\d{1,3}(\.\d{1,3}){3}:\d+$/.test(normalized)) {
      normalized = normalized.split(':')[0];
    }
    // Unwrap IPv6 zone / brackets if any
    if (normalized.startsWith('[') && normalized.includes(']')) {
      normalized = normalized.slice(1, normalized.indexOf(']'));
    }
    if (net.isIP(normalized) !== 0) {
      return normalized;
    }
  }

  return '127.0.0.1';
}

/**
 * Checks whether a validated IPv4 or IPv6 address is private, loopback, or reserved
 * so server-side geolocation lookups never hit internal infrastructure.
 */
export function isPrivateOrReservedIp(ip) {
  if (!ip || net.isIP(ip) === 0) return true;
  if (ip === '::1' || ip === '::') return true;

  const lower = ip.toLowerCase();
  if (lower.startsWith('::ffff:')) {
    return isPrivateOrReservedIp(lower.slice(7));
  }
  if (lower.startsWith('fe80:') || lower.startsWith('fc') || lower.startsWith('fd')) {
    return true;
  }

  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true; // Link-local / cloud metadata
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    if (a >= 224) return true; // Multicast / reserved
  }

  return false;
}

/**
 * Returns a new plain object containing only keys present in allowedFields,
 * blocking SQL column injection and prototype pollution.
 */
export function pickAllowedFields(input, allowedFields) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {};
  }
  const allowed = allowedFields instanceof Set ? allowedFields : new Set(allowedFields);
  const filtered = Object.create(null);

  for (const [key, value] of Object.entries(input)) {
    if (allowed.has(key) && value !== undefined) {
      filtered[key] = value;
    }
  }

  return filtered;
}

/**
 * Detects actual image type from binary magic bytes rather than trusting MIME headers.
 */
export function detectImageFormatFromBuffer(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'jpeg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'png';
  }
  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  // AVIF: ISO BMFF ....ftypavif / ....ftypavis
  if (buffer.subarray(4, 8).toString('ascii') === 'ftyp') {
    const brand = buffer.subarray(8, 12).toString('ascii');
    if (brand === 'avif' || brand === 'avis' || brand === 'mif1') {
      return 'avif';
    }
  }

  return null;
}
