'use server';

import 'dotenv/config';
import { z } from 'zod';
import { headers } from 'next/headers';
import {
  containsUrl,
  isDisposableEmail,
  nfc,
  normalizeUsPhone,
  originAllowed,
  redactPii,
  stripControlChars,
  verifyFormToken,
  verifyHoneypotAndTiming,
} from '@/lib/security';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { isMarketingSpam } from '@/lib/spam';
import { groupLabel } from '@/lib/service-groups';

/* ------------------------------------------------------------------ */
/*  Schema (server is the source of truth)                             */
/* ------------------------------------------------------------------ */

const contactFormSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(254),
  phone: z.string().min(10).max(20),
  service: z.string().min(1).max(60),
  visitType: z.enum(['telehealth', 'clinic', 'home']).default('telehealth'),
  message: z.string().max(2000).optional().default(''),
  // Honeypot + time-trap fields. The client adds these on mount; bots that
  // submit a hand-crafted POST typically omit them or get them wrong.
  website: z.string().max(0).optional().default(''),
  formLoadedAt: z.union([z.string(), z.number()]).optional(),
  formToken: z.string().optional(),
  consent: z.union([z.literal('on'), z.literal('true'), z.boolean()]).optional(),
});

type ContactFormInput = z.infer<typeof contactFormSchema>;

/* ------------------------------------------------------------------ */
/*  Action                                                              */
/* ------------------------------------------------------------------ */

export type SubmitResult =
  | { success: true; requestId: string }
  | { success: false; code: string; message: string };

const SAFE_ERRORS: Record<string, string> = {
  rate_limited: 'You\'ve sent a few messages recently. Please wait a few minutes and try again, or call us at (832) 263-1582.',
  bad_origin: 'We could not verify the request origin. Please use the form on our site.',
  bad_token: 'Your session expired. Please refresh the page and try again.',
  honeypot: 'Submission rejected. If you are a real patient, please call (832) 263-1582.',
  too_fast: 'Please take a moment to fill out the form and try again.',
  expired: 'The form was open too long. Please refresh and try again.',
  invalid: 'Some fields look off. Please double-check and resubmit.',
  disposable_email: 'Please use a non-disposable email address.',
  bad_phone: 'Please enter a valid US phone number.',
  no_url_in_message: 'Please remove any links from the message and try again.',
  spam: 'Submission flagged. If you are a real patient, please call (832) 263-1582.',
  email_not_configured: 'Email delivery is not configured. Please call (832) 263-1582.',
  upstream: 'We had trouble sending your message. Please call (832) 263-1582.',
};

function fail(code: string): SubmitResult {
  return { success: false, code, message: SAFE_ERRORS[code] ?? 'Something went wrong. Please try again.' };
}

export async function submitContactForm(rawData: unknown): Promise<SubmitResult> {
  const requestId = crypto.randomUUID();
  const log = (msg: string, extra?: Record<string, unknown>) => {
    // Never log PII in plain text — redact first.
    const safeExtra = extra ? JSON.stringify(extra, (_k, v) => (typeof v === 'string' ? redactPii(v) : v)) : '';
    console.log(`[contact:${requestId}] ${msg} ${safeExtra}`);
  };

  /* ---------- 1. Origin / method gate ---------- */

  const h = await headers();
  const origin = h.get('origin');
  const host = h.get('host');
  if (!originAllowed(origin, host)) {
    log('bad_origin', { origin });
    return fail('bad_origin');
  }

  /* ---------- 2. Per-IP rate limit (action-level) ---------- */

  const ip = getClientIp(h);
  const ua = h.get('user-agent') ?? 'unknown';
  const ipLimit = rateLimit({ key: `contact:ip:${ip}`, windowMs: 10 * 60 * 1000, max: 3 });
  if (!ipLimit.allowed) return fail('rate_limited');
  const dailyLimit = rateLimit({ key: `contact:ip:${ip}:d`, windowMs: 24 * 60 * 60 * 1000, max: 30 });
  if (!dailyLimit.allowed) return fail('rate_limited');

  /* ---------- 3. Honeypot + time-trap ---------- */

  const data_in = (rawData as Record<string, unknown> | null) ?? {};
  const mountedAtNum =
    typeof data_in.formLoadedAt === 'number'
      ? data_in.formLoadedAt
      : typeof data_in.formLoadedAt === 'string'
        ? Number(data_in.formLoadedAt)
        : null;
  const trap = verifyHoneypotAndTiming({
    honeypot: typeof data_in.website === 'string' ? data_in.website : null,
    mountedAt: mountedAtNum,
    now: Date.now(),
  });
  if (trap === 'honeypot') { log('honeypot', { ip, ua }); return fail('honeypot'); }
  if (trap === 'too-fast') { log('too_fast', { ip, ua }); return fail('too_fast'); }
  if (trap === 'expired')   return fail('expired');
  if (trap === 'no-token')  return fail('bad_token');

  /* ---------- 4. CSRF token ---------- */

  const token = typeof data_in.formToken === 'string' ? data_in.formToken : null;
  const verifiedMountedAt = verifyFormToken(token);
  if (verifiedMountedAt === null) {
    log('bad_token', { ip });
    return fail('bad_token');
  }
  // Ensure the mounted-at the token is bound to matches what the client claims.
  if (mountedAtNum !== null && Math.abs(verifiedMountedAt - mountedAtNum) > 1000) {
    log('bad_token', { ip });
    return fail('bad_token');
  }

  /* ---------- 5. Schema validation ---------- */

  const parsed = contactFormSchema.safeParse(rawData);
  if (!parsed.success) {
    log('invalid', { issues: parsed.error.flatten().fieldErrors });
    return fail('invalid');
  }
  const data: ContactFormInput = parsed.data;

  /* ---------- 6. Per-email rate limit (only if email is well-formed) ---------- */

  const emailLimit = rateLimit({ key: `contact:email:${data.email.toLowerCase()}`, windowMs: 30 * 60 * 1000, max: 1 });
  if (!emailLimit.allowed) return fail('rate_limited');

  /* ---------- 7. Field-level guards ---------- */

  const cleanName = stripControlChars(nfc(data.name));
  if (cleanName.length < 2) return fail('invalid');

  if (isDisposableEmail(data.email)) return fail('disposable_email');

  const phoneNorm = normalizeUsPhone(data.phone);
  if (phoneNorm.length < 10 || phoneNorm.length > 11) return fail('bad_phone');

  const cleanMessage = stripControlChars(nfc(data.message ?? ''));
  if (containsUrl(cleanMessage)) return fail('no_url_in_message');
  if (isMarketingSpam(cleanMessage)) {
    log('marketing_spam', { ip });
    return fail('spam');
  }

  // Soft spam heuristic: 5+ repeated chars or all-caps message
  if (cleanMessage.length > 20) {
    const repeated = /(.)\1{6,}/.test(cleanMessage);
    const mostlyCaps = cleanMessage.replace(/[^A-Z]/g, '').length / cleanMessage.length > 0.7;
    if (repeated || mostlyCaps) {
      log('spam', { ip });
      return fail('spam');
    }
  }

  /* ---------- 8. Email delivery (Google Apps Script) ---------- */

  const endpoint = process.env.GOOGLE_APPS_SCRIPT_URL;
  if (!endpoint) {
    log('email_not_configured');
    return fail('email_not_configured');
  }

  const payload = {
    secret: process.env.APPS_SCRIPT_SECRET ?? '',
    name: cleanName,
    email: data.email.toLowerCase(),
    phone: phoneNorm,
    service: data.service,
    serviceLabel: groupLabel(data.service, 'en'),
    visitType: data.visitType,
    message: cleanMessage,
    source: 'mynoblehousecalls.com/contact',
    requestId,
    submittedAt: new Date().toISOString(),
    userAgent: ua,
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Request-Id': requestId,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    const responseText = await response.text();
    if (!response.ok) {
      log('upstream', { status: response.status, body: redactPii(responseText) });
      return fail('upstream');
    }
    try {
      const parsed = JSON.parse(responseText) as { ok?: boolean; error?: string };
      if (parsed.ok === false) {
        log('upstream', { body: redactPii(responseText) });
        return fail('upstream');
      }
    } catch {
      log('upstream', { body: redactPii(responseText) });
      return fail('upstream');
    }

    return { success: true, requestId };
  } catch (err) {
    log('upstream_exception', { err: redactPii(String(err)) });
    return fail('upstream');
  }
}
