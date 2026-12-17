import { ArrowRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { go, href } from '../../lib/router';
import { createBoard } from '../../lib/store';
import { TEMPLATES } from '../../templates';
import { TemplateIcon } from './TemplateIcon';

/** Pick a template, name the session, land on the canvas. */
export function NewBoardDialog({ open, initial, onClose }: { open: boolean; initial?: string; onClose: () => void }) {
  const [tpl, setTpl] = useState(initial ?? TEMPLATES[0].id);
  const [title, setTitle] = useState('');

  useEffect(() => {
    if (open) {
      setTpl(initial ?? TEMPLATES[0].id);
      setTitle('');
    }
  }, [open, initial]);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);

  if (!open) return null;

  const create = () => {
    const b = createBoard(tpl, title);
    onClose();
    go(href.board(b.id));
  };

  return (
    <div className="dialog" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog__panel" role="dialog" aria-modal aria-labelledby="nb-title">
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <h2 className="dialog__title" id="nb-title">New board</h2>
            <p className="muted">Pick a method. You can change everything on the canvas later.</p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={17} />
          </button>
        </div>
        <div className="nb__list">
          {TEMPLATES.map((t) => (
            <button key={t.id} className="nb__item" aria-pressed={t.id === tpl} onClick={() => setTpl(t.id)}
              onDoubleClick={create} style={{ ['--tone' as string]: `var(--${t.tone})` }}>
              <span className="nb__ico"><TemplateIcon t={t} /></span>
              <span className="grow">
                <b>{t.name}</b>
                <span className="muted">{t.tagline}</span>
              </span>
              <span className="badge badge--plain">{t.duration}</span>
            </button>
          ))}
        </div>
        <label className="label" htmlFor="nb-name" style={{ marginTop: 16 }}>Name (optional)</label>
        <div className="field">
          <input id="nb-name" autoFocus placeholder={TEMPLATES.find((t) => t.id === tpl)?.name} value={title}
            onChange={(e) => setTitle(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && create()} />
        </div>
        <div className="row" style={{ justifyContent: 'flex-end', marginTop: 18 }}>
          <button className="btn btn--ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn--primary" onClick={create}>
            Open canvas <ArrowRight className="ico" />
          </button>
        </div>
      </div>
    </div>
  );
}
