# Roadmap

Implementation is split into seven small phases. Each phase must satisfy objective, deliverables, and test-backed exit criteria before advancing.

## Phase 1: Problem Framing and Baselines
Objective:
- Convert stakeholder questions into measurable retrieval and usability goals.

Deliverables:
- Query taxonomy (date/person/object/place/theme).
- Baseline success metrics for retrieval and flow reliability.

Test and Exit Criteria:
- Metrics definitions reviewed and versioned.
- Initial smoke tests run for current UI startup and basic navigation.

## Phase 2: Canonical Metadata Model
Objective:
- Establish a canonical schema for photos and searchable attributes.

Deliverables:
- Schema for photo identity, timestamps, people tags, object/scene annotations, and source paths.
- Data quality validation rules for ingestible records.

Test and Exit Criteria:
- Unit tests for schema validation and parsing edge cases.
- Integration tests confirming valid/invalid dataset handling.

## Phase 3: Ingestion and Indexing MVP
Objective:
- Implement repeatable registration/indexing pipeline.

Deliverables:
- Local drop-folder ingestion path for photographer-managed registration before the broader API-first backend is complete.
- Python CLI workflow for `run`, `review`, `publish`, and `retry` over raw source photos.
- OpenAI Batch-powered semantic description enrichment with structured Portuguese outputs and staged review before publish.
- FastAPI ingestion endpoints/jobs for metadata intake.
- Initial indexing pipeline for metadata and semantic fields in PostgreSQL.
- Clean Architecture + DDD baseline structure for backend modules.

Test and Exit Criteria:
- Backend and local-ingestion tests cover source discovery, unchanged-photo skipping, staged review/publish behavior, and failure handling for malformed or failed enrichment outputs.
- Backend unit tests for ingestion and indexing logic.
- API integration tests for success/failure ingestion scenarios.
- E2E path covering photo registration to indexed availability.

## Phase 4: Private Sharing and Export MVP
Objective:
- Enable private client delivery of selected collections through secure, unique links.

Deliverables:
- Photographer flow to generate a unique share link for a specific collection.
- Single-use link consumption model that starts a recipient session valid for a configured few hours.
- Recipient viewing flow for shared collection.
- Secure download endpoints for both single-photo downloads and full-collection ZIP downloads during active session.

Test and Exit Criteria:
- Unit tests for token/session lifecycle (`unused`, `consumed`, `expired`, `revoked`) and session TTL enforcement.
- API integration tests proving first access consumes link and subsequent reuse is denied.
- API integration tests proving single-photo and ZIP downloads are allowed only during active session.
- E2E tests for generate link -> open once -> review photos -> download individual photo + ZIP -> deny after expiry.

## Phase 5: Search and Filter MVP
Objective:
- Ship first reliable search interface over indexed photos.

Deliverables:
- Query API supporting metadata filters (date/person/object/place) and pgvector-backed retrieval.
- Frontend search UI integration for query, filter, and result views.

Test and Exit Criteria:
- Frontend component tests for search and filter behavior.
- Backend integration tests for query/filter correctness.
- E2E tests for register -> search/filter -> view results.

## Phase 6: Semantic Ranking Upgrade
Objective:
- Improve relevance for natural-language and concept-based queries.

Deliverables:
- Embedding-based retrieval and ranking blend with metadata constraints using PostgreSQL pgvector.
- Hybrid embedding provider support: local model by default, optional API-key provider.
- Relevance tuning loop using representative query sets.

Test and Exit Criteria:
- Unit/integration tests for ranking pipeline behavior.
- Retrieval metric checks proving improvement vs Phase 5 baseline.
- Regression E2E suite remains fully green.

## Phase 7: Visual Experience and Hardening
Objective:
- Deliver nostalgic/cool exploration UX with strong reliability.

Deliverables:
- Refined visualization patterns for browsing and memory recall.
- Performance and reliability hardening for core user paths.

Test and Exit Criteria:
- Frontend tests for key visual and interaction states.
- Full E2E smoke + regression coverage for critical journeys.
- Release gate: all required frontend, backend, and E2E suites pass in CI.

## Cross-Phase Quality Gates
- No feature is complete without corresponding tests.
- No subsystem is complete without grouped suite coverage.
- PRs that change behavior must update or add tests.
- Failing E2E on critical journeys blocks merge.
