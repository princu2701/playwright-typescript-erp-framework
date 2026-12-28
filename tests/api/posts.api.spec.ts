import { test, expect } from '@playwright/test';

/**
 * API layer tests (hybrid framework: same repo, same CI, API project).
 * Target is a public sandbox API; assertions check status, shape and types,
 * mirroring schema validation done with REST Assured in Java suites.
 */
test.describe('Posts API', () => {
  test('GET /posts returns a list with the expected shape', async ({ request }) => {
    const res = await request.get('/posts');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    for (const key of ['userId', 'id', 'title', 'body']) {
      expect(body[0]).toHaveProperty(key);
    }
    expect(typeof body[0].id).toBe('number');
    expect(typeof body[0].title).toBe('string');
  });

  test('GET /posts/1 returns a single post', async ({ request }) => {
    const res = await request.get('/posts/1');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(1);
  });

  test('POST /posts creates a resource (201)', async ({ request }) => {
    const res = await request.post('/posts', {
      data: { title: 'QA automation', body: 'Playwright API test', userId: 1 },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.title).toBe('QA automation');
    expect(body.id).toBeTruthy();
  });

  test('GET unknown post returns 404', async ({ request }) => {
    const res = await request.get('/posts/99999');
    expect(res.status()).toBe(404);
  });
});
