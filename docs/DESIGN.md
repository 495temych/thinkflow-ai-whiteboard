# Design system

The look follows the Folka reference (a warm HR dashboard demo): cream ground, glass cards, ink pills, one warm accent. Tokens live in `app/src/design/tokens.css`; never hard-code a colour, size or curve in a component.

## Files

| File | Holds |
|---|---|
| `tokens.css` | Every colour, type size, radius, shadow, layout size and easing. Light on `:root`, dark on `[data-theme='dark']`. |
| `base.css` | Reset, body type, the drifting mesh glow, reduced-motion rule. |
| `components.css` | Shell (top bar, tabs, dock), page head, cards, buttons, badges, chips, inputs, dialog, toast. |
| `motion.css` | Keyframes and the `enter` / `reveal` helpers. |
| `pages.css` | Home, boards grid, templates, settings, new-board dialog. |
| `board.css` | Canvas, floating bars, tool rail, facilitator panel, node styles. |

## Colour

| Role | Token | Light |
|---|---|---|
| Ground | `--bg` | #f2efe9 cream |
| Glows | `--glow-a/b/c` | peach, mist blue, butter |
| Card | `--surface` + `--rim` | white at 62% with a bright 1px rim |
| Raised (menus, panel) | `--raised` | #fdfcf9 |
| Text | `--text` / `--muted` / `--faint` | #1d2226 / #646a70 / #868c91 |
| Ink pill, dock | `--pill`, `--side` | #22272c |
| Accent on ink | `--side-pill` | #f2cd6a saffron |
| Primary (links) | `--primary` | #3f6a92 |
| Tones | `--saffron --pine --sky --coral --plum --olive --teal --slate` | used by templates, zones, badges |
| Sticky paper | `--paper-<tone>` | pastel of each tone |

Rule: one warm accent per screen (saffron on the dark element). Tones mark *kinds of things* (a method, a zone), never status.

## Type

Urbanist, weight 500 body, 600 titles, 700 brand and zone titles. Scale `--fs-2xs` 11 to `--fs-display` 34. Page titles clamp 28 to 38 px with −0.025em tracking. Numbers are tabular.

## Shape and depth

- Cards `--r-card` 24px, tiles `--r-tile` 16px, everything clickable and small is a full pill (999px).
- `--shadow`: an inset top highlight plus a long, soft, low-opacity drop. `--shadow-pop` for floating things.
- Glass: `--surface` + `--rim` border + `--shadow`. Over the canvas add `backdrop-filter: blur(14px)`.

## Layout

- **Top bar:** brand left, pill tabs centred, tools right.
- **Dock:** fixed, vertically centred dark rail, 60px wide, round 44px buttons, tooltips on hover, a saffron dot marks the current page. Primary action (+) is the saffron button on top. Becomes a bottom bar under 900px.
- **Page:** breadcrumbs, title + subtitle left, actions right, then a grid of cards with `--gap` 16px.
- **One bold element per page:** the dark "Continue" card on Home, the canvas on a board.

## Motion

All on `--ease` `cubic-bezier(.2,.8,.2,1)`.

| Move | Where | How |
|---|---|---|
| Rise | Every card and section on page load | `.enter` + `--i` index: 12px up, fade, 60ms stagger |
| Reveal | Page titles | Each word slides up from a clipped line, 55ms stagger |
| Pill | Top tabs | The ink pill slides to the active tab; trailing edge lags 70ms so it stretches |
| Pop | Dialogs, new AI stickies, swatch tray | Scale from .94 with a small overshoot (`--ease-spring`) |
| Lift | Interactive cards | Hover: 3px up and `--shadow-pop` |
| Drift | Background mesh | Three blurred fields drift over 22 to 32 s |

`prefers-reduced-motion` turns every duration to zero. On the canvas, never animate `transform` on React Flow's own elements (DECISIONS 14).
