# Axiom

> **Frontend architecture, from first principles.**

[![ci](https://github.com/GuerreroAlexjr9/react-architecture-playground/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/GuerreroAlexjr9/react-architecture-playground/actions/workflows/ci.yml)
[![deploy](https://img.shields.io/badge/deploy-vercel-black?logo=vercel)](https://vercel.com)

Axiom is a senior-level React + TypeScript reference codebase. It is built as a portfolio-grade asset that demonstrates how to design, structure, document, and test a scalable frontend product — not as a toy demo, but as a system you could realistically grow into a production application.

---

## Why Axiom

Most React starters optimise for getting something on screen. Axiom optimises for the decisions that survive the first thousand commits:

- A **feature-based** layout with a thin, intentional `shared/` layer.
- **Typed contracts** between UI, state, and services.
- **Mock services** behind realistic interfaces, ready to be swapped for a real backend.
- **Testing as architecture**, not as a final polish step.
- **Accessible-first** UI primitives with explicit states (default, hover, focus, disabled, loading, error).
- **Documented decisions** — every non-obvious choice lives in `docs/`.

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **React Router v7** for routing and route guards
- **Zustand** for minimal, intentional global state
- **Tailwind CSS v4** with semantic CSS variable tokens
- **Vitest** + **React Testing Library** + **user-event** for behaviour-driven tests

## Project Structure

```
src/
  app/         # Application bootstrap: router, providers, global stores
  features/    # Domain features (auth, dashboard, …) with their own pages, hooks, services, types
  shared/      # Reusable, domain-agnostic UI primitives, layouts, navigation, brand
  test/        # Test setup and shared utilities
docs/          # Spec, architecture, decisions, testing strategy, UI foundation
```

## Getting Started

```bash
npm install
npm run dev          # http://localhost:5173
npm run test         # watch mode
npm run test:run     # CI-style single run
npm run build        # type-check + production bundle
```

### Mock credentials

| Role  | Email             | Password    |
| ----- | ----------------- | ----------- |
| admin | `admin@demo.com`  | `admin123`  |
| user  | `user@demo.com`   | `user123`   |

## Documentation

- [`docs/spec.md`](docs/spec.md) — product spec and MVP scope
- [`docs/architecture.md`](docs/architecture.md) — guiding principles and high-level structure
- [`docs/decisions.md`](docs/decisions.md) — technical decision records
- [`docs/first-slice.md`](docs/first-slice.md) — first end-to-end product slice and acceptance criteria
- [`docs/testing-strategy.md`](docs/testing-strategy.md) — testing philosophy and priorities
- [`docs/ui-foundation.md`](docs/ui-foundation.md) — visual direction, theming, and design tokens
- [`docs/roadmap.md`](docs/roadmap.md) — what ships next

## Status

Phase 0 — hardening baseline: auth flow, protected routes, app shell, UI primitives, and ~80 baseline tests.
The roadmap (design tokens, data layer with TanStack Query + MSW, routes for Architecture / Testing / Settings, CI, deploy) lives in [`docs/roadmap.md`](docs/roadmap.md).

## Deployment

This project is configured for [Vercel](https://vercel.com) via [`vercel.json`](vercel.json):

- Framework preset: `vite`
- Build command: `npm run build`
- Output directory: `dist`
- SPA rewrite: every path falls through to `index.html` so client-side routing works.
- Long-cache headers on `/assets/*` (immutable bundles) and short cache on top-level SVGs.

To deploy:

```bash
npx vercel link        # one-time, link the local repo to a Vercel project
npx vercel             # preview deploy
npx vercel --prod      # production deploy
```

Vercel automatically builds preview environments for every pull request when the GitHub integration is enabled.

## License

[MIT](LICENSE)
