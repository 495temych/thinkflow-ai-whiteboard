import { NodeResizer, type NodeProps } from '@xyflow/react';
import type { TextNode as TextNodeT } from '../../lib/board';
import { Handles } from './StickyNode';
import { useEditable } from './useEditable';

/** Free text: headings, labels, AI summaries. */
export function TextNode({ id, data, selected }: NodeProps<TextNodeT>) {
  const { editing, start, field } = useEditable(id, data.autoEdit);
  return (
    <>
      <NodeResizer isVisible={selected} minWidth={120} minHeight={40} lineClassName="rz-line" handleClassName="rz-handle" />
      <div className="tnode" onDoubleClick={start}>
        {editing ? <textarea {...field('text')} value={data.text} placeholder="Type…" /> : <div className="tnode__text">{data.text || <span className="sticky__ph">Double click to write</span>}</div>}
      </div>
      <Handles />
    </>
  );
}
