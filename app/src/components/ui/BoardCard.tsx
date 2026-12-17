import { Copy, Sparkles, StickyNote, Trash2 } from 'lucide-react';
import type { Board } from '../../lib/board';
import { countStickies } from '../../lib/board';
import { ago } from '../../lib/format';
import { href } from '../../lib/router';
import { deleteBoard, duplicateBoard } from '../../lib/store';
import { getTemplate } from '../../templates';
import { BoardPreview } from './BoardPreview';
import { toast } from './Toast';

export function BoardCard({ b, i = 0 }: { b: Board; i?: number }) {
  const t = getTemplate(b.templateId);
  return (
    <article className="bcard card card--interactive enter" style={{ ['--i' as string]: i, ['--tone' as string]: `var(--${t.tone})` }}>
      <a href={href.board(b.id)} className="bcard__link" aria-label={`Open ${b.title}`} />
      <div className="bcard__preview">
        <BoardPreview nodes={b.nodes} />
      </div>
      <div className="bcard__body">
        <span className="badge badge--tone">{t.name}</span>
        <h3 className="bcard__title">{b.title}</h3>
        <div className="row muted bcard__meta">
          <span className="row" style={{ gap: 4 }}><StickyNote size={13} /> {countStickies(b)}</span>
          {b.aiRuns > 0 && <span className="row" style={{ gap: 4 }}><Sparkles size={13} /> {b.aiRuns}</span>}
          <span className="grow" />
          <span>{ago(b.updatedAt)}</span>
        </div>
      </div>
      <div className="bcard__tools">
        <button className="icon-btn" aria-label="Duplicate" onClick={() => { duplicateBoard(b.id); toast('Board duplicated'); }}>
          <Copy size={15} />
        </button>
        <button className="icon-btn" aria-label="Delete" onClick={() => { if (confirm(`Delete "${b.title}"? This cannot be undone.`)) { deleteBoard(b.id); toast('Board deleted'); } }}>
          <Trash2 size={15} />
        </button>
      </div>
    </article>
  );
}
