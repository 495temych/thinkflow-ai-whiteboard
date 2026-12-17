import { useReactFlow } from '@xyflow/react';
import { Check, ChevronRight, Loader2, Plus, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from '../components/ui/Toast';
import { TemplateIcon } from '../components/ui/TemplateIcon';
import { aiStatus, runAi, type AiStatus } from '../lib/ai';
import { boardContext, getNodesBounds, slotsIn, sticky, uid, type Board, type BoardNode, type TextNode, type ZoneNode } from '../lib/board';
import { href } from '../lib/router';
import { updateBoard } from '../lib/store';
import { getTemplate } from '../templates';
import type { AiActionDef } from '../templates/types';

/** Right panel: the template's steps as a checklist, and its AI actions. */
export function FacilitatorPanel({ board, onClose }: { board: Board; onClose: () => void }) {
  const t = getTemplate(board.templateId);
  const rf = useReactFlow<BoardNode>();
  const [busy, setBusy] = useState<string | null>(null);
  const [summary, setSummary] = useState<{ text: string; demo: boolean } | null>(null);
  const [status, setStatus] = useState<AiStatus | null>(null);
  useEffect(() => void aiStatus().then(setStatus), []);

  const toggleStep = (i: number) =>
    updateBoard(board.id, { stepsDone: board.stepsDone.includes(i) ? board.stepsDone.filter((s) => s !== i) : [...board.stepsDone, i] });

  const run = async (a: AiActionDef) => {
    setBusy(a.id);
    const nodes = rf.getNodes();
    const zone = nodes.find((n): n is ZoneNode => n.id === `zone_${a.target}`);
    const res = await runAi(
      { template: t.name, action: { kind: a.kind, prompt: a.prompt, count: a.count, target: zone?.data.title }, zones: boardContext(nodes) },
      a.demo,
    );
    setBusy(null);
    updateBoard(board.id, { aiRuns: board.aiRuns + 1 });
    const tag = res.mode === 'demo' ? ' (demo)' : '';

    if (a.kind === 'summarize') {
      setSummary({ text: res.summary ?? '', demo: res.mode === 'demo' });
      return;
    }
    if (!res.notes.length) return toast(`AI returned nothing${tag}`);

    let spots: { x: number; y: number }[];
    if (zone) spots = slotsIn(zone, nodes, res.notes.length);
    else {
      const b = getNodesBounds(nodes);
      spots = res.notes.map((_, i) => ({ x: b.x + b.width + 60 + (i % 3) * 196, y: b.y + Math.floor(i / 3) * 196 }));
    }
    const tone = zone?.data.tone ?? 'saffron';
    const fresh = res.notes.map((text, i) => ({ ...sticky(spots[i].x, spots[i].y, text, tone, true), className: 'is-new', style: { ['--i' as string]: i } }));
    rf.addNodes(fresh);
    rf.fitView({ nodes: zone ? [zone] : fresh, duration: 700, padding: 0.2 });
    toast(`Added ${fresh.length} notes${zone ? ` to ${zone.data.title}` : ''}${tag}`);
  };

  const addSummary = () => {
    if (!summary) return;
    const b = getNodesBounds(rf.getNodes());
    const node: TextNode = { id: uid('t'), type: 'text', position: { x: b.x, y: b.y + b.height + 60 }, width: 520, height: 200, zIndex: 1, data: { text: summary.text } };
    rf.addNodes(node);
    rf.fitView({ nodes: [node], duration: 600, padding: 0.4, maxZoom: 1 });
    setSummary(null);
  };

  const done = board.stepsDone.length;

  return (
    <aside className="fpanel card" style={{ ['--tone' as string]: `var(--${t.tone})` }}>
      <div className="fpanel__head">
        <span className="tpl-mini__ico"><TemplateIcon t={t} /></span>
        <div className="grow">
          <div className="fpanel__title">{t.name}</div>
          <a className="card__link" href={href.templates(t.id)}>About this method <ChevronRight size={13} /></a>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Close panel"><X size={16} /></button>
      </div>

      {t.steps.length > 0 && (
        <section className="fpanel__sec">
          <div className="fpanel__label"><span>Steps</span><span>{done}/{t.steps.length}</span></div>
          <div className="steps-bar">{t.steps.map((s, i) => <span key={s.title} className={board.stepsDone.includes(i) ? 'on' : ''} />)}</div>
          <ol className="fsteps">
            {t.steps.map((s, i) => {
              const on = board.stepsDone.includes(i);
              return (
                <li key={s.title}>
                  <button className="fstep" aria-pressed={on} onClick={() => toggleStep(i)}>
                    <span className="fstep__box">{on ? <Check size={13} strokeWidth={3} /> : i + 1}</span>
                    <span className="grow"><b>{s.title}</b><span className="muted">{s.hint}</span></span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <section className="fpanel__sec">
        <div className="fpanel__label">
          <span className="row" style={{ gap: 6 }}><Sparkles size={13} /> AI actions</span>
          {status && <span className={`badge ${status.mode === 'live' ? 'badge--good' : 'badge--warn'}`} title={status.mode === 'live' ? `Model: ${status.model}` : 'No API key: example output only. See Settings.'}>{status.mode === 'live' ? 'Live' : 'Demo'}</span>}
        </div>
        <div className="factions">
          {t.ai.map((a) => (
            <button key={a.id} className="faction" onClick={() => run(a)} disabled={!!busy}>
              <span className="faction__ico">{busy === a.id ? <Loader2 size={15} className="spin" /> : <Sparkles size={15} />}</span>
              <span className="grow"><b>{a.label}</b><span className="muted">{a.description}</span></span>
            </button>
          ))}
        </div>
        {summary && (
          <div className="fsummary">
            <div className="fpanel__label"><span>Summary{summary.demo ? ' (demo)' : ''}</span><button className="icon-btn icon-btn--sm" onClick={() => setSummary(null)} aria-label="Dismiss"><X size={13} /></button></div>
            <p>{summary.text}</p>
            <button className="btn btn--soft btn--xs" onClick={addSummary}><Plus size={14} /> Add to board</button>
          </div>
        )}
      </section>
    </aside>
  );
}
