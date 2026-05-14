import type { ReactElement } from 'react';
import { render, type RenderOptions, type RenderResult } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

interface RenderWithRouterOptions extends Omit<RenderOptions, 'wrapper'> {
  /** Initial entries for the in-memory router. Defaults to `['/']`. */
  route?: string | string[];
}

/**
 * Renders a UI tree wrapped in a `MemoryRouter` for isolated routing tests.
 * Prefer this helper over hand-rolled `<MemoryRouter>` boilerplate so suites
 * stay consistent and route configuration lives in one place.
 */
export function renderWithRouter(
  ui: ReactElement,
  { route = '/', ...options }: RenderWithRouterOptions = {},
): RenderResult {
  const initialEntries = Array.isArray(route) ? route : [route];
  return render(ui, {
    wrapper: ({ children }) => (
      <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
    ),
    ...options,
  });
}
