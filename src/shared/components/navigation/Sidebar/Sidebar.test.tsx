import { describe, it, expect, beforeEach, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Sidebar } from '.';
import { useAuthStore } from '../../../../app/store/authStore';
import { renderWithRouter } from '../../../../test/utils';

const navigateMock = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>(
    'react-router-dom',
  );
  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

describe('Sidebar', () => {
  beforeEach(() => {
    navigateMock.mockReset();
    useAuthStore.setState({
      user: { id: '1', name: 'Alex Guerrero', role: 'admin' },
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });
  });

  it('renders the four default navigation items', () => {
    renderWithRouter(<Sidebar />, { route: '/dashboard' });

    expect(screen.getByRole('button', { name: /dashboard/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /architecture/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /testing/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /settings/i })).toBeInTheDocument();
  });

  it('marks the current route with aria-current="page"', () => {
    renderWithRouter(<Sidebar />, { route: '/dashboard' });

    const dashboard = screen.getByRole('button', { name: /dashboard/i });
    expect(dashboard).toHaveAttribute('aria-current', 'page');
  });

  it('disables unbuilt destinations and shows a "Soon" badge', () => {
    renderWithRouter(<Sidebar />, { route: '/dashboard' });

    const architecture = screen.getByRole('button', { name: /architecture/i });
    expect(architecture).toBeDisabled();
    expect(architecture).toHaveAttribute('aria-disabled', 'true');
    // Three disabled items should render three "Soon" badges.
    expect(screen.getAllByText(/soon/i)).toHaveLength(3);
  });

  it('does not navigate when a disabled item is clicked', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Sidebar />, { route: '/dashboard' });

    await user.click(screen.getByRole('button', { name: /architecture/i }));

    expect(navigateMock).not.toHaveBeenCalled();
  });

  it('navigates to the item href when an enabled item is clicked', async () => {
    const user = userEvent.setup();
    const items = [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Reports', href: '/reports' },
    ];
    renderWithRouter(<Sidebar items={items} />, { route: '/dashboard' });

    await user.click(screen.getByRole('button', { name: /reports/i }));

    expect(navigateMock).toHaveBeenCalledWith('/reports');
  });

  it('logs out and redirects to /login', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Sidebar />, { route: '/dashboard' });

    await user.click(screen.getByRole('button', { name: /logout/i }));

    await waitFor(() => {
      expect(navigateMock).toHaveBeenCalledWith('/login');
    });
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(useAuthStore.getState().user).toBeNull();
  });

  it('renders the authenticated user name and role', () => {
    renderWithRouter(<Sidebar />, { route: '/dashboard' });

    expect(screen.getByText('Alex Guerrero')).toBeInTheDocument();
    expect(screen.getByText('admin')).toBeInTheDocument();
  });
});
