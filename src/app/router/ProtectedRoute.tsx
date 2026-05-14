import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * ProtectedRoute component
 * Guards access to routes that require authentication.
 * Redirects to /login if the user is not authenticated.
 *
 * Note: an `isLoading` branch will be reintroduced once the auth store
 * persists/rehydrates from storage (planned in the data layer phase).
 * Until then, the store boots synchronously to a deterministic state and
 * a loading screen would only flicker.
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}