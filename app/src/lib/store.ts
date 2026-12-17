import { useSyncExternalStore } from 'react';
import { sticky, newBoard, zoneNodesFor, type Board } from './board';

/** Boards live in localStorage for now (docs/DECISIONS.md, 6). One key, one JSON array. */
const KEY = 'thinkflow.boards.v1';
const listeners = new Set<() => void>();

let boards: Board[] = load();

function load(): Board[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Board[];
  } catch {
    /* corrupt data: fall through to the example */
  }
  return [example()];
}

function commit(next: Board[]) {
  boards = next;
  localStorage.setItem(KEY, JSON.stringify(boards));
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useBoards(): Board[] {
  return useSyncExternalStore(subscribe, () => boards);
}

export function useBoard(id: string): Board | undefined {
  return useSyncExternalStore(subscribe, () => boards.find((b) => b.id === id));
}

export function createBoard(templateId: string, title?: string): Board {
  const b = newBoard(templateId, title);
  commit([b, ...boards]);
  return b;
}

export function updateBoard(id: string, patch: Partial<Board>) {
  commit(boards.map((b) => (b.id === id ? { ...b, ...patch, updatedAt: Date.now() } : b)));
}

export function deleteBoard(id: string) {
  commit(boards.filter((b) => b.id !== id));
}

export function duplicateBoard(id: string) {
  const src = boards.find((b) => b.id === id);
  if (!src) return;
  const copy = { ...structuredClone(src), id: `b_${Math.random().toString(36).slice(2, 9)}`, title: `${src.title} (copy)`, createdAt: Date.now(), updatedAt: Date.now() };
  commit([copy, ...boards]);
}

export function resetAll() {
  commit([example()]);
}

export function exportAll() {
  return JSON.stringify(boards, null, 2);
}

/** A filled-in kickoff board, so the first visit is not an empty page. */
function example(): Board {
  const b = newBoard('agile-kickoff', 'Example: ThinkFlow v2 kickoff');
  const z = zoneNodesFor('agile-kickoff');
  const at = (zoneId: string, i: number) => {
    const zone = z.find((n) => n.id === `zone_${zoneId}`)!;
    return { x: zone.position.x + 24 + (i % 2) * 196, y: zone.position.y + 76 + Math.floor(i / 2) * 196 };
  };
  const add = (zoneId: string, texts: string[], tone: Parameters<typeof sticky>[3]) =>
    texts.map((t, i) => {
      const p = at(zoneId, i);
      return sticky(p.x, p.y, t, tone);
    });
  b.nodes = [
    ...b.nodes,
    ...add('pains', ['Brainstorm notes die in a Miro board nobody opens again', 'Every workshop starts from a blank canvas'], 'coral'),
    ...add('ideas', ['Templates per method', 'AI that fills the next step'], 'saffron'),
    ...add('goals', ['One home for all my thinking sessions'], 'olive'),
    ...add('constraints', ['Solo builder, evenings only', 'Local-first, no accounts'], 'slate'),
  ];
  b.stepsDone = [0, 1];
  b.updatedAt = Date.now() - 1000 * 60 * 60 * 3;
  return b;
}
