# semantic lens

<p align="center">
  <img src="docs/semantic-lens-logo.svg" alt="semantic lens polaroid logo" width="560" />
</p>

semantic lens is a research-oriented application to help photographers register, visualize, and search their photo archives semantically.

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
- Backend-heavy-early architecture while preserving the Vue frontend
- Six micro-phases of implementation
- Required test coverage for features, subsystems, and end-to-end flows

## 🚧 Current Status

Implemented now:

- Vue 3 + Vite frontend scaffold is running.
- Basic routing, views, and reusable UI components exist in `src/`.
- Sample photo assets and JSONL datasets are available for experimentation.
- Constitution docs are defined in `specs/` (`mission`, `tech-stack`, `roadmap`).

Planned next:

- Backend ingestion and indexing services.
- Semantic retrieval pipeline (embeddings + hybrid ranking).
- Feature-complete search and filtering workflows.
- Full automated test strategy (frontend, backend, and E2E gates in CI).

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
