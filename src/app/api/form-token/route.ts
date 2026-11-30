import { NextResponse } from 'next/server';
import { issueFormToken } from '@/lib/security';

/**
 * Issue a fresh CSRF token for the lead form. The token is bound to the
 * current wall time and signed with a server secret. The client stores
 * it in component state and submits it back when the form is posted.
 *
 * Bot behavior we defeat:
 *  - bots that POST directly to the action (no GET first) won't have a
 *    token and the action rejects them;
 *  - bots that fetch this endpoint and immediately submit will trip the
 *    time-trap (4s minimum dwell);
 *  - bots that replay tokens get rejected for being expired.
 */
export async function POST() {
  const mountedAt = Date.now();
  const token = issueFormToken(mountedAt);
  return NextResponse.json({ token, mountedAt }, {
    headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
  });
}

export async function GET() {
  // Same as POST — some old browsers / clients prefer GET for CSRF tokens.
  const mountedAt = Date.now();
  const token = issueFormToken(mountedAt);
  return NextResponse.json({ token, mountedAt }, {
    headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
  });
}
