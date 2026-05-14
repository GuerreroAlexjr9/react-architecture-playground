import React from 'react';
import { cn } from '../../../utils/cn';
import { buttonStyles, type ButtonVariantProps } from './Button.styles';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonVariantProps {
  isLoading?: boolean;
  children: React.ReactNode;
}

/**
 * Button component
 * Reusable button with variants, sizes, loading state and a11y-friendly
 * disabled handling.
 */
export function Button({
  variant,
  size,
  fullWidth,
  isLoading = false,
  children,
  disabled,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={cn(buttonStyles({ variant, size, fullWidth }), className)}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full"
          />
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  );
}
