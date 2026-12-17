import { useLayoutEffect, useRef, useState } from 'react';

export type TabItem = { key: string; label: string; href: string };

/** Pill tabs. One ink pill slides to the active tab; its edges move at different times so it stretches. */
export function Tabs({ items, active }: { items: TabItem[]; active: string | null }) {
  const track = useRef<HTMLElement>(null);
  const prev = useRef<number>(-1);
  const [pill, setPill] = useState<{ left: number; right: number; dir: 'left' | 'right' } | null>(null);

  useLayoutEffect(() => {
    const el = track.current;
    const idx = items.findIndex((i) => i.key === active);
    if (!el || idx < 0) return setPill(null);
    const a = el.querySelectorAll<HTMLAnchorElement>('.tab')[idx];
    const measure = () =>
      setPill({ left: a.offsetLeft, right: el.clientWidth - a.offsetLeft - a.offsetWidth, dir: idx >= prev.current ? 'right' : 'left' });
    measure();
    prev.current = idx;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active, items]);

  return (
    <nav className="tabs" aria-label="Main" ref={track}>
      {pill && <span className="tabs__pill" data-dir={pill.dir} style={{ left: pill.left, right: pill.right }} />}
      {items.map((i) => (
        <a key={i.key} href={i.href} className="tab" aria-current={i.key === active ? 'page' : undefined}>
          {i.label}
        </a>
      ))}
    </nav>
  );
}
