import { describe, it, expect } from 'vitest';

describe('MSW handlers (smoke)', () => {
  it('POST /api/auth/login returns success for admin', async () => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'admin@example.com', password: 'admin123' }),
    });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.user.role).toBe('admin');
  });

  it('POST /api/auth/login rejects invalid credentials', async () => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'admin@example.com', password: 'nope' }),
    });
    expect(res.status).toBe(401);
    const json = await res.json();
    expect(json.success).toBe(false);
  });

  it('GET /api/users returns a paginated-shaped response', async () => {
    const res = await fetch('/api/users');
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(Array.isArray(json.data)).toBe(true);
    expect(json.total).toBe(json.data.length);
    expect(json.data.length).toBeGreaterThan(0);
  });

  it('GET /api/users?role=admin filters by role', async () => {
    const res = await fetch('/api/users?role=admin');
    const json = await res.json();
    expect(json.data.every((u: { role: string }) => u.role === 'admin')).toBe(true);
  });

  it('GET /api/metrics returns the seeded metrics', async () => {
    const res = await fetch('/api/metrics');
    const json = await res.json();
    expect(json.data.length).toBe(4);
    expect(json.data[0]).toHaveProperty('label');
    expect(json.data[0]).toHaveProperty('value');
  });
});
