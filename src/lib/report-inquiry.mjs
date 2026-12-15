import { randomUUID } from 'node:crypto';

export async function reportInquiry(inquiry) {
  const { SEO_API_BASE_URL, SEO_WEBSITE_ID, SEO_API_ADMIN_KEY } = process.env;
  if (!SEO_API_BASE_URL || !SEO_WEBSITE_ID || !SEO_API_ADMIN_KEY) return;
  const submissionId = /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(inquiry?.submissionId)
    ? inquiry.submissionId : randomUUID();
  const landingPath = typeof inquiry?.landingPath === 'string' && /^\/(?!\/)[^?#\s]*$/.test(inquiry.landingPath)
    ? inquiry.landingPath.slice(0, 1024) : '/(unknown)';
  const source = ['organic', 'paid', 'referral'].includes(inquiry?.source) ? inquiry.source : 'unknown';
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(SEO_API_BASE_URL.replace(/\/$/, '') + '/websites/' + SEO_WEBSITE_ID + '/inquiries', {
        method: 'POST', redirect: 'error', signal: AbortSignal.timeout(2000),
        headers: { 'Content-Type': 'application/json', 'x-admin-api-key': SEO_API_ADMIN_KEY },
        body: JSON.stringify({ submissionId, landingPath, source }),
      });
      if (response.ok) return;
      if (response.status < 500 && response.status !== 429) break;
    } catch { /* Retry a transient failure with the same submission ID. */ }
  }
  console.warn('Project inquiry email accepted; analytics event could not be recorded.');
}
