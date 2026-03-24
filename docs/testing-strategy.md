# Testing Strategy

## Philosophy

Testing is a first-class architectural concern in this project.

The goal is not artificial coverage. The goal is confidence, maintainability, and communication of engineering quality.

## Testing Levels

### Unit Tests
Focus on:
- utility functions
- service functions
- isolated logic

### Component Tests
Focus on:
- rendering
- user interaction
- conditional UI states
- accessibility-relevant behavior

### Flow Tests
Focus on:
- login flow
- route protection
- auth state transitions

## Initial Priority

1. auth service behavior
2. auth store updates
3. protected route redirects
4. login form interaction
5. dashboard access after authentication

## Tools

- Vitest
- React Testing Library
- user-event
- jsdom

## Principles

- test behavior, not implementation details
- prefer user-facing assertions
- avoid brittle tests
- keep test setup reusable and readable

## Initial Coverage Intent

At MVP stage, the goal is meaningful test examples, not vanity metrics.

Coverage expansion should follow the growth of real features.