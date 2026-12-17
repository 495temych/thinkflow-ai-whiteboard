import { Handle, NodeResizer, NodeToolbar, Position, useReactFlow, type NodeProps } from '@xyflow/react';
import { Copy, Sparkles, Trash2 } from 'lucide-react';
import { uid, type StickyNode as StickyNodeT } from '../../lib/board';
import { TONES } from '../../templates/types';
import { useEditable } from './useEditable';

const SIDES = [Position.Top, Position.Right, Position.Bottom, Position.Left];

export function Handles() {
  return (
    <>
      {SIDES.map((p) => (
        <Handle key={p} id={p} type="source" position={p} className="hnd" />
      ))}
    </>
  );
}

/** Text shrinks as notes get longer, like real stickies. */
function fontSize(text: string) {
  const n = text.length;
  return n < 30 ? 20 : n < 70 ? 16 : n < 140 ? 14 : 12.5;
}

export function StickyNode({ id, data, selected, dragging }: NodeProps<StickyNodeT>) {
  const { updateNodeData, deleteElements, getNode, addNodes } = useReactFlow();
  const { editing, start, field } = useEditable(id, data.autoEdit);

  const duplicate = () => {
    const n = getNode(id);
    if (n) addNodes({ ...n, id: uid('s'), selected: false, position: { x: n.position.x + 24, y: n.position.y + 24 } });
  };

  return (
    <>
      <NodeResizer isVisible={selected} minWidth={110} minHeight={90} lineClassName="rz-line" handleClassName="rz-handle" />
      <NodeToolbar isVisible={selected && !dragging && !editing} offset={12} className="ntool">
        {TONES.map((t) => (
          <button key={t} className="ntool__swatch" aria-label={t} aria-pressed={data.tone === t}
            style={{ ['--paper' as string]: `var(--paper-${t})` }} onClick={() => updateNodeData(id, { tone: t })} />
        ))}
        <span className="ntool__sep" />
        <button className="ntool__btn" aria-label="Duplicate" onClick={duplicate}><Copy size={15} /></button>
        <button className="ntool__btn" aria-label="Delete" onClick={() => deleteElements({ nodes: [{ id }] })}><Trash2 size={15} /></button>
      </NodeToolbar>
      <div className={`sticky${data.ai ? ' sticky--ai' : ''}`} style={{ ['--paper' as string]: `var(--paper-${data.tone})` }} onDoubleClick={start}>
        {editing ? (
          <textarea {...field('text')} value={data.text} placeholder="Type…" style={{ fontSize: fontSize(data.text) }} />
        ) : (
          <p style={{ fontSize: fontSize(data.text) }}>{data.text || <span className="sticky__ph">Double click to write</span>}</p>
        )}
        {data.ai && <span className="sticky__ai" title="Written by AI"><Sparkles size={12} /></span>}
      </div>
      <Handles />
    </>
  );
}
