# First Slice - Auth, AppShell, Dashboard

## Objective
Build the first end-to-end product slice with a clear architecture and a coherent premium interface:

- Public access at `/login`
- Mock authentication flow with explicit states
- Protected access to `/dashboard`
- Reusable authenticated shell (`AppShell`)
- Non-placeholder dashboard with intentional modules

## Scope

### Included
- Auth contracts (`types`)
- Mock auth service (`services`)
- Auth global state (`store`)
- Route protection (`ProtectedRoute`)
- Shared shell and navigation (`AppShell`, `Sidebar`, `Topbar`)
- Shared UI primitives (`Button`, `Input`, `Card`, `Badge`)
- `LoginPage` and `DashboardPage` connected to the same visual system
- Baseline tests for service, store, route protection, and pages

### Excluded (for this slice)
- Real backend integration
- Full RBAC rules beyond role display and basic gating
- Complex business modules (users, reports, analytics)
- Advanced persistence and refresh token strategies

## Navigation Flow
1. User opens `/` and is redirected to `/login`.
2. User submits credentials on `LoginPage`.
3. Auth service validates against mock contract.
4. Store updates authenticated session.
5. Router allows access to `/dashboard`.
6. `DashboardPage` renders inside `AppShell`.
7. Logout clears state and redirects to `/login`.

## File Responsibilities

### Routing and App Layer
- `src/app/router/router.tsx`: canonical route map and redirects.
- `src/app/router/ProtectedRoute.tsx`: authorization boundary for protected pages.
- `src/app/store/authStore.ts`: minimal global auth state and actions.

### Auth Feature
- `src/features/auth/types/auth.types.ts`: auth domain contracts.
- `src/features/auth/services/authService.ts`: mock sign-in API behavior.
- `src/features/auth/pages/LoginPage.tsx`: login UI and form interaction.

### Dashboard Feature
- `src/features/dashboard/pages/DashboardPage.tsx`: authenticated operational home.

### Shared UI and Layout
- `src/shared/components/ui/*`: base primitives.
- `src/shared/components/navigation/*`: sidebar and topbar.
- `src/shared/components/page-header/*`: page-level context component.
- `src/shared/components/section-container/*`: semantic content grouping.
- `src/shared/layouts/app-shell/AppShell.tsx`: reusable authenticated shell.

## UI States Required

### LoginPage
- default
- focus visible
- loading submit
- invalid credentials error
- disabled submit while loading

### Shell and Navigation
- active sidebar item
- hover/focus interaction states
- role badge visible in topbar
- logout action always available

### Dashboard
- structured sections with clear hierarchy
- summary cards
- module cards
- technical overview panel

## Acceptance Criteria
1. `/` redirects to `/login`.
2. Unauthenticated access to `/dashboard` redirects to `/login`.
3. Valid mock credentials navigate to `/dashboard`.
4. Invalid credentials show clear error feedback.
5. `DashboardPage` uses shared `AppShell`, not feature-local layout.
6. Sidebar contains at least: Dashboard, Architecture, Testing, Settings.
7. Topbar shows current page title and user role badge.
8. Logout from shell clears auth state and redirects to `/login`.
9. Tests cover auth service, auth store, protected route, login, and dashboard base render.
10. Lint, build, and tests run successfully.

## Delivery Order
1. Auth contracts and service.
2. Auth store and route guard.
3. Shared UI primitives.
4. AppShell, Sidebar, Topbar, page containers.
5. LoginPage refactor.
6. DashboardPage refactor.
7. Router adjustments.
8. Test suite for this slice.
