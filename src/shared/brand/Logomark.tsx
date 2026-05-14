import type { HTMLAttributes } from 'react';
import { Logo } from './Logo';

interface LogomarkProps extends HTMLAttributes<HTMLDivElement> {
  /** Hide the wordmark and only render the icon. */
  iconOnly?: boolean;
  /** Optional descriptor under the wordmark (e.g. product line). */
  tagline?: string;
}

/**
 * Axiom logomark = icon + wordmark, used in the app shell, login screen,
 * and marketing surfaces. Use the `iconOnly` flag for compact contexts.
 */
export function Logomark({
  iconOnly = false,
  tagline,
  className = '',
  ...props
}: LogomarkProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`} {...props}>
      <Logo className="h-6 w-6 text-primary" aria-label="Axiom" />
      {!iconOnly && (
        <div className="leading-tight">
          <span className="text-base font-semibold tracking-tight text-fg">
            Axiom
          </span>
          {tagline && (
            <span className="block text-[11px] text-fg-subtle">
              {tagline}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
