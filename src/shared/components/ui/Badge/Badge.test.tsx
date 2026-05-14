import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from '.';

describe('Badge', () => {
  it('renders the children as label', () => {
    render(<Badge>Admin</Badge>);

    expect(screen.getByText('Admin')).toBeInTheDocument();
  });

  it.each([
    ['default'],
    ['success'],
    ['warning'],
    ['danger'],
    ['info'],
  ] as const)('applies the %s variant without crashing', (variant) => {
    render(<Badge variant={variant}>{variant}</Badge>);

    expect(screen.getByText(variant)).toBeInTheDocument();
  });

  it('forwards an additional className', () => {
    render(<Badge className="custom-badge">label</Badge>);

    expect(screen.getByText('label')).toHaveClass('custom-badge');
  });
});
