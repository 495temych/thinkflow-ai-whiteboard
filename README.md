# ThinkFlow

A personal, Miro-like whiteboard where every session starts from a **method**: design thinking, innovation brainstorm, agile kickoff, retro, or a blank canvas. Each template brings its own canvas zones, facilitation steps and AI actions. A home dashboard collects all sessions.

## Run

```bash
npm --prefix app install
npm --prefix app run dev
```

Open http://localhost:5173. AI actions run in **demo mode** until you add a key:

```bash
cp app/.env.example app/.env   # then set OPENAI_API_KEY
```

## Stack

Vite, React 19, TypeScript, React Flow (`@xyflow/react`), lucide-react, Urbanist. Plain CSS design tokens. Boards are stored in the browser (localStorage).

## Docs

Start with [CLAUDE.md](CLAUDE.md), then [docs/VISION.md](docs/VISION.md), [docs/SPEC.md](docs/SPEC.md), [docs/DESIGN.md](docs/DESIGN.md) and [docs/TEMPLATES.md](docs/TEMPLATES.md).

v1 (Next.js + FastAPI, 2025) lives in git history before the v2 rebuild.
