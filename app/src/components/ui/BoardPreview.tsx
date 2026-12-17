import type { BoardNode } from '../../lib/board';
import type { ZoneDef } from '../../templates/types';

type Box = { x: number; y: number; w: number; h: number; kind: 'zone' | 'sticky' | 'text'; tone?: string };

function boxes(nodes: BoardNode[]): Box[] {
  return nodes.map((n) => ({
    x: n.position.x,
    y: n.position.y,
    w: n.width ?? n.measured?.width ?? 180,
    h: n.height ?? n.measured?.height ?? (n.type === 'text' ? 40 : 180),
    kind: n.type as Box['kind'],
    tone: n.type === 'text' ? undefined : n.data.tone,
  }));
}

/** A tiny SVG map of a board (or a template's zones), for cards and the gallery. */
export function BoardPreview({ nodes, zones, className }: { nodes?: BoardNode[]; zones?: ZoneDef[]; className?: string }) {
  const list: Box[] = nodes ? boxes(nodes) : (zones ?? []).map((z) => ({ ...z, kind: 'zone' as const }));
  if (!list.length) {
    return (
      <svg className={className} viewBox="0 0 160 100" preserveAspectRatio="xMidYMid meet" aria-hidden>
        <circle cx="80" cy="50" r="2" fill="var(--line-2)" />
      </svg>
    );
  }
  const minX = Math.min(...list.map((b) => b.x));
  const minY = Math.min(...list.map((b) => b.y));
  const maxX = Math.max(...list.map((b) => b.x + b.w));
  const maxY = Math.max(...list.map((b) => b.y + b.h));
  const pad = Math.max(maxX - minX, maxY - minY) * 0.04;
  return (
    <svg className={className} viewBox={`${minX - pad} ${minY - pad} ${maxX - minX + pad * 2} ${maxY - minY + pad * 2}`} preserveAspectRatio="xMidYMid meet" aria-hidden>
      {list
        .filter((b) => b.kind === 'zone')
        .map((b, i) => (
          <rect key={`z${i}`} x={b.x} y={b.y} width={b.w} height={b.h} rx={Math.min(b.w, b.h) * 0.06}
            fill={`color-mix(in srgb, var(--${b.tone}) 16%, transparent)`} stroke={`color-mix(in srgb, var(--${b.tone}) 40%, transparent)`} strokeWidth={Math.max(maxX - minX, 1) / 300} />
        ))}
      {list
        .filter((b) => b.kind !== 'zone')
        .map((b, i) => (
          <rect key={`s${i}`} x={b.x} y={b.y} width={b.w} height={b.h} rx={b.w * 0.06}
            fill={b.kind === 'text' ? 'var(--line-2)' : `var(--paper-${b.tone})`} />
        ))}
    </svg>
  );
}
