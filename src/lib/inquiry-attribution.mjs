const sessionKey = 'nextapp-inquiry-entry';
let entry;
const pending = new Map();

export function classifyEntry(href, referrer) {
  const url = new URL(href);
  const medium = (url.searchParams.get('utm_medium') || '').toLowerCase();
  let source = 'unknown';
  if (['gclid', 'msclkid', 'gbraid', 'wbraid'].some(key => url.searchParams.has(key))
      || ['cpc', 'ppc', 'paid', 'paid_social', 'display'].includes(medium)) source = 'paid';
  else if (medium === 'organic') source = 'organic';
  else if (!medium && referrer) {
    try {
      const ref = new URL(referrer);
      const engines = /^(?:www\.)?(?:google\.(?:com|co\.uk|com\.pk|ca|com\.au)|bing\.com|duckduckgo\.com|search\.yahoo\.com)$/i;
      if (engines.test(ref.hostname)) source = 'organic';
      else if (ref.origin !== url.origin) source = 'referral';
    } catch { /* Missing or malformed referrer. */ }
  }
  return { landingPath: url.pathname.slice(0, 1024), source };
}

export function captureEntry() {
  if (entry) return entry;
  try { entry = JSON.parse(sessionStorage.getItem(sessionKey)); } catch { /* Storage unavailable. */ }
  if (!entry) {
    entry = classifyEntry(location.href, document.referrer);
    try { sessionStorage.setItem(sessionKey, JSON.stringify(entry)); } catch { /* Use in-memory attribution. */ }
  }
  return entry;
}

export async function submitInquiry(form, endpoint, options) {
  const key = 'nextapp-pending-' + form;
  let id = pending.get(key);
  try { id ||= sessionStorage.getItem(key); } catch { /* Use memory. */ }
  id ||= crypto.randomUUID();
  pending.set(key, id);
  try { sessionStorage.setItem(key, id); } catch { /* Use memory. */ }
  const body = { ...JSON.parse(options.body), inquiry: { ...captureEntry(), submissionId: id } };
  const response = await fetch(endpoint, { ...options, body: JSON.stringify(body) });
  if (response.ok) {
    pending.delete(key);
    try { sessionStorage.removeItem(key); } catch { /* Use memory. */ }
  }
  return response;
}
