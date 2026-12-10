# ananthu.dev — 3D Spatial Editorial Portfolio

Live: **https://ananthu-dev.vercel.app/**

An avant-garde **Three.js 3D** full-scroll developer portfolio built for **Ananthu A R** (AI/ML/NLP Developer & Computer Science Engineer), pairing scroll-reactive WebGL geometry and an interactive 3D GitHub Language Constellation with Neovim-inspired command/telemetry ergonomics (`:theme`, `:xray`, `:sync`) and **automatic GitHub project discovery**.

---

## Highlights

- **Scroll-Reactive Three.js 3D Spatial Stage** (`src/components/three/SpatialStage3D.jsx`) — Morphing sculptural torus-knot core, geodesic wireframe shell, precision CAD orbital rings, and neural synapse particle cloud reacting to scroll choreography, pointer parallax, active project archetype, and theme lighting.
- **Interactive 3D GitHub Language Constellation** (`src/components/three/LanguageConstellation3D.jsx`) — Draggable 3D orbital sphere weighted by live GitHub repository byte volume; click any language node to cross-filter projects.
- **Hybrid Automatic GitHub Project Sync** (`src/services/githubSync.js`, `scripts/sync-github.mjs`, `.github/workflows/sync-github.yml`):
  - Fetches live public repositories from `https://api.github.com/users/Ananthuar/repos` (cached 15 minutes in `localStorage` to stay well inside GitHub API rate limits).
  - Merges curated showcase metadata for flagship projects while **automatically surfacing any new public repository** pushed to `@Ananthuar`.
  - Daily GitHub Actions workflow refreshes `public/github-snapshot.json` as an instant static fallback.
  - Add the GitHub topic `portfolio-hide` to any repository you want omitted from the portfolio.
- **Non-Standard Editorial Typography & 8 Live Palettes** — `Syne` + `Instrument Serif` + `IBM Plex Mono` across 8 live themes (`Blackmoney`, `Sora`, `Circuit`, `Amber`, `Indigo`, `Crimson`, `Slate`, and `Paper` light mode) that dynamically re-tint both CSS variables and Three.js shaders/lighting.
- **3D X-Ray Wireframe Inspector (`:xray` / `x`)** — Toggles CAD wireframe meshes, bounding axes, and a live WebGL telemetry dock (`FPS`, `VERTS`, `CALLS`, `CAM XYZ`, `MORPH`).
- **Skippable Animated Code-Wall Boot Intro** — Features authentic code snippets from `Ezra`, `MAHANAIM CAM`, and `Crash Sense` (replay anytime with `:intro`).

---

## Keyboard Shortcuts & Commands

| Input | Action |
|---|---|
| `:` or `/` | Open the interactive Neovim-style Command & Theme Palette |
| `t` | Cycle through the 8 UI + Three.js palettes |
| `x` | Toggle 3D X-Ray Wireframe Inspector |
| `j` / `k` | Smooth scroll down / up |
| `:sync` | Force an immediate live fetch from GitHub |
| `:intro` | Replay the Animated Code-Wall Boot Intro |

---

## Featured & Auto-Synced Projects

- **Ezra** — JARVIS-inspired personal AI assistant with Groq/Ollama dual intelligence, SQLite memory, Whisper STT, Edge TTS, and offline Vosk wake-word detection.
- **MAHANAIM CAM (v1.0.0)** — Watermark-free Android-to-desktop wireless webcam with zero-copy CameraX → WebRTC GPU streaming and OBS Studio integration.
- **ACES (Adaptive Concept Evaluation System)** — Multi-Agent LLM conceptual assessment platform with semantic rubric grading and Item Response Theory (IRT) difficulty scaling.
- **Crash Sense** — Predictive Linux application crash detection daemon powered by normalized telemetry ML models.
- **Mahanaim Gospel Ministries** — Multilingual animated community web platform on Firebase.
- **Krishi Mithra** — Academic research designing an algorithmic farmer-to-consumer marketplace.
- **ProofIt** — Flutter accountability task manager requiring photographic proof (TinkerHub Useless Projects 2025).
- **CareNet** — Direct charity connection and resource orchestration mobile app.

---

## Local Development

```bash
git clone https://github.com/Ananthuar/ananthu.dev.git
cd ananthu.dev
npm install
npm run dev
```

Refresh the static GitHub fallback snapshot locally at any time:

```bash
npm run sync:github
```

Build for production:

```bash
npm run build
npm run preview
```
