import React from 'react';
import { useAuth } from '../../../../features/auth/hooks/useAuth';
import { Badge } from '../../ui/Badge';

/**
 * Topbar component
 * Top navigation with context, breadcrumb, and user info
 */
interface TopbarProps {
  title?: string;
  breadcrumb?: Array<{ label: string; href?: string }>;
}

export function Topbar({ title = 'Dashboard', breadcrumb = [] }: TopbarProps) {
  const { user } = useAuth();

  return (
    <div className="flex items-center justify-between w-full">
      <div>
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          {title}
        </h2>
        {breadcrumb.length > 0 && (
          <nav className="mt-2 flex gap-2 text-sm text-[var(--text-muted)]">
            {breadcrumb.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span>/</span>}
                {crumb.href ? (
                  <a
                    href={crumb.href}
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    {crumb.label}
                  </a>
                ) : (
                  <span>{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
      </div>
      {user && (
        <Badge variant="default">
          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
        </Badge>
      )}
    </div>
  );
}
