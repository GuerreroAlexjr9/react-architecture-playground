import { http, HttpResponse, delay } from 'msw';
import { db } from './db';
import type { AuthCredentials, AuthResponse } from '../features/auth/types/auth.types';

const API = '/api';

const DEMO_PASSWORDS: Record<string, string> = {
  'admin@example.com': 'admin123',
  'user@example.com': 'user123',
};

export const handlers = [
  http.post(`${API}/auth/login`, async ({ request }) => {
    const body = (await request.json()) as AuthCredentials;
    await delay(600);

    const user = db.user.findFirst({ where: { email: { equals: body.email } } });
    const expected = DEMO_PASSWORDS[body.email];

    if (!user || !expected || expected !== body.password) {
      return HttpResponse.json<AuthResponse>(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    return HttpResponse.json<AuthResponse>({
      success: true,
      user: { id: user.id, name: user.name, role: user.role },
      message: `Welcome back, ${user.name}!`,
    });
  }),

  http.post(`${API}/auth/logout`, async () => {
    await delay(200);
    return HttpResponse.json<AuthResponse>({ success: true, message: 'Logged out' });
  }),

  http.get(`${API}/users`, async ({ request }) => {
    const url = new URL(request.url);
    const role = url.searchParams.get('role');
    await delay(300);
    const users = db.user.getAll().filter((u) => (role ? u.role === role : true));
    return HttpResponse.json({
      data: users.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        createdAt: u.createdAt,
      })),
      total: users.length,
    });
  }),

  http.get(`${API}/metrics`, async () => {
    await delay(250);
    return HttpResponse.json({ data: db.metric.getAll() });
  }),
];
