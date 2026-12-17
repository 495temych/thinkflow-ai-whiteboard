import { useReactFlow, useViewport } from '@xyflow/react';
import { Maximize, Minus, Plus } from 'lucide-react';
import { FIT_PADDING } from './Canvas';

export function ZoomBar() {
  const { zoomIn, zoomOut, fitView, zoomTo } = useReactFlow();
  const { zoom } = useViewport();
  return (
    <div className="zoombar">
      <button aria-label="Zoom out" onClick={() => zoomOut({ duration: 200 })}><Minus size={15} /></button>
      <button className="zoombar__pct" onClick={() => zoomTo(1, { duration: 300 })} title="Reset to 100%">{Math.round(zoom * 100)}%</button>
      <button aria-label="Zoom in" onClick={() => zoomIn({ duration: 200 })}><Plus size={15} /></button>
      <span className="zoombar__sep" />
      <button aria-label="Fit to screen" onClick={() => fitView({ duration: 500, padding: FIT_PADDING })}><Maximize size={14} /></button>
    </div>
  );
}
