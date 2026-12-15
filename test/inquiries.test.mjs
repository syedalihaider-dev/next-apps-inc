import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyEntry, submitInquiry } from '../src/lib/inquiry-attribution.mjs';
import { reportInquiry } from '../src/lib/report-inquiry.mjs';

test('attributes the entry page and keeps paid clicks out of organic search', () => {
  const base = 'https://www.nextappinc.com/services';
  assert.deepEqual(classifyEntry(base + '?utm_term=example#contact', 'https://www.google.com/'), { landingPath: '/services', source: 'organic' });
  assert.equal(classifyEntry(base + '?gclid=example', 'https://www.google.com/').source, 'paid');
  assert.equal(classifyEntry(base, '').source, 'unknown');
});

test('a form retry reuses the inquiry ID and a new successful submission gets a fresh ID', async t => {
  const ids = [];
  globalThis.location = new URL('https://example.com/service');
  globalThis.document = { referrer: '' };
  t.mock.method(globalThis, 'fetch', async (_, options) => {
    ids.push(JSON.parse(options.body).inquiry.submissionId);
    return { ok: ids.length > 1 };
  });
  for (let i = 0; i < 3; i++) await submitInquiry('banner', '/api/contact', { body: '{}' });
  assert.equal(ids[0], ids[1]);
  assert.notEqual(ids[1], ids[2]);
});

test('reporting retries the same anonymous event after a temporary outage', async t => {
  process.env.SEO_API_BASE_URL = 'https://fixture.example/api/v1';
  process.env.SEO_WEBSITE_ID = 'test-site';
  process.env.SEO_API_ADMIN_KEY = 'fixture';
  const payloads = [];
  t.mock.method(globalThis, 'fetch', async (_, options) => {
    payloads.push(JSON.parse(options.body));
    return { ok: payloads.length > 1, status: payloads.length > 1 ? 201 : 503 };
  });
  await reportInquiry({ landingPath: '/service', source: 'organic', email: 'excluded@example.com' });
  assert.deepEqual(payloads[0], payloads[1]);
  assert.deepEqual(Object.keys(payloads[0]).sort(), ['landingPath', 'source', 'submissionId']);
});
