# Requirements

## Scope
In scope:
- Define a local drop-folder ingestion workflow for Kodak Charmera and similar photo sources.
- Define a Python CLI-first registration flow with explicit `run`, `review`, `publish`, and `retry` responsibilities.
- Define source discovery rules for a separate raw inbox outside the public asset tree.
- Define derivative generation for published photos and thumbnails.
- Define OpenAI Batch-based semantic description generation using structured multimodal responses.
- Define staged review before publish and published artifact regeneration for the current frontend.
- Define compatibility requirements for `data/semantic-lens.jsonl` and `public/photos/` plus `public/photos/thumbs/`.

Out of scope:
- Implementing runtime code for the CLI, watcher, backend, or frontend.
- Folder-watcher or daemon behavior.
- FastAPI ingestion endpoints as the first interface.
- PostgreSQL persistence or vector indexing implementation.
- Embedding generation, ranking tuning, or retrieval API design.
- Private sharing/export runtime behavior.

## Decisions
- Delivery surface: local Python CLI first.
- Source layout: raw originals live in a separate inbox and are not served directly from `public/`.
- Processing policy: unchanged photos are skipped by default using a persisted fingerprint or equivalent source-change signal.
- Publishing policy: model output is staged for review before any published dataset/assets are updated.
- Derivative policy: smaller JPEG derivatives are used for API-facing enrichment requests; originals remain local source assets.
- Language policy: generated user-facing semantic fields are in Portuguese.
- Metadata policy: staged records may be richer than the current frontend contract, but published records must remain compatible with the existing JSONL consumer.

## Implementation Context Alignment
Mission alignment:
- Supports low-friction registration by turning the current notebook-style process into a repeatable local ingestion workflow.
- Supports semantic retrieval-first by standardizing description and tag generation for every new photo.
- Supports reliability-by-evidence by requiring explicit review/publish gates and test-backed validation criteria.

Current repo alignment:
- The current frontend reads `data/semantic-lens.jsonl` directly and expects `description`, `filters.tags`, and asset URLs to be present.
- The existing `register-photos.ipynb` already demonstrates EXIF/color extraction, but description entry is still manual.
- The published dataset must continue to work with the current Vue/Vite UI while backend-heavy architecture evolves.

## Canonical Interfaces To Capture
- CLI commands:
  - `ingest run`: discover source photos, generate derivatives, prepare batch work, submit or resume jobs, and refresh staged outputs
  - `ingest review`: inspect staged results and approve/reject items
  - `ingest publish`: regenerate published dataset and assets from approved staged records
  - `ingest retry`: resubmit failed or rejected items
- Staged record fields:
  - `source_path`, `fingerprint`, `description_pt`, `people`, `objects`, `places`, `themes`, `review_status`, `batch_id`, `model`, `prompt_version`, `processed_at`
- Published record fields:
  - `id`, `fileName`, `imgUrl`, `thumbUrl`, `dateTaken`, `description`, `filters.tags`, `filters.colors`

## Assumptions
- OpenAI Batch is the initial managed semantic-enrichment path for the local drop-in workflow.
- Published records continue to be the current JSONL dataset until a backend API replaces that contract.
- Review may be implemented as batch-level approval plus per-item rejection/retry; the exact UI can remain implementation-defined as long as the gate exists.
