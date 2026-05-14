import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppShell } from './AppShell';

describe('AppShell', () => {
  it('renders sidebar, topbar and children together', () => {
    render(
      <AppShell
        sidebar={<div>SIDEBAR</div>}
        topbar={<div>TOPBAR</div>}
      >
        <p>page content</p>
      </AppShell>,
    );

    expect(screen.getByText('SIDEBAR')).toBeInTheDocument();
    expect(screen.getByText('TOPBAR')).toBeInTheDocument();
    expect(screen.getByText('page content')).toBeInTheDocument();
  });

  it('exposes a toggle button for the sidebar with an accessible label', async () => {
    const user = userEvent.setup();
    render(
      <AppShell sidebar={<div>SIDEBAR</div>} topbar={<div>TOPBAR</div>}>
        <p>x</p>
      </AppShell>,
    );

    const toggle = screen.getByRole('button', { name: /toggle sidebar/i });
    expect(toggle).toBeInTheDocument();
    await user.click(toggle);
    // Toggle must remain available so the user can re-open the sidebar.
    expect(screen.getByRole('button', { name: /toggle sidebar/i })).toBeInTheDocument();
  });

  it('omits the sidebar toggle when no sidebar is provided', () => {
    render(
      <AppShell topbar={<div>TOPBAR</div>}>
        <p>x</p>
      </AppShell>,
    );

    expect(screen.queryByRole('button', { name: /toggle sidebar/i })).not.toBeInTheDocument();
  });

  it('renders children inside a <main> landmark', () => {
    render(
      <AppShell>
        <p>only content</p>
      </AppShell>,
    );

    expect(screen.getByRole('main')).toContainElement(screen.getByText('only content'));
  });
});
