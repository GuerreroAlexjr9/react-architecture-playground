import React from 'react';
import { cn } from '../../../utils/cn';
import { cardStyles, type CardVariantProps } from './Card.styles';

export interface CardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>,
    CardVariantProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

/**
 * Card component
 * Container for grouped content with optional header and footer slots.
 */
export function Card({
  children,
  className,
  radius,
  elevated,
  header,
  footer,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(cardStyles({ radius, elevated }), className)}
      {...props}
    >
      {header && (
        <div className="px-6 py-4 border-b border-line">{header}</div>
      )}
      <div className="px-6 py-4">{children}</div>
      {footer && (
        <div className="px-6 py-4 border-t border-line bg-surface">
          {footer}
        </div>
      )}
    </div>
  );
}
