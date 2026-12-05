import { describe, expect, it } from 'vitest';
// The ONLY production test layer: read-only GET requests, NO mutations.
const BASE_URL = process.env.TICKET_TEST_BASE_URL;
if (!BASE_URL || !/^https:\/\//.test(BASE_URL) ||
    /localhost|127\.0\.0\.1/.test(BASE_URL)) {
  throw new Error('Production smoke requires an explicit HTTPS BASE_URL (never localhost)');
}
describe('read-only deployed full-stack smoke', () => {
  async function get(path: string, contentType: RegExp) {
    const response = await fetch(new URL(path, BASE_URL), { method: 'GET', redirect: 'error' });
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toMatch(contentType);
    return response;
  }

  it('reports v1.1 health', async () => {
    const response = await get('/api/health', /^application\/json\b/i);
    expect(await response.json()).toMatchObject({ status: 'ok', version: '1.1.0' });
  });

  it('returns the D1 event list', async () => {
    const response = await get('/api/events', /^application\/json\b/i);
    const { events } = await response.json();
    expect(Array.isArray(events)).toBe(true);
    for (const event of events) {
      expect(event).toMatchObject({
        id: expect.any(String), title: expect.any(String), startsAt: expect.any(String),
      });
      expect(Number.isInteger(event.remainingSeats)).toBe(true);
      expect(event.remainingSeats).toBeGreaterThanOrEqual(0);
    }
  });

  it('returns the public KV configuration', async () => {
    const response = await get('/api/config', /^application\/json\b/i);
    const config = await response.json();
    expect(config.siteName).toEqual(expect.any(String));
    expect(Array.isArray(config.supportedLocales)).toBe(true);
    expect(config.supportedLocales.every((locale: unknown) => typeof locale === 'string')).toBe(true);
    expect(config.announcement === null || typeof config.announcement === 'string').toBe(true);
  });

  it('serves the React entry document', async () => {
    const response = await get('/', /^text\/html\b/i);
    const html = await response.text();
    expect(html).toMatch(/\bid=["']root["']/);
    expect(html).toMatch(/\bsrc=["']\/assets\/app\.js["']/);
    expect(html).toMatch(/\bhref=["']\/styles\.css["']/);
  });

  it.each([
    ['/styles.css', /^text\/css\b/i],
    ['/assets/app.js', /^(?:text|application)\/javascript\b/i],
  ] as const)('serves %s with its asset MIME type', async (path, mime) => {
    const response = await get(path, mime);
    expect((await response.text()).trim().length).toBeGreaterThan(0);
  });
});
