import { afterEach, expect, it, vi } from 'vitest';
import worker from '../../src/index';
import type { AppEnv } from '../../src/types';

afterEach(() => vi.restoreAllMocks());

it('returns a safe 500 and logs one matching request reference', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  const env = {
    DB: { prepare: () => { throw new Error('private dependency diagnostic'); } },
  } as unknown as AppEnv;
  const response = await worker.fetch(new Request('https://test.invalid/api/events/local-fixture', {
    headers: { 'X-Request-ID': 'untrusted-reference' },
  }), env);
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: 'Internal server error' });
  const requestId = response.headers.get('X-Request-ID');
  expect(requestId).toMatch(/^[a-f0-9-]{36}$/);
  expect(log).toHaveBeenCalledTimes(1);
  const entry = JSON.parse(log.mock.calls[0][0]);
  expect(entry).toMatchObject({
    requestId, method: 'GET', route: '/api/events/:id',
    status: 500, level: 'error', errorCode: 'INTERNAL_ERROR',
  });
  expect(entry.durationMs).toBeGreaterThanOrEqual(0);
  expect(log.mock.calls[0][0]).not.toMatch(/local-fixture|private dependency diagnostic|untrusted-reference/);
});

it('fails closed when the runtime admin secret is missing', async () => {
  vi.spyOn(console, 'info').mockImplementation(() => {});
  const response = await worker.fetch(new Request('https://test.invalid/api/admin/events', {
    method: 'POST',
    headers: { Authorization: 'Bearer synthetic-local-credential' },
  }), {} as AppEnv);
  expect(response.status).toBe(401);
});
