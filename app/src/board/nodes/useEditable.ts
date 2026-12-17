import { useReactFlow } from '@xyflow/react';
import { useEffect, useRef, useState } from 'react';

/** Edit-in-place for a node's text field: double click to edit, Escape or blur to finish. */
export function useEditable(id: string, autoEdit?: boolean) {
  const { updateNodeData } = useReactFlow();
  const [editing, setEditing] = useState(!!autoEdit);
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (autoEdit) updateNodeData(id, { autoEdit: undefined });
  }, [autoEdit, id, updateNodeData]);

  useEffect(() => {
    if (!editing || !ref.current) return;
    const el = ref.current;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [editing]);

  const field = (key: string) => ({
    ref,
    className: 'nodrag nowheel node-input',
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => updateNodeData(id, { [key]: e.target.value }),
    onBlur: () => setEditing(false),
    onKeyDown: (e: React.KeyboardEvent) => {
      e.stopPropagation();
      if (e.key === 'Escape' || (e.key === 'Enter' && (e.metaKey || e.ctrlKey))) setEditing(false);
    },
  });

  return { editing, start: () => setEditing(true), field };
}
