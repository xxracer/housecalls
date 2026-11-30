type Gtag = (...args: unknown[]) => void;

export function track(event: string, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: Gtag };
  w.gtag?.('event', event, params);
}
