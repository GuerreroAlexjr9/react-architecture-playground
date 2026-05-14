import React from 'react';
import { cn } from '../../../utils/cn';
import { badgeStyles, type BadgeVariantProps } from './Badge.styles';

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    BadgeVariantProps {
  children: React.ReactNode;
}

/**
 * Badge component
 * Small label or indicator for status, role or category.
 */
export function Badge({ children, variant, className, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeStyles({ variant }), className)} {...props}>
      {children}
    </span>
  );
}
