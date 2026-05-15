# Roadmap

This document tracks the phased delivery of the project. Each phase ships as a series of small, reviewable PRs merged into `develop`.

## Phase 0 — Foundation & Hardening ✅

Goal: establish the baseline shell, branding, auth flow, tooling and CI/CD so every subsequent change lands on solid ground.

| PR  | Scope                                                                 | Status |
| --- | --------------------------------------------------------------------- | ------ |
| #1  | Repo bootstrap (Vite + React 19 + TS strict)                          | ✅     |
| #2  | Routing skeleton + `ProtectedRoute`                                    | ✅     |
| #3  | Auth slice (`authStore`, `authService`, login flow)                    | ✅     |
| #4  | App shell (Sidebar / Topbar / AppShell) + Dashboard slice              | ✅     |
| #5  | Shared UI primitives (Button, Input, Card, Badge)                      | ✅     |
| #6  | Test baseline (Vitest + RTL + jsdom + setup)                           | ✅     |
| #7  | Brand: Axiom name, Polaris Blue accent, semantic colors                | ✅     |
| #8  | Logomark in shell + brand barrel                                       | ✅     |
| #9  | Husky + commitlint (Conventional Commits) + lint-staged                | ✅     |
| #10 | GitHub Actions CI (lint → tsc → test → build) + PR title check         | ✅     |
| #11 | Vercel deploy config (SPA rewrite, immutable assets)                   | ✅     |

## Phase 1 — Design System ✅

Goal: turn the ad-hoc primitives into a proper design system with tokens, variants and a living style guide.

| PR  | Scope                                                                       | Status |
| --- | --------------------------------------------------------------------------- | ------ |
| #12 | Design tokens via Tailwind v4 `@theme` (color / radius / shadow scales)     | ✅     |
| #13 | `cn()` helper + `class-variance-authority` for primitives + `*.styles.ts`   | ✅     |
| #14 | Storybook 10 + CSF3 stories for primitives and brand                        | ✅     |

## Phase 2 — Data Layer (in progress)

Goal: introduce a real data fetching architecture with mocked HTTP endpoints, so features can be built against realistic contracts.

| PR  | Scope                                                                                | Status |
| --- | ------------------------------------------------------------------------------------ | ------ |
| #15 | TanStack Query provider + MSW (browser + node) handlers for `/auth /users /metrics`  | ✅     |
| #16 | `zustand/persist` on `authStore` + reintroduce `isLoading` in `ProtectedRoute`       | ⏳     |
| #17 | Feature data hooks (`useUsers`, `useMetrics`) consumed by Dashboard                  | ⏳     |

## Phase 3 — Features & RBAC

Goal: light up the `Architecture` and `Testing` modules with real flows behind role-gated routes.

## Phase 4 — Quality & Observability

Goal: error boundaries, Sentry-like adapter, performance budgets, a11y audits in CI.

## Phase 5 — Settings & Personalization

Goal: theme toggle, locale, persisted user preferences.

## Phase 6 — Polish & Showcase

Goal: case-study README, screenshots, deployed Storybook, recorded walkthrough.
