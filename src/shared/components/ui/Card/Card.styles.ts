import { cva, type VariantProps } from 'class-variance-authority';

export const cardStyles = cva('overflow-hidden border bg-card border-line', {
  variants: {
    radius: {
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
    },
    elevated: {
      true: 'shadow-soft',
      false: '',
    },
  },
  defaultVariants: {
    radius: 'lg',
    elevated: false,
  },
});

export type CardVariantProps = VariantProps<typeof cardStyles>;
