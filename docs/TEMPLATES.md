# Templates

A template is one TypeScript file in `app/src/templates/` that exports a `Template` (`types.ts`). It brings three things to a board:

| Part | Field | Shows up as |
|---|---|---|
| Layout | `zones` | Tinted, titled areas on the canvas when the board is created |
| Method | `steps` | The checklist in the Facilitator panel and the progress bar on Home |
| AI | `ai` | Buttons in the Facilitator panel |

## Current templates

| id | Name | Category | Zones |
|---|---|---|---|
| `design-thinking` | Design thinking workshop | Workshop | Empathize, Define, Ideate, Prototype, Test |
| `innovation` | Innovation brainstorm | Ideation | Challenge, Idea pool, Quick wins, Big bets, Fill-ins, Money pits |
| `agile-kickoff` | Agile project kickoff (v1 flow) | Planning | Pain points, Ideas, Goals, Constraints, Project concepts |
| `retro` | Sprint retrospective | Reflection | Went well, To improve, Questions, Action items |
| `blank` | Blank canvas | Freeform | none |

## Add a template

1. Copy `retro.ts` to `myMethod.ts`. Give it a unique `id`.
2. Lay out zones with `columns([...])` or `grid([...], cols)` from `layout.ts`, or give `x, y, w, h` by hand. Units are canvas pixels; a sticky is 180.
3. Write 3 to 6 `steps`, each a short title and a one-line hint.
4. Add AI actions. For `generate`, set `target` to a zone id and `count`. Write the `prompt` as the task only; the server adds the board context and the output format. Always fill `demo` with realistic example output.
5. Add it to `TEMPLATES` in `index.ts`. Typecheck: `npm --prefix app run typecheck`.

## Ideas for next templates

Mind map, Lean canvas, Customer journey map, SWOT, Eisenhower matrix, Weekly review, Crazy 8s, Six thinking hats.
