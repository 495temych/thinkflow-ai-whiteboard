# Decisions

Newest last. Each entry: decision, then why.

1. **Rebuild, not refactor.** v1 (Next.js pages + FastAPI + react-draggable quadrants) was a fixed four-step flow with an empty API key and no persistence. v2 starts clean in `app/`; v1 stays in git history.
2. **Vite + React + TypeScript.** The app is a single-page tool with no SEO or server rendering needs. Vite is faster and simpler than Next.js here, and matches career-hub.
3. **React Flow (`@xyflow/react` v13) for the canvas.** Pan, zoom, selection, resize, handles and edges come for free. Zones, stickies and text are custom node types. v13 changed `onNodesChange` to a changeset with `.applyTo()`; we use `useNodesState`, which hides it.
4. **Hash router, no router library.** Six screens. `lib/router.ts` is 40 lines.
5. **AI as Vite dev-server middleware.** `app/server/ai.ts` serves `/api/ai`. One process, one `npm run dev`, the key stays server side in `app/.env`. Replaces the FastAPI backend. Trade-off: a static build has no AI and falls back to demo mode.
6. **Boards in localStorage.** One JSON array under `thinkflow.boards.v1`. No accounts, no database, export to JSON from Settings. Move to files or SQLite when boards outgrow ~5 MB.
7. **Templates are code, not data.** One TypeScript file per method in `app/src/templates/`: zones, steps, AI actions and demo output together, type-checked. Adding a method is one file plus one line in `index.ts` (`docs/TEMPLATES.md`).
8. **AI fills the next step, never the board.** Every AI action targets one zone and returns a handful of notes the user can move, edit or delete. Summaries go to the panel first, the board only on request.
9. **Demo mode is visible.** With no key, AI actions still work using template examples, but every result and badge says "demo". No silent fakes.
10. **Plain CSS with tokens, no Tailwind or component library.** The Folka look relies on a small set of tokens (glass surfaces, rims, tones) and a few motion patterns. Four CSS files (`tokens`, `base`, `components`, `motion`) plus two page files are easier to read than utilities. Design rules in `docs/DESIGN.md`.
11. **Folka as the visual reference.** Palette, type scale, radii, shell layout (top tabs + left dock) and motion follow the Folka demo. The implementation is our own; only the tokens are matched.
12. **Urbanist, self-hosted** via `@fontsource-variable/urbanist`. Same face as the reference, no font CDN.
13. **lucide-react for icons.** Thin, consistent stroke icons that match the reference's line weight.
14. **Never animate `transform` on React Flow wrappers.** React Flow positions nodes and node toolbars with `transform`; a keyframe on the wrapper moves them to 0,0. Animate the inner element or use opacity.
