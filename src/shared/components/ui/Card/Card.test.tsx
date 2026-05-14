import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card } from '.';

describe('Card', () => {
  it('renders children content', () => {
    render(<Card>card body</Card>);

    expect(screen.getByText('card body')).toBeInTheDocument();
  });

  it('renders the header slot when provided', () => {
    render(<Card header={<h3>card title</h3>}>body</Card>);

    expect(screen.getByRole('heading', { name: 'card title' })).toBeInTheDocument();
  });

  it('renders the footer slot when provided', () => {
    render(<Card footer={<span>card footer</span>}>body</Card>);

    expect(screen.getByText('card footer')).toBeInTheDocument();
  });

  it('omits header and footer slots when not provided', () => {
    const { container } = render(<Card>body only</Card>);

    // Card should render exactly one inner block (the body).
    expect(container.querySelectorAll(':scope > div > div').length).toBe(1);
  });

  it('forwards an additional className', () => {
    const { container } = render(<Card className="custom-card">x</Card>);

    expect(container.firstChild).toHaveClass('custom-card');
  });
});
