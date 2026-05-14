import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Input, Badge } from '../../../shared/components/ui';
import { Logo } from '../../../shared/brand';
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
    const user = await login(formData);
    if (user) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-canvas to-surface flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="text-center mb-8">
          <Logo className="h-10 w-10 mx-auto mb-4 text-primary" />
          <h1 className="text-4xl font-bold text-fg mb-2 tracking-tight">
            Axiom
          </h1>
          <p className="text-fg-muted">
            Frontend architecture, from first principles.
          </p>
        </div>

        {/* Login Card */}
        <Card className="mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="p-4 bg-danger/20 border border-danger rounded-md text-danger text-sm">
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
              invalid={Boolean(error)}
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
              invalid={Boolean(error)}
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
        <div className="bg-surface border border-line rounded-lg p-6">
          <h3 className="text-sm font-semibold text-fg mb-4">
            Mock Credentials
          </h3>
          <div className="space-y-3">
            {mockCredentials.map((cred, idx) => (
              <div
                key={idx}
                className="p-3 bg-card border border-line-subtle rounded-md group cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => handleQuickFill(cred.email, cred.password)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-xs font-mono text-fg-muted">
                      {cred.email}
                    </p>
                    <p className="text-xs font-mono text-fg-subtle mt-1">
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
          <p className="text-xs text-fg-subtle mt-4">
            💡 Click any credential to auto-fill the form above
          </p>
        </div>
      </div>
    </div>
  );
}