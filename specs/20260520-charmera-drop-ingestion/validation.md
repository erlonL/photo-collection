# Validation

## Merge-Readiness Criteria
- `requirements.md`, `plan.md`, and `validation.md` are present in `specs/20260520-charmera-drop-ingestion/`.
- Scope, defaults, and interface decisions are explicit enough that implementation does not require new product decisions.
- The spec preserves compatibility with the current JSONL-driven frontend contract.
- Review-before-publish behavior is mandatory and testable.
- Failure handling is explicit for batch/API and local data-quality errors.

## Success Checks
1. Requirement Traceability
- Every in-scope requirement maps to at least one task group in `plan.md`.
- Every major task group maps to at least one validation expectation in this file.

2. Workflow Correctness
- Validation covers new-photo discovery, unchanged-photo skipping, staged review, approved publish, rejected-item retry, and partial batch outcomes.
- Validation covers regeneration of `data/semantic-lens.jsonl` and synced published asset outputs.

3. Semantic Enrichment Contract
- The spec defines structured Portuguese output requirements instead of free-text-only captions.
- Validation requires deterministic mapping between local photo identity and Batch result identity.
- Validation requires explicit behavior for malformed model JSON, empty semantic fields, and failed batch items.

4. Frontend Compatibility
- Validation requires that published records still contain the fields the current Vue app reads today.
- Validation requires a smoke check proving the current UI can load regenerated JSONL without schema-breaking changes.

5. Implementation Safety
- Validation requires explicit handling for missing EXIF timestamps, duplicate filenames, source-file updates, and asset regeneration conflicts.
- Validation requires staged metadata to remain richer than the published dataset without leaking incompatible fields into the current UI contract.

## Completion Definition
This spec package is complete when:
- All merge-readiness criteria are satisfied.
- Phase 3 in `specs/roadmap.md` explicitly references this local drop-folder ingestion path.
- `README.md` and `specs/tech-stack.md` both reflect the agreed local CLI + OpenAI Batch ingestion direction.
