import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

/**
 * Card component
 * A reusable container for content with optional header and footer
 */
export function Card({
  children,
  className = '',
  header,
  footer,
}: CardProps) {
  return (
    <div
      className={`bg-[var(--bg-card)] border border-[var(--border-default)] rounded-[var(--radius-lg)] overflow-hidden ${className}`}
    >
      {header && (
        <div className="px-6 py-4 border-b border-[var(--border-default)]">
          {header}
        </div>
      )}
      <div className="px-6 py-4">{children}</div>
      {footer && (
        <div className="px-6 py-4 border-t border-[var(--border-default)] bg-[var(--bg-surface)]">
          {footer}
        </div>
      )}
    </div>
  );
}
