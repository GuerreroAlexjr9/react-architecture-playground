import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * Guards routes that require an authenticated session.
 *
 * Renders a small loading shell until the persisted auth slice has
 * rehydrated from storage, so deep links don't flicker through `/login`
 * before the saved session is restored. After hydration, redirects
 * unauthenticated users to `/login`.
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  if (!hasHydrated) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-screen items-center justify-center bg-canvas text-fg-muted"
      >
        <span className="sr-only">Restoring session…</span>
        <div
          aria-hidden="true"
          className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-primary"
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
