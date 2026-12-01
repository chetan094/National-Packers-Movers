/**
 * Client-and-server-safe sanitization helpers (zero Node.js built-in imports).
 */

/**
 * Escapes HTML special characters to prevent HTML/script injection in emails,
 * notifications, and rendered markup.
 */
export function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Safely serializes JSON-LD payloads for inline <script type="application/ld+json">
 * by escaping `<` so `</script>` cannot break out of the script element.
 */
export function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * Sanitizes markdown link URLs, allowing only safe relative paths, anchors,
 * HTTP(S) URLs, mailto, and tel links (blocking javascript:, data:, vbscript:, etc.).
 */
export function sanitizeUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '#';
  const cleaned = rawUrl
    .replace(/[\u0000-\u001F\u007F\s]+/g, '')
    .replace(/&amp;/gi, '&');

  if (!cleaned) return '#';
  if (cleaned.startsWith('/') && !cleaned.startsWith('//')) {
    return encodeAttributeUrl(cleaned);
  }
  if (cleaned.startsWith('#')) {
    return encodeAttributeUrl(cleaned);
  }

  const lower = cleaned.toLowerCase();
  if (
    lower.startsWith('https://') ||
    lower.startsWith('http://') ||
    lower.startsWith('mailto:') ||
    lower.startsWith('tel:')
  ) {
    return encodeAttributeUrl(cleaned);
  }

  return '#';
}

function encodeAttributeUrl(url) {
  return url
    .replace(/"/g, '%22')
    .replace(/'/g, '%27')
    .replace(/</g, '%3C')
    .replace(/>/g, '%3E');
}

export function sanitizePhone(phone) {
  if (!phone) return '';
  return String(phone).replace(/[^0-9+\-\s()]/g, '').trim().slice(0, 20);
}

export function isValidPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}
