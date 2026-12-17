# Status

Update this file as you build.

## 2026-12-17: v2 MVP

Done:
- Clean rebuild in `app/` (Vite, React 19, TypeScript, React Flow 13). v1 Next.js + FastAPI removed (in git history).
- Design system from the Folka reference: tokens, shell (pill tabs, dock), cards, buttons, motion, light and dark.
- Home dashboard, Boards list with search and method filter, Templates gallery and detail, Settings.
- Canvas: stickies, zones, text, connectors, tools and shortcuts, resize, recolour, duplicate, delete, autosave.
- Five templates with steps and 12 AI actions; AI endpoint with OpenAI and a visible demo mode.
- Checked in the browser: home, canvas, AI action in demo mode, sticky create/edit, templates, dark mode.

Not done yet:
- Undo / redo.
- Copy and paste of nodes; multi-select recolour.
- Live AI not tested end to end (needs a key in `app/.env`).
- Drag notes between zones with AI "sort into quadrants".
- Export a board as PNG or PDF (v1 had a PDF brief).
- Tests (vitest) for `lib/board.ts` helpers.
- Mobile canvas layout beyond the basic breakpoint.
