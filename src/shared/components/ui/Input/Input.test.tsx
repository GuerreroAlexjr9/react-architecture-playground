import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Input } from '.';

describe('Input', () => {
  it('renders label and associates it with the input', () => {
    render(<Input label="Email" />);
    const input = screen.getByLabelText('Email');
    expect(input).toBeInTheDocument();
  });

  it('renders helper text when provided and no error', () => {
    render(<Input label="Email" helperText="We never share this" />);
    expect(screen.getByText('We never share this')).toBeInTheDocument();
  });

  it('renders error message and marks input as invalid when error is provided', () => {
    render(<Input label="Email" error="Required" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Required')).toBeInTheDocument();
  });

  it('hides helper text when an error is shown', () => {
    render(
      <Input label="Email" helperText="hint" error="Required" />
    );
    expect(screen.queryByText('hint')).not.toBeInTheDocument();
  });

  it('marks input as invalid via the invalid prop without rendering a message', () => {
    render(<Input label="Email" invalid />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    // No field-level error message rendered
    expect(screen.queryByRole('paragraph')).not.toBeInTheDocument();
  });

  it('is not invalid by default', () => {
    render(<Input label="Email" />);
    const input = screen.getByLabelText('Email');
    expect(input).not.toHaveAttribute('aria-invalid');
  });
});
