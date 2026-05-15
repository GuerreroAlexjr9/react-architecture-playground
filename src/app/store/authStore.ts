import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AuthService } from '../../features/auth/services/authService';
import type { AuthCredentials, User } from '../../features/auth/types/auth.types';

interface AuthStoreState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  /** True once the persisted slice has been read from storage. */
  hasHydrated: boolean;
  login: (credentials: AuthCredentials) => Promise<User | null>;
  logout: () => Promise<void>;
  clearError: () => void;
  setHasHydrated: (value: boolean) => void;
}

const STORAGE_KEY = 'axiom.auth';

export const useAuthStore = create<AuthStoreState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      hasHydrated: false,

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
      setHasHydrated: (value: boolean) => set({ hasHydrated: value }),
    }),
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
