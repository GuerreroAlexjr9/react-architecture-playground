import type { SVGProps } from 'react';

/**
 * Axiom monogram mark.
 *
 * The icon is rendered with `currentColor` and respects the parent font size,
 * which lets it inherit theming from CSS variables or Tailwind utilities
 * without bespoke styling props.
 *
 * @example
 * <Logo className="h-8 w-8 text-[var(--primary)]" aria-label="Axiom" />
 */
export function Logo({
  title = 'Axiom',
  ...props
}: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={title}
      {...props}
    >
      <title>{title}</title>
      <path d="M3 21 L12 3 L21 21" />
      <path d="M7.5 14.5 L16.5 14.5" />
    </svg>
  );
}
