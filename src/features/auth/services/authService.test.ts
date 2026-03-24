import { describe, it, expect } from 'vitest';
import { AuthService } from './authService';

describe('AuthService', () => {
  it('should successfully login with valid admin credentials', async () => {
    const credentials = { email: 'admin@example.com', password: 'admin123' };
    const response = await AuthService.login(credentials);

    expect(response.success).toBe(true);
    expect(response.user).toBeDefined();
    expect(response.user?.name).toBe('Alex Guerrero');
    expect(response.user?.role).toBe('admin');
    expect(response.error).toBeUndefined();
  });

  it('should successfully login with valid user credentials', async () => {
    const credentials = { email: 'user@example.com', password: 'user123' };
    const response = await AuthService.login(credentials);

    expect(response.success).toBe(true);
    expect(response.user).toBeDefined();
    expect(response.user?.name).toBe('Sam Developer');
    expect(response.user?.role).toBe('user');
  });

  it('should reject login with incorrect password', async () => {
    const credentials = { email: 'admin@example.com', password: 'wrongpassword' };
    const response = await AuthService.login(credentials);

    expect(response.success).toBe(false);
    expect(response.user).toBeUndefined();
    expect(response.error).toBe('Invalid email or password');
  });

  it('should reject login with non-existent email', async () => {
    const credentials = { email: 'nonexistent@example.com', password: 'password123' };
    const response = await AuthService.login(credentials);

    expect(response.success).toBe(false);
    expect(response.error).toBe('Invalid email or password');
  });

  it('should reject login with invalid email format', async () => {
    const credentials = { email: 'invalid-email', password: 'password123' };
    const response = await AuthService.login(credentials);

    expect(response.success).toBe(false);
    expect(response.error).toBe('Invalid email format');
  });

  it('should reject login with too short password', async () => {
    const credentials = { email: 'admin@example.com', password: 'abc' };
    const response = await AuthService.login(credentials);

    expect(response.success).toBe(false);
    expect(response.error).toBe('Password must be at least 4 characters');
  });

  it('should return mock credentials for display', () => {
    const mockCredentials = AuthService.getMockCredentials();

    expect(mockCredentials).toHaveLength(2);
    expect(mockCredentials[0].email).toBe('admin@example.com');
    expect(mockCredentials[1].email).toBe('user@example.com');
  });

  it('should simulate network delay', async () => {
    const startTime = Date.now();
    await AuthService.login({ email: 'admin@example.com', password: 'admin123' });
    const duration = Date.now() - startTime;

    expect(duration).toBeGreaterThanOrEqual(1000);
  });
});
