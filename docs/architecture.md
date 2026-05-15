# Architecture

## Guiding Principles

- Feature-based organization over type-based sprawl
- Shared layer only for truly reusable code
- Business logic separated from presentation
- Typed contracts first
- Minimal global state
- Testability as a first-class concern
- Documentation for important decisions

## High-Level Structure

```bash
src/
  app/
    router/
    providers/        # QueryProvider (TanStack Query + Devtools)
    store/            # Zustand slices (authStore)
  features/
    auth/             # services, hooks, pages, types
    dashboard/        # services, hooks, pages
    users/            # services, hooks
  mocks/              # MSW: db.ts (@mswjs/data + faker), handlers.ts, browser.ts, node.ts
  shared/
    brand/
    components/
    hooks/
    layouts/
    services/
    types/
    utils/
  test/
```

## Data Layer

- **TanStack Query** owns all server-state caching, deduping and retries. The
  `QueryProvider` lives at the app root and configures sensible defaults
  (`staleTime: 30s`, `retry: 1`, no refetch on window focus). Devtools mount
  only when `import.meta.env.DEV`.
- **MSW** (Mock Service Worker) intercepts HTTP at the network boundary:
  - In the browser, `src/main.tsx` starts the worker in dev only, against
    `public/mockServiceWorker.js`.
  - In tests, `src/test/setup.ts` runs `setupServer` with `listen / resetHandlers / close` around each suite.
  - In production builds, no mock code is shipped.
- **Mock data** is generated with `@mswjs/data` factories seeded by
  `@faker-js/faker` (deterministic seed for reproducible runs). Demo users and
  metrics are inserted explicitly so flows depending on known credentials stay
  stable.
- **Contracts** for endpoints (`/api/auth/login`, `/api/auth/logout`,
  `/api/users`, `/api/metrics`) live next to the handlers and are typed against
  the same `auth.types.ts` the UI consumes, mimicking a real BFF.