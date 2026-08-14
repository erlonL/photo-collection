# semantic lens

<p align="center">
  <img src="docs/semantic-lens-logo.svg" alt="semantic lens polaroid logo" width="560" />
</p>

semantic lens is a research-oriented application to help photographers register, visualize, and search their photo archives semantically.

## Interactive showcase

Explore the public demo at **https://erlonl.github.io/photo-collection/**.

The showcase is self-contained and runs entirely in the browser. It includes:

- bilingual, memory-led semantic search over the repository's real sample photographs, with browser-language detection and a saved 🇧🇷/🇺🇸 preference
- a fast Select mode: click or tap to curate, double-click to inspect, with explicit accessible controls
- theme, palette, and date filters
- tactile 3D photo details with contextual notes
- a local memory-set and clearly labeled private-sharing simulation
- an optional anchored feature tour, plus “/” to focus search and “R” to surface a prompt

Instead of relying only on filenames and folders, the project focuses on finding photos by meaning and memory signals such as people, places, objects, dates, and themes.

## 🎯 Why This Project Exists

Photographers often remember context, not file names:

- "Show me sunset beach photos from January."
- "Find photos where Ana appears."
- "Find landscape shots with mountains."

semantic lens aims to make these retrieval tasks reliable while keeping a nostalgic and visually engaging browsing experience.

## 🧱 Current App Baseline

- Frontend: Vue 3 + Vite + TypeScript
- Routing: `vue-router`
- Styling: TailwindCSS (configured)
- Visual experiments: Three.js components
- Dataset format in repo: JSONL photo records

## 📁 Repository Structure

- `src/`: Vue application (views, components, composables, types)
- `public/photos/`: Sample images and thumbnails
- `data/`: Photo metadata datasets (`.jsonl`)
- `screening/` and `register-photos.ipynb`: research and ingestion experiments
- `specs/`: project constitution and implementation direction

## 🧭 Constitution and Direction

Core project direction lives in:

- `specs/mission.md`
- `specs/tech-stack.md`
- `specs/roadmap.md`

These documents define:

- Semantic retrieval as the primary mission
- Backend-heavy-early architecture with Vue 3 frontend and FastAPI backend
- Seven micro-phases of implementation
- Required test coverage for features, subsystems, and end-to-end flows

## 🚧 Current Status

Implemented now:

- Vue 3 + Vite frontend scaffold is running.
- Basic routing, views, and reusable UI components exist in `src/`.
- Sample photo assets and JSONL datasets are available for experimentation.
- Registration research exists in `register-photos.ipynb`, including EXIF/color extraction, but semantic description entry is still manual.
- Constitution docs are defined in `specs/` (`mission`, `tech-stack`, `roadmap`).

Planned next:

- Local Python CLI ingestion flow for a raw drop folder, with review/publish steps before dataset regeneration.
- OpenAI Batch-based semantic description generation for dropped photos using structured Portuguese outputs.
- Regeneration of published JSONL metadata plus served photo/thumb assets from approved staged records.
- FastAPI backend services designed with Clean Architecture and DDD.
- PostgreSQL-based ingestion/indexing and metadata persistence.
- Semantic retrieval pipeline with PostgreSQL pgvector + hybrid ranking.
- Hybrid embedding strategy: local open-source model by default, optional API-key provider.
- Feature-complete search and filtering workflows.
- Secure private collection sharing with single-use links and time-bounded sessions.
- Full automated test strategy (frontend, backend, and E2E gates in CI).

## 🔐 Private Collection Sharing

The project is intended for local usage and/or low-cost cloud deployment with minimal setup, not broad public open deployment.

Photographers must be able to share/export selected collections to clients or interested viewers through a secure unique link:

- Each link is unique to one shared collection.
- First valid access consumes the link (single-use link behavior).
- After first access, the recipient keeps a secure session for a few hours to continue reviewing photos.
- While session is active, recipients can download:
  - individual photos
  - the full collection as a ZIP package
- After session expiration, viewing and download access must be denied.

## 🚀 Getting Started

### ✅ Prerequisites

- Node.js (check `.nvmrc`)
- pnpm (recommended package manager in this repo)

### 📦 Install

```bash
pnpm install
```

### 🧪 Run Development Server

```bash
pnpm dev
```

### 🏗️ Build

```bash
pnpm build
```

### 👀 Preview Production Build

```bash
pnpm preview
```

## 🗂️ Data Notes

- Primary dataset example: `data/semantic-lens.jsonl`
- Backup dataset: `data/semantic-lens-backup.jsonl`
- Additional shape example: `photo-db-example.json`
- Current frontend contract remains the published JSONL dataset, even as richer staged ingestion metadata is planned.
- Planned ingestion flow publishes derived assets into `public/photos/` and `public/photos/thumbs/` from a separate raw inbox.

## 🗣️ Stakeholder Inputs (Captured)

- What is the main problem when people that take photos try to search them?
- Do users want semantic search for their photos?
- How can users find photos from specific days, with specific people, landscapes, or objects?
- How can registration and visualization feel nostalgic and cool?

## 🌐 Inspirations

- http://www.akashrai.me.s3-website.ca-central-1.amazonaws.com/Cars.html
- https://saumil-sh.github.io/el_photo/_pages/cn_fishnet.html
- https://photography-portfolio-website-vert.vercel.app/
- https://photography-portfolio-joaofranco03.netlify.app/
- https://p.ecarry.me/travel/Macau
- https://photography.rampatra.com/
- https://www.sonialai.com/
- https://www.bryanbaltz.com/art
- https://www.heyantonio.com/
- https://www.brambelloni.com/

## 🖼️ Logo Customization

To replace the logo, keep this filename/path in your repo and swap only the file content:

- `docs/semantic-lens-logo.svg`

README uses:

- `<img src="docs/semantic-lens-logo.svg" ... />`

## License

Copyright 2026 erlonL. This project is available under the
[PolyForm Noncommercial License 1.0.0](LICENSE).

You may copy, fork, modify, and contribute to the project for non-commercial
purposes. Commercial use is not permitted without separate written permission
from the author. Copies and forks must retain the attribution in [NOTICE](NOTICE),
which identifies erlonL as the project's original creator and conceiver.

By submitting a contribution, you agree to license that contribution under the
same terms.
