import type { AuthCredentials, AuthResponse, User, UserRole } from '../types/auth.types';

// Mock credentials for demo purposes
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'admin@example.com': {
    password: 'admin123',
    user: {
      id: '1',
      name: 'Alex Guerrero',
      role: 'admin' as UserRole,
    },
  },
  'user@example.com': {
    password: 'user123',
    user: {
      id: '2',
      name: 'Sam Developer',
      role: 'user' as UserRole,
    },
  },
};

/**
 * Mock authentication service
 * Simulates a real backend authentication API
 */
export class AuthService {
  /**
   * Simulate login with credentials
   * Resolves after 1 second to simulate network delay
   */
  static async login(credentials: AuthCredentials): Promise<AuthResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Validate email format
    if (!this.validateEmail(credentials.email)) {
      return {
        success: false,
        error: 'Invalid email format',
      };
    }

    // Validate password strength
    if (!credentials.password || credentials.password.length < 4) {
      return {
        success: false,
        error: 'Password must be at least 4 characters',
      };
    }

    // Check credentials against mock users
    const mockUser = MOCK_USERS[credentials.email];
    if (!mockUser || mockUser.password !== credentials.password) {
      return {
        success: false,
        error: 'Invalid email or password',
      };
    }

    // Success
    return {
      success: true,
      user: mockUser.user,
      message: `Welcome back, ${mockUser.user.name}!`,
    };
  }

  /**
   * Logout (no-op, just returns success)
   */
  static async logout(): Promise<AuthResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      success: true,
      message: 'Logged out successfully',
    };
  }

  /**
   * Get mock credentials for display in login form
   */
  static getMockCredentials() {
    return [
      { email: 'admin@example.com', password: 'admin123', role: 'Admin' },
      { email: 'user@example.com', password: 'user123', role: 'User' },
    ];
  }

  /**
   * Simple email validation
   */
  private static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
