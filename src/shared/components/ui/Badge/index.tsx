import React from 'react';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

/**
 * Badge component
 * A small label or indicator for status, role, or category
 */
export function Badge({
  children,
  variant = 'default',
  className = '',
}: BadgeProps) {
  const variantStyles = {
    default: 'bg-[var(--primary-soft)] text-[var(--primary)]',
    success: 'bg-[#22c27a]/20 text-[var(--success)]',
    warning: 'bg-[#f2b84d]/20 text-[var(--warning)]',
    danger: 'bg-[#ff6f74]/20 text-[var(--danger)]',
    info: 'bg-[#64a4ff]/20 text-[var(--info)]',
  };

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
