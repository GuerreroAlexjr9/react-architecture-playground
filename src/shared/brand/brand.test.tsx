import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Logo } from './Logo';
import { Logomark } from './Logomark';

describe('Logo', () => {
  it('renders an accessible img with the default Axiom label', () => {
    render(<Logo />);

    expect(screen.getByRole('img', { name: 'Axiom' })).toBeInTheDocument();
  });

  it('honours a custom title', () => {
    render(<Logo title="Axiom logo" />);

    expect(screen.getByRole('img', { name: 'Axiom logo' })).toBeInTheDocument();
  });
});

describe('Logomark', () => {
  it('renders the wordmark by default', () => {
    render(<Logomark />);

    // Wordmark <span> is the visible text node, distinct from the SVG <title>.
    const wordmark = screen.getAllByText('Axiom').find((el) => el.tagName === 'SPAN');
    expect(wordmark).toBeInTheDocument();
  });

  it('hides the wordmark when iconOnly is true', () => {
    render(<Logomark iconOnly />);

    const wordmark = screen.queryAllByText('Axiom').find((el) => el.tagName === 'SPAN');
    expect(wordmark).toBeUndefined();
    // Icon must still be present.
    expect(screen.getByRole('img', { name: 'Axiom' })).toBeInTheDocument();
  });

  it('renders an optional tagline', () => {
    render(<Logomark tagline="Frontend architecture" />);

    expect(screen.getByText('Frontend architecture')).toBeInTheDocument();
  });
});
