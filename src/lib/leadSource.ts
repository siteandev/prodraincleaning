/**
 * Lead-source tracking with no paid tools.
 *
 * 1. WhatsApp: every wa.me link gets a first line that says where the visitor
 *    came from ("Hi, I found your website on Google." / "Hi, I saw your ad on Google."),
 *    so the owner can see SEO vs ads leads straight in his WhatsApp chats.
 * 2. Taps: every call or WhatsApp tap is logged as one row in a Google Sheet
 *    (separate Apps Script web app, NOT the lead-form endpoint, so the owner
 *    gets no alert email per tap). A tap means someone reached for the phone,
 *    not that the call connected or turned into a job.
 */

/** Apps Script web app that appends one row per tap to the "Taps" sheet. Empty = logging off. */
export const TAPS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbz9qTFpQcwAa614329vshNskiimYMen8xRDCBpNMJ1Ra-OpdBgU1jChYkJfK7JTlMqSPQ/exec';

export type VisitSource = 'google_ads' | 'google_search' | 'other_site' | 'direct';

const KEY = 'pd_visit_source';

/** Work out where this visit came from, once per browser session (first touch wins). */
export function captureVisitSource(): VisitSource {
  if (typeof window === 'undefined') return 'direct';
  try {
    const saved = window.sessionStorage.getItem(KEY) as VisitSource | null;
    if (saved) return saved;
  } catch { /* storage blocked: fall through */ }

  const params = new URLSearchParams(window.location.search);
  const ref = document.referrer || '';
  let refHost = '';
  try { refHost = ref ? new URL(ref).hostname : ''; } catch { refHost = ''; }

  let source: VisitSource = 'direct';
  if (params.has('gclid') || params.has('gbraid') || params.has('wbraid') ||
      (params.get('utm_source') || '').toLowerCase() === 'google' && /cpc|ppc|paid/i.test(params.get('utm_medium') || '')) {
    source = 'google_ads';
  } else if (/(^|\.)google\./i.test(refHost)) {
    source = 'google_search';
  } else if (refHost && refHost !== window.location.hostname) {
    source = 'other_site';
  }
  try { window.sessionStorage.setItem(KEY, source); } catch { /* ignore */ }
  return source;
}

const OPENERS: Record<VisitSource, string> = {
  google_search: 'Hi, I found your website on Google.',
  google_ads: 'Hi, I saw your ad on Google.',
  other_site: 'Hi, I found your website.',
  direct: 'Hi, I found your website.',
};

/** Rewrite a wa.me link so the pre-filled message opens with the visit source. */
export function whatsappHrefWithSource(href: string, source: VisitSource): string {
  try {
    const url = new URL(href, window.location.origin);
    const opener = OPENERS[source];
    const current = (url.searchParams.get('text') || '').trim();
    if (Object.values(OPENERS).includes(current.replace(/\s+$/, ''))) return href; // already tagged
    // Source line only: the visitor types their own problem (drain, plumbing, sump pump...)
    // Build the query by hand: URLSearchParams writes spaces as "+", which some WhatsApp apps show literally
    return `${url.origin}${url.pathname}?text=${encodeURIComponent(`${opener} `)}`;
  } catch {
    return href;
  }
}

/** Log one call/WhatsApp tap to the Sheet. Fire-and-forget; never blocks the tap. */
export function logTap(action: 'call' | 'whatsapp', source: VisitSource, extra: Record<string, string> = {}) {
  if (!TAPS_ENDPOINT || typeof window === 'undefined') return;
  const payload = JSON.stringify({
    action,
    source,
    page: window.location.pathname,
    device: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
    ...extra,
  });
  try {
    const blob = new Blob([payload], { type: 'text/plain;charset=utf-8' });
    if (navigator.sendBeacon && navigator.sendBeacon(TAPS_ENDPOINT, blob)) return;
  } catch { /* fall back to fetch */ }
  try {
    fetch(TAPS_ENDPOINT, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: payload });
  } catch { /* ignore */ }
}
