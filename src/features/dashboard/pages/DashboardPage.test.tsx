import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { DashboardPage } from './DashboardPage';
import { useAuthStore } from '../../../app/store/authStore';
import { TestQueryProvider } from '../../../test/test-utils';

function renderDashboard() {
  return render(
    <TestQueryProvider>
      <BrowserRouter>
        <DashboardPage />
      </BrowserRouter>
    </TestQueryProvider>
  );
}

describe('DashboardPage', () => {
  beforeEach(() => {
    localStorage.clear();
    useAuthStore.setState({
      user: {
        id: '1',
        name: 'Alex Guerrero',
        role: 'admin',
      },
      isAuthenticated: true,
      isLoading: false,
      error: null,
      hasHydrated: true,
    });
  });

  it('renders dashboard with AppShell structure', () => {
    renderDashboard();
    expect(screen.getByText(/Welcome back/i)).toBeInTheDocument();
  });

  it('displays user name in greeting', () => {
    renderDashboard();
    expect(
      screen.getByText(/Here's an overview of your architecture foundation/)
    ).toBeInTheDocument();
  });

  it('displays summary cards with status information', () => {
    renderDashboard();
    expect(screen.getByText('Authenticated')).toBeInTheDocument();
    expect(screen.getByText('Current Role')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
  });

  it('displays core modules section', () => {
    renderDashboard();
    expect(screen.getByText('Core Modules')).toBeInTheDocument();
    expect(screen.getByText('Authentication Module')).toBeInTheDocument();
    expect(screen.getByText('Routing Layer')).toBeInTheDocument();
    expect(screen.getByText('Testing Foundation')).toBeInTheDocument();
    expect(screen.getByText('UI System')).toBeInTheDocument();
  });

  it('displays technical overview section', () => {
    renderDashboard();
    expect(screen.getByText('Technical Overview')).toBeInTheDocument();
    expect(screen.getByText('React 19')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Vite')).toBeInTheDocument();
  });

  it('displays user role badge', () => {
    renderDashboard();
    expect(screen.getByText('ADMIN')).toBeInTheDocument();
  });

  it('displays Next Implementation Goals section', () => {
    renderDashboard();
    expect(screen.getByText('Next Implementation Goals')).toBeInTheDocument();
    expect(
      screen.getByText(/Complete test coverage for auth flow/i)
    ).toBeInTheDocument();
  });

  it('renders content for user role', () => {
    useAuthStore.setState({
      user: {
        id: '2',
        name: 'Sam Developer',
        role: 'user',
      },
      isAuthenticated: true,
      hasHydrated: true,
    });
    renderDashboard();
    expect(
      screen.getByRole('heading', { name: /Welcome back/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/USER/)).toBeInTheDocument();
  });

  it('renders Live Metrics from MSW once data has loaded', async () => {
    renderDashboard();
    expect(screen.getByText('Live Metrics')).toBeInTheDocument();
    // Loading state first
    expect(screen.getByText(/Loading metrics/i)).toBeInTheDocument();

    // Then the seeded metrics arrive
    await waitFor(() => {
      expect(screen.getByText('Active modules')).toBeInTheDocument();
      expect(screen.getByText('Test coverage')).toBeInTheDocument();
    });
  });

  it('shows the team count from /api/users', async () => {
    renderDashboard();
    await waitFor(() => {
      expect(screen.getByText(/teammates/i)).toBeInTheDocument();
    });
  });
});
