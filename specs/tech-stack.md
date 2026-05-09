# Tech Stack

## Direction
Adopt a backend-heavy-early architecture while preserving the existing Vue 3 + Vite + TypeScript frontend as the primary user interface.

## Frontend Baseline
- Framework: Vue 3
- Build tooling: Vite
- Language: TypeScript
- Routing/UI structure: current component + router architecture in `src/`

## Backend and Retrieval Platform
- API layer: TypeScript service exposing ingestion, indexing, and search endpoints.
- Metadata store: Structured records for photo identity, capture context, and derived annotations.
- Semantic search layer: Embedding generation + vector similarity retrieval, combined with metadata filters.
- Retrieval composition: Hybrid ranking strategy (metadata constraints + semantic relevance).

## Testing Standard (Required)
Use a unified TypeScript testing stack:
- Frontend unit/component tests: Vitest (+ Vue Test Utils).
- Backend unit/integration/API tests: Vitest.
- End-to-end application tests: Playwright.

Coverage policy:
- Each feature must ship with test coverage.
- Each grouped application area must have dedicated suites:
  - Frontend: UI components, search interactions, and result rendering.
  - Backend: ingestion, indexing, and query APIs.
- Critical full-flow journeys (search/filter -> result viewing) must have E2E coverage.

## Delivery Guardrails
- CI must run and pass required test suites before merge.
- Regressions in retrieval quality or core flows block release.
- Near-term focus is correctness and retrieval usefulness over early infrastructure complexity.
