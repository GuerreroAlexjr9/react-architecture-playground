import { cva, type VariantProps } from 'class-variance-authority';

export const inputStyles = cva(
  'w-full px-3 py-2.5 bg-surface text-fg border rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      state: {
        default: 'border-line focus:ring-primary',
        invalid: 'border-danger focus:ring-danger',
      },
    },
    defaultVariants: {
      state: 'default',
    },
  },
);

export type InputVariantProps = VariantProps<typeof inputStyles>;
