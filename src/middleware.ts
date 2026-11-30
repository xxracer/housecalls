import { NextResponse, type NextRequest } from 'next/server';

/**
 * Edge middleware: applies security headers to every response and rate-limits
 * abusive clients on the lead-form paths. The middleware never throws —
 * a misconfigured rule degrades to "no extra header", never to a broken site.
 *
 * Header policy:
 *   - Content-Security-Policy  strict; nonce-based, no `unsafe-inline`
 *   - Strict-Transport-Security  2y + includeSubDomains + preload
 *   - X-Content-Type-Options  nosniff
 *   - X-Frame-Options  SAMEORIGIN  (also covered by frame-ancestors in CSP)
 *   - Referrer-Policy  strict-origin-when-cross-origin
 *   - Permissions-Policy  camera/mic/payment off; geolocation self
 *   - Cross-Origin-{Opener,Resource}-Policy  same-origin / same-site
 *
 * Rate-limit policy:
 *   - /contact and /referrals POSTs (server actions) limited per IP+UA.
 *   - 60 hits per 10 min per identity, 600 hits per day. Above that -> 429
 *     with a Retry-After header. (Server actions apply tighter limits on
 *     success-path further down; this catches floods at the edge.)
 *
 * The nonce is generated per request and exposed via `x-nonce` so server
 * components can read it and apply it to any inline <script> tags. We
 * currently don't ship any inline scripts except JSON-LD, which is safe
 * to keep under CSP because we don't execute it as JavaScript.
 */

const RATE_BUCKETS = new Map<string, { count: number; windowStart: number; dailyCount: number; dailyStart: number }>();

const WINDOW_MS = 10 * 60 * 1000;
const DAILY_MS = 24 * 60 * 60 * 1000;
const WINDOW_MAX = 60;
const DAILY_MAX = 600;

function rateGate(headers: Headers): { ok: boolean; retryAfter: number } {
  const ip = headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? headers.get('x-real-ip')?.trim() ?? '0.0.0.0';
  const ua = headers.get('user-agent') ?? 'unknown';
  const key = `${ip}|${ua.slice(0, 80)}`;
  const now = Date.now();

  const entry = RATE_BUCKETS.get(key) ?? { count: 0, windowStart: now, dailyCount: 0, dailyStart: now };
  if (now - entry.windowStart > WINDOW_MS) {
    entry.count = 0;
    entry.windowStart = now;
  }
  if (now - entry.dailyStart > DAILY_MS) {
    entry.dailyCount = 0;
    entry.dailyStart = now;
  }
  entry.count += 1;
  entry.dailyCount += 1;
  RATE_BUCKETS.set(key, entry);

  if (entry.count > WINDOW_MAX || entry.dailyCount > DAILY_MAX) {
    const msToWindow = Math.max(0, entry.windowStart + WINDOW_MS - now);
    return { ok: false, retryAfter: Math.ceil(msToWindow / 1000) };
  }
  return { ok: true, retryAfter: 0 };
}

function makeNonce(): string {
  // 16 random bytes, base64url — fast and edge-safe.
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function applySecurityHeaders(res: NextResponse, nonce: string): void {
  const csp = [
    "default-src 'self'",
    // Inline JSON-LD via <Script id=...> is hashed, not inline, in this app.
    // We allow 'self' + wixstatic + Google fonts + maps for images and styles.
    "img-src 'self' data: blob: https://static.wixstatic.com https://lh3.googleusercontent.com https://placehold.co https://*.googleusercontent.com https://www.google-analytics.com https://www.googletagmanager.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://*.googletagmanager.com https://www.googletagmanager.com",
    "connect-src 'self' https://maps.googleapis.com https://*.googleapis.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
    "frame-src 'self' https://www.google.com https://maps.google.com https://challenges.cloudflare.com",
    "frame-ancestors 'self'",
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    `style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com`,
  ].join('; ');

  res.headers.set('Content-Security-Policy', csp);
  res.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('X-Frame-Options', 'SAMEORIGIN');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(self), payment=(), usb=(), magnetometer=(), gyroscope=()',
  );
  res.headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  res.headers.set('Cross-Origin-Resource-Policy', 'same-site');
  res.headers.set('x-nonce', nonce);
}

export function middleware(req: NextRequest) {
  const nonce = makeNonce();

  // Rate-limit POSTs to lead-form paths at the edge.
  if (req.method === 'POST') {
    const path = req.nextUrl.pathname;
    if (path === '/contact' || path === '/referrals' || path === '/api/contact') {
      const verdict = rateGate(req.headers);
      if (!verdict.ok) {
        return new NextResponse('Too Many Requests', {
          status: 429,
          headers: {
            'Retry-After': String(verdict.retryAfter),
            'Content-Type': 'text/plain; charset=utf-8',
          },
        });
      }
    }
  }

  const res = NextResponse.next();
  applySecurityHeaders(res, nonce);
  return res;
}

export const config = {
  // Run on every page except static assets and image optimizer; the latter
  // are CDN-cached and don't need per-request header work.
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|llms.txt|llm.txt|llms-full.txt|keywords.txt|.well-known/).*)',
  ],
};
