# Technical Decisions

## Decision 001 — Feature-Based Folder Structure

### Context
The project must communicate architecture maturity and scalability.

### Decision
Use feature-based organization for domain-owned logic, with `shared/` reserved for true reuse.

### Rationale
This structure scales better than organizing by file type and improves ownership clarity.

---

## Decision 002 — Mock Services with Realistic Contracts

### Context
The MVP does not include a real backend.

### Decision
Use mock services behind interfaces that resemble real service contracts.

### Rationale
This preserves architectural discipline and makes backend integration easier later.

---

## Decision 003 — Minimal Global State

### Context
Many frontend projects overuse global stores.

### Decision
Only place auth and truly global concerns in central state.

### Rationale
This keeps the application easier to test, reason about, and scale.

---

## Decision 004 — Testing Early

### Context
This project must communicate quality culture.

### Decision
Introduce Vitest and Testing Library in the MVP phase, not later.

### Rationale
Testing is part of the architecture, not a final polish step.

---

## Decision 005 — Conventional Commits + Husky + lint-staged

### Context
The repo doubles as a portfolio piece, so the git history must read like a senior engineer wrote it.

### Decision
Enforce Conventional Commits via `@commitlint/config-conventional` on `commit-msg` and run ESLint + Prettier on staged files via `lint-staged` on `pre-commit`. Merge subjects (`Merge ...` and `merge: ...`) are explicitly ignored.

### Rationale
Predictable commit messages unlock automatic changelog generation and signal discipline; lint-staged keeps the hook fast by only touching changed files.

---

## Decision 006 — CI as a Gate, Not a Suggestion

### Context
A portfolio repo must demonstrate that "green main" is real, not aspirational.

### Decision
GitHub Actions runs `lint → tsc --noEmit → vitest run → vite build` on every PR and push to `develop`/`main` on Node 20. PR titles are validated separately with `amannn/action-semantic-pull-request`.

### Rationale
Catching breakage at the PR boundary is cheaper than reverting from `develop`. Splitting steps gives precise failure signal.

---

## Decision 007 — Vercel for Deploy, SPA Rewrite Explicit

### Context
React Router v7 owns client-side routing; the host must not 404 on deep links.

### Decision
Deploy via Vercel with `vercel.json` declaring framework `vite`, a catch-all rewrite `/(.*) → /index.html`, and `Cache-Control: public, max-age=31536000, immutable` for `/assets/*`.

### Rationale
Explicit config beats framework auto-detection when behavior matters. Immutable hashed assets give us confident long caching.

---

## Decision 008 — Design Tokens via Tailwind v4 `@theme`, Not Arbitrary Vars

### Context
Phase 0 used `bg-[var(--color-canvas)]` arbitrary classes everywhere. This bypasses Tailwind's variant engine and makes refactors painful.

### Decision
Move every token (color, radius, shadow) into a single `@theme` block in `src/styles.css`. Components consume them as first-class utilities (`bg-canvas`, `text-fg-muted`, `border-line`, `rounded-lg`).

### Rationale
Tokens become typed utilities with hover/focus/dark variants for free. The CSS bundle dropped to ~21 kB / ~5 kB gzipped after the migration.

---

## Decision 009 — `cva` + `cn()` for Variants, Colocated `*.styles.ts`

### Context
Primitive components were hand-concatenating className strings, making variants hard to read and test.

### Decision
Adopt `class-variance-authority` for variant definitions and a `cn()` helper (`clsx` + `tailwind-merge`) for composition. Each primitive lives in `ComponentName/{index.tsx, ComponentName.styles.ts}`.

### Rationale
Variants become declarative and type-safe via `VariantProps`. Colocating styles in a separate file also satisfies `react-refresh/only-export-components`.

---

## Decision 010 — Storybook as the Living Style Guide

### Context
Design system work needs a place to render primitives in isolation, demo all variants and run a11y checks.

### Decision
Storybook 10 with `@storybook/react-vite`, `addon-docs` and `addon-a11y`. Stories live next to components as `*.stories.tsx` and import the same `styles.css` so they render against the real tokens.

### Rationale
Co-located stories stay in sync with components. Reusing the app's CSS guarantees the Storybook canvas matches production.

---

## Decision 011 — TanStack Query for Server State

### Context
Components need fetching, caching, deduping and background revalidation. Doing this in `useEffect` or in Zustand reinvents a worse Query.

### Decision
Adopt `@tanstack/react-query` v5 as the single owner of server state. A `QueryProvider` at the app root configures defaults (`staleTime: 30s`, `retry: 1`, `refetchOnWindowFocus: false`). Devtools mount only in `import.meta.env.DEV`.

### Rationale
Zustand keeps client state minimal (auth, UI). Query handles cache, retries and inflight dedupe. Splitting the two prevents the classic "global store as a fetch cache" anti-pattern.

---

## Decision 012 — MSW as the Mock Backend (Browser + Node)

### Context
Mocking inside service modules couples tests to implementation and never produces a realistic network surface.

### Decision
Use Mock Service Worker (`msw` v2) with one shared `handlers.ts`:
- Browser: `setupWorker` started conditionally from `main.tsx` only when `import.meta.env.DEV`.
- Node/Vitest: `setupServer` wired in `src/test/setup.ts` with `listen / resetHandlers / close`.
- Data: `@mswjs/data` factories seeded by `@faker-js/faker` (fixed seed). Demo users with known credentials are inserted explicitly.

### Rationale
The UI talks to real `fetch` against real URLs. Swapping MSW for a real backend later is a one-line change in service modules, not a refactor. Tests exercise the same handlers the app uses in dev.

---

## Decision 013 — Persisted Auth Slice + Hydration-Aware Guards

### Context
A fresh page load wiped the in-memory auth state, bouncing returning users to `/login` even though they had just signed in. Earlier code had also stripped the `isLoading`/hydration branch from `ProtectedRoute`, leading to a one-frame flash of the login screen on deep links.

### Decision
- Wrap `useAuthStore` with `zustand/middleware`'s `persist`, partializing only `{ user, isAuthenticated }` into `localStorage` under the key `axiom.auth` with `version: 1`.
- Expose a `hasHydrated` boolean set via `onRehydrateStorage` so consumers can distinguish "no session" from "haven't checked yet".
- Reintroduce a loading branch in `ProtectedRoute` that renders an accessible spinner (`role="status"`, `aria-live="polite"`) until `hasHydrated` flips to true.

### Rationale
Persisting only identity fields keeps the storage payload tiny and avoids leaking transient UI state. The hydration flag turns a race condition into a deterministic state machine: `hydrating → authenticated | unauthenticated`. The spinner uses the same tokens as the rest of the app so it doesn't look like a stub.

---

## Decision 014 — Feature Hooks Wrap `useQuery`, Services Own `fetch`

### Context
Components reaching for `fetch` directly couples view code to transport details. Co-locating `useQuery` calls inside components forces every consumer to redeclare query keys and stale times.

### Decision
Each feature owns three layers:
- **Service** (`features/<x>/services/*.ts`): pure functions that call `fetch`, throw `ApiError` on non-2xx, and return typed records.
- **Hook** (`features/<x>/hooks/use*.ts`): wraps the service in `useQuery` (or `useMutation`) with a feature-namespaced query key factory.
- **Page/Component**: consumes the hook and renders loading / error / data branches.

Shared API contracts live in `src/shared/types/api.types.ts` along with `jsonOrThrow` and `ApiError`.

### Rationale
The split lets services be unit-tested without React, hooks be tested with `renderHook`, and pages be tested with realistic MSW responses. Query keys live next to the hook so cache invalidation stays local to the feature that owns the data.