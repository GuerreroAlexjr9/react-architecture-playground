import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { Button } from '../components/Button';

/**
 * Sidebar component
 * Main navigation for authenticated users
 */
export interface SidebarItem {
  icon?: React.ReactNode;
  label: string;
  href?: string;
  active?: boolean;
  onClick?: () => void;
}

interface SidebarProps {
  items?: SidebarItem[];
}

export function Sidebar({ items = [] }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const defaultItems: SidebarItem[] = [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Architecture', href: '#' },
    { label: 'Testing', href: '#' },
    { label: 'Settings', href: '#' },
  ];

  const navItems = items.length > 0 ? items : defaultItems;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Logo / Header */}
      <div className="px-6 py-6 border-b border-[var(--border-default)]">
        <h1 className="text-lg font-bold text-[var(--text-primary)]">
          React<span className="text-[var(--primary)]">Arch</span>
        </h1>
        <p className="text-xs text-[var(--text-muted)] mt-1">
          Architecture Playground
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-2">
        {navItems.map((item, idx) => (
          <button
            key={idx}
            onClick={() => {
              if (item.href) navigate(item.href);
              item.onClick?.();
            }}
            className="w-full text-left px-4 py-2.5 rounded-[var(--radius-md)] text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)] transition-colors"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* User Section */}
      <div className="px-3 py-6 border-t border-[var(--border-default)] space-y-3">
        {user && (
          <div className="px-4 py-2">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              {user.name}
            </p>
            <p className="text-xs text-[var(--text-muted)] capitalize">
              {user.role}
            </p>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className="w-full justify-center"
        >
          Logout
        </Button>
      </div>
    </div>
  );
}
