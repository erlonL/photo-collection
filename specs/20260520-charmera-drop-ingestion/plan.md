# Plan

1. Source Asset Discovery and Idempotence
- Define the raw inbox layout and the published asset output layout.
- Define how source photos are identified, fingerprinted, and skipped when unchanged.
- Define duplicate-handling expectations for conflicting filenames or repeated imports.

2. Metadata Extraction and Derivative Preparation
- Define EXIF extraction expectations for capture timestamp and source identity fields.
- Define reuse/migration expectations for color extraction from the existing notebook flow.
- Define thumbnail and publish-derivative generation requirements for `public/photos/` and `public/photos/thumbs/`.

3. OpenAI Batch Semantic Enrichment
- Define the structured request contract for Portuguese semantic description generation.
- Define local batch input generation, upload, submission, polling, and output retrieval responsibilities.
- Define local manifest/state tracking so batch results can be matched back to source photos deterministically.

4. Review Staging and Publish Mapping
- Define the staged record model, including richer semantic fields than the current frontend consumes.
- Define approval, rejection, and retry states for staged items.
- Define how approved staged fields map into the published JSONL contract used by the current frontend.

5. Published Artifact Regeneration
- Define regeneration rules for the published dataset and derived image assets so they remain in sync.
- Define partial-publish behavior when only a subset of a staged batch is approved.
- Define backward-compatibility expectations for the current Vue search/view flow.

6. Validation and Fixture Coverage
- Define unit/integration validation expectations for scanning, parsing, staging, and publish mapping.
- Define fixture coverage using representative Charmera images with EXIF data.
- Define smoke validation that the current frontend can still load regenerated JSONL output without schema-breaking changes.
