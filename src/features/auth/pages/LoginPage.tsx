import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../../shared/components/Card';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { Badge } from '../../../shared/components/Badge';
import { useAuth } from '../hooks/useAuth';
import { AuthService } from '../services/authService';
import type { AuthCredentials } from '../types/auth.types';

/**
 * LoginPage
 * Premium login experience with mock credentials display
 */
export function LoginPage() {
  const navigate = useNavigate();
  const { login, error, isLoading } = useAuth();
  const [formData, setFormData] = useState<AuthCredentials>({
    email: '',
    password: '',
  });
  const mockCredentials = AuthService.getMockCredentials();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleQuickFill = (email: string, password: string) => {
    setFormData({ email, password });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await login(formData);
      navigate('/dashboard');
    } catch (err) {
      // Error is handled by the auth store
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--bg-app)] to-[var(--bg-surface)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo / Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-2">
            React<span className="text-[var(--primary)]">Arch</span>
          </h1>
          <p className="text-[var(--text-secondary)]">
            Sign in to explore the product architecture baseline
          </p>
        </div>

        {/* Login Card */}
        <Card className="mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="p-4 bg-[var(--danger)]/20 border border-[var(--danger)] rounded-[var(--radius-md)] text-[var(--danger)] text-sm">
                {error}
              </div>
            )}

            {/* Email Input */}
            <Input
              type="email"
              name="email"
              label="Email"
              placeholder="admin@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isLoading}
              error={error ? '' : undefined}
            />

            {/* Password Input */}
            <Input
              type="password"
              name="password"
              label="Password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={isLoading}
              error={error ? '' : undefined}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isLoading}
              className="w-full"
            >
              Sign in
            </Button>
          </form>
        </Card>

        {/* Mock Credentials Display */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-[var(--radius-lg)] p-6">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
            Mock Credentials
          </h3>
          <div className="space-y-3">
            {mockCredentials.map((cred, idx) => (
              <div
                key={idx}
                className="p-3 bg-[var(--bg-card)] border border-[var(--border-muted)] rounded-[var(--radius-md)] group cursor-pointer hover:border-[var(--primary)]/50 transition-colors"
                onClick={() => handleQuickFill(cred.email, cred.password)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-xs font-mono text-[var(--text-secondary)]">
                      {cred.email}
                    </p>
                    <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
                      {cred.password}
                    </p>
                  </div>
                  <Badge variant="default" className="ml-2">
                    {cred.role}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-4">
            💡 Click any credential to auto-fill the form above
          </p>
        </div>
      </div>
    </div>
  );
}