import { create } from 'zustand';
import { AuthService } from '../../features/auth/services/authService';
import type { AuthCredentials, User } from '../../features/auth/types/auth.types';

interface AuthStoreState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  /**
   * Attempts to authenticate with the given credentials.
   * Returns the authenticated `User` on success, or `null` when the
   * credentials are invalid or the request fails. Errors are surfaced
   * via the `error` field; this function never throws for expected
   * authentication failures so callers can branch on the return value.
   */
  login: (credentials: AuthCredentials) => Promise<User | null>;
  logout: () => Promise<void>;
  clearError: () => void;
}

/**
 * Global auth store using Zustand
 * Manages authentication state and async operations
 */
export const useAuthStore = create<AuthStoreState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (credentials: AuthCredentials) => {
    set({ isLoading: true, error: null });
    try {
      const response = await AuthService.login(credentials);
      if (response.success && response.user) {
        set({
          user: response.user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
        return response.user;
      }
      set({
        isLoading: false,
        error: response.error || 'Login failed',
      });
      return null;
    } catch (err) {
      set({
        isLoading: false,
        error: err instanceof Error ? err.message : 'An error occurred',
      });
      return null;
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await AuthService.logout();
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (err) {
      set({
        isLoading: false,
        error: err instanceof Error ? err.message : 'Logout failed',
      });
    }
  },

  clearError: () => set({ error: null }),
}));