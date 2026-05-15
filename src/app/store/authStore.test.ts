import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useAuthStore } from './authStore';
import type { AuthCredentials } from '../../features/auth/types/auth.types';

describe('Auth Store', () => {
  beforeEach(() => {
    localStorage.clear();
    // Reset store state before each test
    useAuthStore.setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      hasHydrated: true,
    });
  });

  it('should initialize with empty state', () => {
    const { result } = renderHook(() => useAuthStore());

    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('should login successfully with valid credentials', async () => {
    const { result } = renderHook(() => useAuthStore());
    const credentials: AuthCredentials = {
      email: 'admin@example.com',
      password: 'admin123',
    };

    let returned: Awaited<ReturnType<typeof result.current.login>> | undefined;
    await act(async () => {
      returned = await result.current.login(credentials);
    });

    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.user).toBeDefined();
      expect(result.current.user?.name).toBe('Alex Guerrero');
      expect(result.current.error).toBeNull();
      expect(result.current.isLoading).toBe(false);
    });
    expect(returned).not.toBeNull();
    expect(returned?.name).toBe('Alex Guerrero');
  });

  it('should set error on failed login', async () => {
    const { result } = renderHook(() => useAuthStore());
    const credentials: AuthCredentials = {
      email: 'admin@example.com',
      password: 'wrongpassword',
    };

    let returned: Awaited<ReturnType<typeof result.current.login>> | undefined;
    await act(async () => {
      returned = await result.current.login(credentials);
    });

    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
      expect(result.current.error).toBe('Invalid email or password');
      expect(result.current.isLoading).toBe(false);
    });
    expect(returned).toBeNull();
  });

  it('should set loading state during login', async () => {
    const { result } = renderHook(() => useAuthStore());
    const credentials: AuthCredentials = {
      email: 'admin@example.com',
      password: 'admin123',
    };

    act(() => {
      result.current.login(credentials);
    });

    expect(result.current.isLoading).toBe(true);
  });

  it('should logout successfully', async () => {
    const { result } = renderHook(() => useAuthStore());

    // First login
    await act(async () => {
      await result.current.login({
        email: 'admin@example.com',
        password: 'admin123',
      });
    });

    expect(result.current.isAuthenticated).toBe(true);

    // Then logout
    await act(async () => {
      await result.current.logout();
    });

    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
      expect(result.current.error).toBeNull();
    });
  });

  it('should clear error', () => {
    // Set error directly on store
    useAuthStore.setState({ error: 'Some error' });
    
    const { result } = renderHook(() => useAuthStore());
    
    // Verify error is set
    expect(result.current.error).toBe('Some error');

    // Clear error
    act(() => {
      result.current.clearError();
    });

    expect(result.current.error).toBeNull();
  });
});
