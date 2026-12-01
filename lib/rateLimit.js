// In-memory rate limiter for Next.js API routes

const tracker = new Map();
const MAX_TRACKER_ENTRIES = 10000;

function evictOldestIfNeeded() {
  if (tracker.size < MAX_TRACKER_ENTRIES) return;
  const now = Date.now();
  for (const [key, record] of tracker.entries()) {
    if (now > record.resetTime) {
      tracker.delete(key);
    }
  }
  // If still full, evict earliest keys
  if (tracker.size >= MAX_TRACKER_ENTRIES) {
    const excess = tracker.size - Math.floor(MAX_TRACKER_ENTRIES * 0.8);
    let removed = 0;
    for (const key of tracker.keys()) {
      tracker.delete(key);
      removed += 1;
      if (removed >= excess) break;
    }
  }
}

// Clean up expired entries every 10 minutes to prevent memory leaks
if (typeof globalThis !== 'undefined') {
  if (!globalThis.__rateLimitInterval) {
    globalThis.__rateLimitInterval = setInterval(() => {
      const now = Date.now();
      for (const [key, record] of tracker.entries()) {
        if (now > record.resetTime) {
          tracker.delete(key);
        }
      }
    }, 10 * 60 * 1000);
    if (typeof globalThis.__rateLimitInterval.unref === 'function') {
      globalThis.__rateLimitInterval.unref();
    }
  }
}

export function checkRateLimit(identifier, maxAttempts = 5, windowMs = 15 * 60 * 1000) {
  const now = Date.now();
  const record = tracker.get(identifier) || { count: 0, resetTime: now + windowMs };

  if (now > record.resetTime) {
    record.count = 0;
    record.resetTime = now + windowMs;
  }

  if (record.count >= maxAttempts) {
    return { allowed: false, remaining: 0, resetTime: record.resetTime };
  }

  return { allowed: true, remaining: maxAttempts - record.count, resetTime: record.resetTime };
}

export function recordFailedAttempt(identifier, windowMs = 15 * 60 * 1000) {
  evictOldestIfNeeded();
  const now = Date.now();
  const existing = tracker.get(identifier);
  const record = existing && now <= existing.resetTime
    ? existing
    : { count: 0, resetTime: now + windowMs };
  record.count += 1;
  tracker.set(identifier, record);
}

/**
 * Atomically checks and increments a rate limit bucket in one call (ideal for public endpoints).
 */
export function consumeRateLimit(identifier, maxRequests = 30, windowMs = 10 * 60 * 1000) {
  evictOldestIfNeeded();
  const now = Date.now();
  const existing = tracker.get(identifier);
  const record = existing && now <= existing.resetTime
    ? existing
    : { count: 0, resetTime: now + windowMs };

  if (record.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetTime: record.resetTime };
  }

  record.count += 1;
  tracker.set(identifier, record);
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - record.count),
    resetTime: record.resetTime
  };
}

export function clearRateLimit(identifier) {
  tracker.delete(identifier);
}
