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