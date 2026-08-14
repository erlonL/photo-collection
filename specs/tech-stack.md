# Tech Stack

## Direction
Adopt a backend-heavy-early architecture while preserving the existing Vue 3 + Vite + TypeScript frontend as the primary user interface.
Backend implementation is Python-first using FastAPI with Clean Architecture and Domain-Driven Design (DDD).
A local Python CLI ingestion interface is the planned first registration surface before the broader API-first backend is complete.

## Frontend Baseline
- Framework: Vue 3
- Build tooling: Vite
- Language: TypeScript
- Routing/UI structure: current component + router architecture in `src/`

## Backend and Retrieval Platform
- Local ingestion interface: Python CLI workflow for source discovery, staged semantic enrichment, review, and publish of photographer-managed photo drops.
- API layer: FastAPI service exposing ingestion, indexing, search, sharing, and download endpoints.
- Architecture requirement: Clean Architecture + DDD with explicit domain, application, infrastructure, and interface layers.
- Metadata store: Structured records for photo identity, capture context, and derived annotations.
- Database platform: PostgreSQL as canonical store for metadata, access/session state, and retrieval data.
- Semantic search layer: PostgreSQL `pgvector` vector similarity retrieval combined with metadata filters.
- Vector index profile: `pgvector` HNSW as default ANN indexing strategy.
- Retrieval composition: Hybrid ranking strategy (metadata constraints + semantic relevance).
- Private sharing layer: Unique share-token issuance per collection, single-use token consumption, and time-bounded recipient sessions.
- Secure delivery layer: Authorized endpoints for individual photo download and full-collection ZIP download within active share session.

## Embedding Strategy
- Default mode: local open-source embedding model execution for zero recurring API cost.
- Optional mode: API-key provider support for users that prefer managed embeddings or cannot run local models.
- Runtime selection: provider mode must be configurable (`local` or `api`) without changing application business logic.

## Managed Semantic Annotation
- Initial managed annotation path: OpenAI Batch for multimodal description generation over resized photo derivatives.
- Output language default: Portuguese user-facing semantic fields.
- Publish contract: richer staged metadata may exist internally, but published artifacts must remain compatible with the current JSONL-driven frontend until backend APIs replace that contract.

## Deployment Profile
- Primary target: run locally for photographer-managed usage.
- Secondary target: low-cost cloud deployment with minimal setup.
- Exposure model: private sharing for selected recipients via unique secure links, not open public multi-tenant distribution.

## Testing Standard (Required)
Use a unified stack by layer:
- Frontend unit/component tests: Vitest (+ Vue Test Utils).
- Backend unit/integration/API tests: Pytest (+ FastAPI testing tools).
- End-to-end application tests: Playwright.

Coverage policy:
- Each feature must ship with test coverage.
- Each grouped application area must have dedicated suites:
  - Frontend: UI components, search interactions, and result rendering.
  - Backend: ingestion, indexing, and query APIs.
- Critical full-flow journeys (search/filter -> result viewing) must have E2E coverage.
- Shared delivery journeys (link issue -> first access -> session-bound viewing -> individual/ZIP download) must have E2E coverage.

## Delivery Guardrails
- CI must run and pass required test suites before merge.
- Regressions in retrieval quality or core flows block release.
- Near-term focus is correctness and retrieval usefulness over early infrastructure complexity.
