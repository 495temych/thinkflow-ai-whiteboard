# CLAUDE.md

Conventions for Claude Code in this repo. Read this first; no chat history is needed.

## Context

ThinkFlow: a personal, Miro-like whiteboard where every session starts from a method template (design thinking, innovation brainstorm, agile kickoff, retro). Home dashboard collects sessions. AI fills the next step of the method. One user, local-first.

## Start here

Before you plan, build or change anything, read:

1. `docs/VISION.md`: who, why, the three jobs, non-goals
2. `docs/SPEC.md`: screens, behaviour, acceptance checks
3. `docs/DECISIONS.md`: what was decided and why
4. `docs/DESIGN.md`: tokens, layout, motion; the Folka look
5. `docs/UX.md`: where things sit and how loud they are
6. `docs/TEMPLATES.md`: how templates work and how to add one
7. `docs/STATUS.md`: what is done and what is next

## Principles

1. **As simple as possible.** No new library without a decision entry. One feature at a time, specced in SPEC first.
2. **Tokens only.** Colours, sizes, radii and easings come from `app/src/design/tokens.css`.
3. **Templates are the product.** New methods are new files in `app/src/templates/`; keep layout, steps and AI together.
4. **AI is labelled.** AI output carries a marker; demo output says "demo". Never fake a live result.
5. **Local-first.** Boards in localStorage; the OpenAI key only in `app/.env` (gitignored).
6. **Writing style.** Short, concrete sentences in docs and UI copy. No em dashes.

## Repo map

| Path | What |
|---|---|
| `app/src/design/` | Design system CSS (tokens, base, components, motion, pages, board) |
| `app/src/components/shell/` | Top bar, pill tabs, dock, mesh, theme |
| `app/src/components/ui/` | Page head, board card, preview, dialog, toast, template icon |
| `app/src/pages/` | Home, Boards, Templates, Settings, BoardPage |
| `app/src/board/` | Canvas, tool rail, zoom bar, facilitator panel, `nodes/` |
| `app/src/templates/` | One file per method + `index.ts` registry |
| `app/src/lib/` | Board model and helpers, store, router, AI client, formatting |
| `app/server/ai.ts` | `/api/ai` middleware for the Vite dev server |
| `docs/` | Vision, spec, decisions, design, UX, templates, status |

## Commands

```bash
npm --prefix app install
npm --prefix app run dev        # app + AI API on http://localhost:5173
npm --prefix app run typecheck
npm --prefix app run build
```
