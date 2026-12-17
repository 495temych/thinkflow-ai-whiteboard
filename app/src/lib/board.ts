import { getNodesBounds, type Edge, type Node } from '@xyflow/react';
export { getNodesBounds };
import { getTemplate } from '../templates';
import type { Tone } from '../templates/types';

/** `autoEdit` opens a fresh node straight in edit mode; the node clears it. */
export type ZoneData = { title: string; hint: string; tone: Tone; autoEdit?: boolean };
export type StickyData = { text: string; tone: Tone; ai?: boolean; autoEdit?: boolean };
export type TextData = { text: string; autoEdit?: boolean };

export type ZoneNode = Node<ZoneData, 'zone'>;
export type StickyNode = Node<StickyData, 'sticky'>;
export type TextNode = Node<TextData, 'text'>;
export type BoardNode = ZoneNode | StickyNode | TextNode;

/** A board (a "session") as stored. Nodes and edges are React Flow's own shapes. */
export type Board = {
  id: string;
  title: string;
  templateId: string;
  createdAt: number;
  updatedAt: number;
  nodes: BoardNode[];
  edges: Edge[];
  /** Indexes of finished facilitation steps. */
  stepsDone: number[];
  aiRuns: number;
};

export const STICKY = 180;

export const uid = (p = 'n') => `${p}_${Math.random().toString(36).slice(2, 9)}`;

export function zoneNodesFor(templateId: string): ZoneNode[] {
  return getTemplate(templateId).zones.map((z) => ({
    id: `zone_${z.id}`,
    type: 'zone',
    position: { x: z.x, y: z.y },
    width: z.w,
    height: z.h,
    zIndex: 0,
    dragHandle: '.zone__head',
    data: { title: z.title, hint: z.hint, tone: z.tone },
  }));
}

export function newBoard(templateId: string, title?: string): Board {
  const now = Date.now();
  return {
    id: uid('b'),
    title: title?.trim() || getTemplate(templateId).name,
    templateId,
    createdAt: now,
    updatedAt: now,
    nodes: zoneNodesFor(templateId),
    edges: [],
    stepsDone: [],
    aiRuns: 0,
  };
}

export function sticky(x: number, y: number, text: string, tone: Tone, ai = false): StickyNode {
  return { id: uid('s'), type: 'sticky', position: { x, y }, width: STICKY, height: STICKY, zIndex: 1, data: { text, tone, ai } };
}

const isStickyNode = (n: BoardNode): n is StickyNode => n.type === 'sticky';

function size(n: BoardNode) {
  return { w: n.width ?? n.measured?.width ?? STICKY, h: n.height ?? n.measured?.height ?? STICKY };
}

/** The zone a sticky sits in, judged by its centre point. */
export function zoneOf(n: BoardNode, zones: ZoneNode[]): ZoneNode | undefined {
  const { w, h } = size(n);
  const cx = n.position.x + w / 2;
  const cy = n.position.y + h / 2;
  return zones.find((z) => {
    const s = size(z);
    return cx >= z.position.x && cx <= z.position.x + s.w && cy >= z.position.y && cy <= z.position.y + s.h;
  });
}

/** Notes grouped by zone title, the shape the AI sees. Loose notes go under "Unsorted". */
export function boardContext(nodes: BoardNode[]) {
  const zones = nodes.filter((n): n is ZoneNode => n.type === 'zone');
  const groups = new Map<string, string[]>(zones.map((z) => [z.data.title, []]));
  for (const n of nodes) {
    if (n.type === 'zone') continue;
    const text = n.data.text.trim();
    if (!text) continue;
    const key = zoneOf(n, zones)?.data.title ?? 'Unsorted';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(text);
  }
  return [...groups].map(([title, notes]) => ({ title, notes }));
}

/** Free spots for `count` new stickies inside a zone, filling rows below existing notes. */
export function slotsIn(zone: ZoneNode, nodes: BoardNode[], count: number) {
  const pad = 24;
  const gap = 16;
  const top = 76; // below the zone header
  const { w } = size(zone);
  const cols = Math.max(1, Math.floor((w - pad * 2 + gap) / (STICKY + gap)));
  const taken = nodes.filter(isStickyNode).filter((n) => zoneOf(n, [zone]));
  const out: { x: number; y: number }[] = [];
  for (let i = 0; out.length < count && i < 400; i++) {
    const x = zone.position.x + pad + (i % cols) * (STICKY + gap);
    const y = zone.position.y + top + Math.floor(i / cols) * (STICKY + gap);
    const hit = taken.some((t) => Math.abs(t.position.x - x) < STICKY * 0.6 && Math.abs(t.position.y - y) < STICKY * 0.6);
    if (!hit) out.push({ x, y });
  }
  return out;
}

export function countStickies(b: Board) {
  return b.nodes.filter((n) => n.type === 'sticky').length;
}
