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
    providers/
    store/
  features/
    auth/
    dashboard/
  shared/
    components/
    hooks/
    layouts/
    services/
    types/
    utils/
  test/