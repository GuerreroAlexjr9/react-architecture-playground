import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Compose Tailwind classnames with conflict resolution.
 *
 * - `clsx` flattens conditional/nested class inputs.
 * - `twMerge` deduplicates conflicting Tailwind utilities so callers can
 *   safely override base styles via the `className` prop.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
