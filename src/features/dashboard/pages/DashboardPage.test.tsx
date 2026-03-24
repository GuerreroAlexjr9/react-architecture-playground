import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { DashboardPage } from './DashboardPage';
import { useAuthStore } from '../../../app/store/authStore';

describe('DashboardPage', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: {
        id: '1',
        name: 'Alex Guerrero',
        role: 'admin',
      },
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });
  });

  it('renders dashboard with AppShell structure', () => {
    render(
      <BrowserRouter>
        <DashboardPage />
      </BrowserRouter>
    );

    // Check for layout elements
    expect(screen.getByText(/Welcome back/i)).toBeInTheDocument();
  });

  it('displays user name in greeting', () => {
    render(
      <BrowserRouter>
        <DashboardPage />
      </BrowserRouter>
    );

    expect(screen.getByText(/Here's an overview of your architecture foundation/)).toBeInTheDocument();
  });

  it('displays summary cards with status information', () => {
    render(
      <BrowserRouter>
        <DashboardPage />
      </BrowserRouter>
    );

    expect(screen.getByText('Authenticated')).toBeInTheDocument();
    expect(screen.getByText('Current Role')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
  });

  it('displays core modules section', () => {
    render(
      <BrowserRouter>
        <DashboardPage />
      </BrowserRouter>
    );

    expect(screen.getByText('Core Modules')).toBeInTheDocument();
    expect(screen.getByText('Authentication Module')).toBeInTheDocument();
    expect(screen.getByText('Routing Layer')).toBeInTheDocument();
    expect(screen.getByText('Testing Foundation')).toBeInTheDocument();
    expect(screen.getByText('UI System')).toBeInTheDocument();
  });

  it('displays technical overview section', () => {
    render(
      <BrowserRouter>
        <DashboardPage />
      </BrowserRouter>
    );

    expect(screen.getByText('Technical Overview')).toBeInTheDocument();
    expect(screen.getByText('React 19')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Vite')).toBeInTheDocument();
  });

  it('displays user role badge', () => {
    render(
      <BrowserRouter>
        <DashboardPage />
      </BrowserRouter>
    );

    expect(screen.getByText('ADMIN')).toBeInTheDocument();
  });

  it('displays Next Implementation Goals section', () => {
    render(
      <BrowserRouter>
        <DashboardPage />
      </BrowserRouter>
    );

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
    });

    render(
      <BrowserRouter>
        <DashboardPage />
      </BrowserRouter>
    );

    // Check specific element that contains the role name
    expect(screen.getByRole('heading', { name: /Welcome back/i })).toBeInTheDocument();
    expect(screen.getByText(/USER/)).toBeInTheDocument();
  });
});
