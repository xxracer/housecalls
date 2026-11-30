/**
 * In-memory sliding-window rate limiter.
 *
 * Used by the contact + referrals server actions and the middleware layer to
 * throttle per-IP and per-email traffic. Edge-runtime safe: state lives in
 * module scope and is process-local. For multi-instance deployments, swap
 * the Map for a Redis/KV store — the interface is identical.
 *
 * The implementation is a simple token bucket per (key, window) tuple:
 *   - bucket holds timestamps of recent hits
 *   - on each call we drop anything older than the window, count the rest,
 *     and return whether we are still under the cap.
 *
 * This is intentionally simple and never throws: a failed rate limit must
 * never break a real lead. If the limiter is unavailable we fail open.
 */

export type RateLimitOptions = {
  /** Identifier — typically an IP or an email. */
  key: string;
  /** Window length in milliseconds. */
  windowMs: number;
  /** Maximum hits per window. */
  max: number;
};

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterMs: number;
};

// Bounded by key to avoid leaking memory on abusive callers. The Map is
// pruned lazily on each call.
const buckets = new Map<string, number[]>();

// We hard-cap the number of tracked keys to keep memory predictable. Once
// we exceed it, we drop a quarter of the oldest entries.
const MAX_TRACKED_KEYS = 50_000;

function pruneIfNeeded(): void {
  if (buckets.size <= MAX_TRACKED_KEYS) return;
  const overflow = buckets.size - MAX_TRACKED_KEYS;
  let dropped = 0;
  for (const key of buckets.keys()) {
    if (dropped >= overflow) break;
    buckets.delete(key);
    dropped++;
  }
}

export function rateLimit(opts: RateLimitOptions): RateLimitResult {
  const { key, windowMs, max } = opts;
  const now = Date.now();
  const cutoff = now - windowMs;

  const existing = buckets.get(key) ?? [];
  const recent = existing.filter(t => t > cutoff);
  recent.push(now);
  buckets.set(key, recent);

  pruneIfNeeded();

  if (recent.length > max) {
    const oldest = recent[0];
    return {
      allowed: false,
      remaining: 0,
      retryAfterMs: Math.max(0, oldest + windowMs - now),
    };
  }

  return {
    allowed: true,
    remaining: Math.max(0, max - recent.length),
    retryAfterMs: 0,
  };
}

/**
 * Convenience: pull a stable client IP from common request headers,
 * preferring the value set by a trusted edge proxy (Vercel/Cloudflare).
 * Falls back to a constant so we never throw.
 */
export function getClientIp(headers: Headers): string {
  const xff = headers.get('x-forwarded-for');
  if (xff) {
    // XFF is a comma-separated list; the left-most is the originating client.
    const first = xff.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return '0.0.0.0';
}
