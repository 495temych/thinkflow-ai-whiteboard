import type { Tone, ZoneDef } from './types';

type ZoneSpec = { id: string; title: string; hint: string; tone: Tone };

/** Lay zones out side by side as equal columns. */
export function columns(specs: ZoneSpec[], { w = 380, h = 720, gap = 32, x = 0, y = 0 } = {}): ZoneDef[] {
  return specs.map((s, i) => ({ ...s, x: x + i * (w + gap), y, w, h }));
}

/** Lay zones out as a grid with `cols` columns. */
export function grid(specs: ZoneSpec[], cols: number, { w = 520, h = 400, gap = 32, x = 0, y = 0 } = {}): ZoneDef[] {
  return specs.map((s, i) => ({
    ...s,
    x: x + (i % cols) * (w + gap),
    y: y + Math.floor(i / cols) * (h + gap),
    w,
    h,
  }));
}
