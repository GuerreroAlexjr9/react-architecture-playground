import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../features/auth/hooks/useAuth';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { Logomark } from '../../../brand';

/**
 * Sidebar component
 * Main navigation for authenticated users.
 *
 * Items can be `disabled` to honestly represent destinations that exist in
 * the product map but have not been implemented yet. Disabled items render
 * as non-interactive with a visible "Soon" badge so the navigation never
 * silently fails or redirects to an unexpected page.
 */
export interface SidebarItem {
  icon?: React.ReactNode;
  label: string;
  href?: string;
  disabled?: boolean;
  onClick?: () => void;
}

interface SidebarProps {
  items?: SidebarItem[];
}

const DEFAULT_ITEMS: SidebarItem[] = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Architecture', href: '/architecture', disabled: true },
  { label: 'Testing', href: '/testing', disabled: true },
  { label: 'Settings', href: '/settings', disabled: true },
];

export function Sidebar({ items }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const navItems = items && items.length > 0 ? items : DEFAULT_ITEMS;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="px-6 py-6 border-b border-line">
        <Logomark tagline="Architecture Playground" />
      </div>

      {/* Navigation */}
      <nav
        aria-label="Primary"
        className="flex-1 px-3 py-6 space-y-1"
      >
        {navItems.map((item) => {
          const isActive =
            !item.disabled &&
            !!item.href &&
            (item.href === '/'
              ? pathname === '/'
              : pathname === item.href || pathname.startsWith(`${item.href}/`));

          const baseClasses =
            'group w-full flex items-center justify-between gap-2 text-left px-4 py-2.5 rounded-md text-sm font-medium transition-colors';
          const stateClasses = item.disabled
            ? 'text-fg-subtle cursor-not-allowed opacity-60'
            : isActive
              ? 'bg-primary-soft text-fg'
              : 'text-fg-muted hover:bg-card hover:text-fg';

          return (
            <button
              key={item.label}
              type="button"
              disabled={item.disabled}
              aria-current={isActive ? 'page' : undefined}
              aria-disabled={item.disabled || undefined}
              onClick={() => {
                if (item.disabled) return;
                if (item.href) navigate(item.href);
                item.onClick?.();
              }}
              className={`${baseClasses} ${stateClasses}`}
            >
              <span>{item.label}</span>
              {item.disabled && (
                <Badge variant="default" className="text-[10px] uppercase tracking-wide">
                  Soon
                </Badge>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="px-3 py-6 border-t border-line space-y-3">
        {user && (
          <div className="px-4 py-2">
            <p className="text-sm font-medium text-fg">
              {user.name}
            </p>
            <p className="text-xs text-fg-subtle capitalize">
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
