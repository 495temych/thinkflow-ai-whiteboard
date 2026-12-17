# Spec

What ThinkFlow must do and how we know it works. `docs/VISION.md` says why; `docs/DECISIONS.md` says why each choice was made. Features are specced here first, then built.

## Screens

| Route | Screen | Answers |
|---|---|---|
| `#/` | Home | What was I working on, and where do I start next? |
| `#/boards` | Boards | Find any session by name or method. |
| `#/templates` | Templates | Which method fits this problem? |
| `#/templates/:id` | Template detail | What does this method do, step by step? |
| `#/b/:id` | Board | The canvas itself. |
| `#/settings` | Settings | Which AI runs, what is stored, export and reset. |

## Home

- Greeting and a one-line status: number of boards, boards touched this week.
- **Continue card** (the bold element): last edited board, its method, note count, step progress bar, a mini map, "Open canvas".
- Four stat tiles: boards, notes on canvas, methods ready (links to Templates), AI assists.
- "Start from a method": one tile per template, opens the New board dialog with it preselected.
- Recent sessions: the six newest boards as cards with a mini map, method badge, note count, AI run count, last edit. Hover shows duplicate and delete.

## New board dialog

Opens from the dock (+), the home actions, a template tile, or the `N` key. Pick a template, optionally name the board, Enter or "Open canvas" creates it and navigates to it. Double click a template creates at once.

## Board (canvas)

- Built on React Flow. Pan with scroll or the hand tool, zoom with pinch or ctrl+scroll, drag on empty canvas to box-select.
- **Node types:** sticky (8 tones, auto-shrinking text, resizable), zone (titled tinted area, dragged by its header, resizable), text (free text, resizable).
- **Create:** tool rail (Select V, Pan H, Sticky N, Text T, Zone Z) then click; or double click empty canvas for a sticky. New nodes open in edit mode.
- **Edit:** double click to edit text. Escape or Cmd+Enter finishes.
- **Selected sticky:** toolbar with tone swatches, duplicate, delete. Backspace/Delete removes selection.
- **Connect:** drag from a node's side handle to another node. Edges are smooth-step with an arrow.
- **Autosave:** 500 ms after the last change. Selection alone does not count as a change. Status "Saved / Saving…" top right.
- **Facilitator panel** (right, closable): the template's steps as a checklist with a progress bar, then its AI actions.

## AI actions

Each template declares its actions (`app/src/templates/*.ts`):

- `generate`: the board's notes, grouped by zone, go to the model with the action's prompt. It returns N notes, placed in the target zone in free grid slots, tinted with the zone's tone, marked with a sparkle, popping in one by one. The view glides to the zone.
- `summarize`: returns bullets shown in the panel, with "Add to board" as a text node.

**Demo mode.** Without `OPENAI_API_KEY` the server says so, and the client uses each action's `demo` output. Every place that shows AI output says "demo" when it is. Settings explains how to go live.

## Acceptance checks (MVP)

1. First visit shows the example board on Home; no empty page.
2. Create a board from each template; zones match the template definition.
3. Add, edit, recolour, resize, connect, delete stickies. Reload: everything is where it was.
4. Run every AI action in demo mode: notes land inside the target zone, the toast says "(demo)".
5. Tick steps in the panel: Home's continue card shows the same progress.
6. Dark mode toggles from the dock and persists.
7. `npm run build` passes with no type errors.
