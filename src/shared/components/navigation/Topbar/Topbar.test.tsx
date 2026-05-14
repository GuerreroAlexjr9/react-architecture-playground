import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Topbar } from '.';
import { useAuthStore } from '../../../../app/store/authStore';

describe('Topbar', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: { id: '1', name: 'Alex Guerrero', role: 'admin' },
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });
  });

  it('renders the provided title', () => {
    render(<Topbar title="Reports" />);

    expect(screen.getByRole('heading', { level: 2, name: 'Reports' })).toBeInTheDocument();
  });

  it('falls back to "Dashboard" when no title is given', () => {
    render(<Topbar />);

    expect(screen.getByRole('heading', { level: 2, name: 'Dashboard' })).toBeInTheDocument();
  });

  it('renders the user role badge with capitalised label', () => {
    render(<Topbar />);

    expect(screen.getByText('Admin')).toBeInTheDocument();
  });

  it('does not render the role badge when there is no user', () => {
    useAuthStore.setState({ user: null, isAuthenticated: false });

    render(<Topbar />);

    expect(screen.queryByText(/admin|user/i)).not.toBeInTheDocument();
  });

  it('renders breadcrumb items when provided', () => {
    render(
      <Topbar
        title="Account"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Settings' }]}
      />,
    );

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });
});
