import { Frame, Hand, MousePointer2, StickyNote, Type } from 'lucide-react';
import type { Tone } from '../templates/types';
import { TONES } from '../templates/types';

export type Tool = 'select' | 'hand' | 'sticky' | 'text' | 'zone';

export const TOOLS: { id: Tool; label: string; key: string; Icon: typeof Hand }[] = [
  { id: 'select', label: 'Select', key: 'V', Icon: MousePointer2 },
  { id: 'hand', label: 'Pan', key: 'H', Icon: Hand },
  { id: 'sticky', label: 'Sticky note', key: 'N', Icon: StickyNote },
  { id: 'text', label: 'Text', key: 'T', Icon: Type },
  { id: 'zone', label: 'Zone', key: 'Z', Icon: Frame },
];

/** The left tool rail on the canvas, styled like the app dock. */
export function Toolbar({ tool, setTool, tone, setTone }: { tool: Tool; setTool: (t: Tool) => void; tone: Tone; setTone: (t: Tone) => void }) {
  return (
    <div className="btools">
      <nav className="dock btools__rail" aria-label="Tools">
        {TOOLS.map(({ id, label, key, Icon }) => (
          <button key={id} className="dock__btn" aria-pressed={tool === id} aria-current={tool === id ? 'page' : undefined} onClick={() => setTool(id)} aria-label={label}>
            <Icon className="ico" />
            <span className="dock__tip">{label}<kbd>{key}</kbd></span>
          </button>
        ))}
      </nav>
      {(tool === 'sticky' || tool === 'zone') && (
        <div className="btools__tones" role="radiogroup" aria-label="Colour">
          {TONES.map((t) => (
            <button key={t} role="radio" aria-checked={tone === t} aria-label={t} className="ntool__swatch"
              style={{ ['--paper' as string]: `var(--paper-${t})` }} onClick={() => setTone(t)} />
          ))}
        </div>
      )}
    </div>
  );
}
