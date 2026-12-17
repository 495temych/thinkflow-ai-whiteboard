import { NodeResizer, type NodeProps } from '@xyflow/react';
import type { ZoneNode as ZoneNodeT } from '../../lib/board';
import { useEditable } from './useEditable';

/** A framed area for one kind of note. Drag it by its header; resize when selected. */
export function ZoneNode({ id, data, selected }: NodeProps<ZoneNodeT>) {
  const { editing, start, field } = useEditable(id, data.autoEdit);
  return (
    <>
      <NodeResizer isVisible={selected} minWidth={220} minHeight={160} lineClassName="rz-line" handleClassName="rz-handle" />
      <div className="zone" style={{ ['--tone' as string]: `var(--${data.tone})` }}>
        <div className="zone__head" onDoubleClick={start}>
          <span className="dot" />
          {editing ? (
            <textarea {...field('title')} rows={1} value={data.title} className="nodrag node-input zone__title-input" />
          ) : (
            <span className="zone__title">{data.title || 'Untitled zone'}</span>
          )}
        </div>
        {data.hint && <p className="zone__hint">{data.hint}</p>}
      </div>
    </>
  );
}
