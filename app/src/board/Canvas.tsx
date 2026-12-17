import {
  Background,
  BackgroundVariant,
  ConnectionMode,
  MarkerType,
  ReactFlow,
  addEdge,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Connection,
  type Edge,
} from '@xyflow/react';
import { ArrowLeft, PanelRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { sticky, uid, type Board, type BoardNode } from '../lib/board';
import { href } from '../lib/router';
import { updateBoard } from '../lib/store';
import { getTemplate } from '../templates';
import type { Tone } from '../templates/types';
import { FacilitatorPanel } from './FacilitatorPanel';
import { nodeTypes } from './nodes';
import { TOOLS, Toolbar, type Tool } from './Toolbar';
import { ZoomBar } from './ZoomBar';

/** Keeps the fitted board clear of the tool rail (left) and the facilitator panel (right). */
export const FIT_PADDING = { top: '80px', bottom: '70px', left: '96px', right: '380px' } as const;

const EDGE_DEFAULTS = { type: 'smoothstep', markerEnd: { type: MarkerType.ArrowClosed, width: 16, height: 16 } } as const;

/** What gets saved: no selection or drag state, no one-off animation class. */
function clean(nodes: BoardNode[]): BoardNode[] {
  return nodes.map(({ selected, dragging, className, style, ...n }) => {
    void selected; void dragging; void className; void style;
    return n as BoardNode;
  });
}

const typing = (e: KeyboardEvent) => {
  const t = e.target as HTMLElement;
  return t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable;
};

export function Canvas({ board }: { board: Board }) {
  const t = getTemplate(board.templateId);
  const rf = useReactFlow<BoardNode>();
  const [nodes, setNodes, onNodesChange] = useNodesState<BoardNode>(board.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(board.edges);
  const [tool, setTool] = useState<Tool>('select');
  const [tone, setTone] = useState<Tone>('saffron');
  const [panel, setPanel] = useState(true);
  const [title, setTitle] = useState(board.title);
  const [saved, setSaved] = useState(true);
  const lastSaved = useRef(JSON.stringify({ n: clean(board.nodes), e: board.edges }));

  // Autosave, debounced. Skips saves that only changed selection.
  useEffect(() => {
    const snap = JSON.stringify({ n: clean(nodes), e: edges });
    if (snap === lastSaved.current) return;
    setSaved(false);
    const h = setTimeout(() => {
      lastSaved.current = snap;
      updateBoard(board.id, { nodes: clean(nodes), edges });
      setSaved(true);
    }, 500);
    return () => clearTimeout(h);
  }, [nodes, edges, board.id]);

  // Tool shortcuts.
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (typing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
      const hit = TOOLS.find((x) => x.key.toLowerCase() === e.key.toLowerCase());
      if (hit) setTool(hit.id);
      if (e.key === 'Escape') setTool('select');
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const place = useCallback(
    (kind: Exclude<Tool, 'select' | 'hand'>, clientX: number, clientY: number) => {
      const p = rf.screenToFlowPosition({ x: clientX, y: clientY });
      let node: BoardNode;
      if (kind === 'sticky') node = { ...sticky(p.x - 90, p.y - 90, '', tone), selected: true };
      else if (kind === 'text') node = { id: uid('t'), type: 'text', position: { x: p.x - 10, y: p.y - 20 }, width: 280, height: 60, zIndex: 1, selected: true, data: { text: '', autoEdit: true } };
      else node = { id: uid('z'), type: 'zone', position: { x: p.x - 200, y: p.y - 40 }, width: 400, height: 360, zIndex: 0, dragHandle: '.zone__head', selected: true, data: { title: 'New zone', hint: '', tone, autoEdit: true } };
      if (node.type === 'sticky') node.data.autoEdit = true;
      setNodes((ns) => [...ns.map((n) => ({ ...n, selected: false })), node]);
      setTool('select');
    },
    [rf, tone, setNodes],
  );

  const onPaneClick = (e: React.MouseEvent) => {
    if (tool === 'sticky' || tool === 'text' || tool === 'zone') place(tool, e.clientX, e.clientY);
  };

  // Double click on empty canvas drops a sticky, like Miro.
  const onDoubleClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).classList.contains('react-flow__pane')) place('sticky', e.clientX, e.clientY);
  };

  const onConnect = useCallback((c: Connection) => setEdges((es) => addEdge({ ...c, ...EDGE_DEFAULTS }, es)), [setEdges]);

  const saveTitle = () => {
    const v = title.trim() || t.name;
    setTitle(v);
    if (v !== board.title) updateBoard(board.id, { title: v });
  };

  const placing = tool === 'sticky' || tool === 'text' || tool === 'zone';

  return (
    <div className={`canvas canvas--${tool}`} onDoubleClick={onDoubleClick}>
      <ReactFlow<BoardNode, Edge>
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onPaneClick={onPaneClick}
        connectionMode={ConnectionMode.Loose}
        defaultEdgeOptions={EDGE_DEFAULTS}
        fitView
        fitViewOptions={{ padding: FIT_PADDING }}
        minZoom={0.1}
        maxZoom={3}
        zoomOnDoubleClick={false}
        panOnScroll
        selectionOnDrag={tool === 'select'}
        panOnDrag={tool === 'hand' ? true : [1, 2]}
        elementsSelectable={!placing}
        nodesDraggable={tool !== 'hand'}
        deleteKeyCode={['Backspace', 'Delete']}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={22} size={1.6} color="var(--line-2)" />
      </ReactFlow>

      <div className="bbar bbar--left">
        <a className="icon-btn" href={href.home} aria-label="Back to home"><ArrowLeft size={17} /></a>
        <div className="bbar__title">
          <input value={title} onChange={(e) => setTitle(e.target.value)} onBlur={saveTitle} onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()} aria-label="Board name" />
          <span className="badge badge--tone" style={{ ['--tone' as string]: `var(--${t.tone})` }}>{t.name}</span>
        </div>
      </div>

      <div className="bbar bbar--right">
        <span className="bbar__saved muted">{saved ? 'Saved' : 'Saving…'}</span>
        {!panel && (
          <button className="btn btn--primary btn--sm" onClick={() => setPanel(true)}><PanelRight className="ico" /> Facilitator</button>
        )}
      </div>

      <Toolbar tool={tool} setTool={setTool} tone={tone} setTone={setTone} />
      <ZoomBar />
      {panel && <FacilitatorPanel board={board} onClose={() => setPanel(false)} />}
      {placing && <div className="canvas__hint">Click on the canvas to place · Esc to cancel</div>}
    </div>
  );
}
