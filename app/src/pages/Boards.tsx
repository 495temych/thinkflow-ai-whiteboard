import { Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BoardCard } from '../components/ui/BoardCard';
import { PageHead } from '../components/ui/PageHead';
import { plural } from '../lib/format';
import { useBoards } from '../lib/store';
import { TEMPLATES } from '../templates';

export function Boards({ onNew }: { onNew: () => void }) {
  const boards = useBoards();
  const [q, setQ] = useState('');
  const [tpl, setTpl] = useState<string | null>(null);
  const list = useMemo(
    () =>
      [...boards]
        .filter((b) => (!tpl || b.templateId === tpl) && b.title.toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => b.updatedAt - a.updatedAt),
    [boards, q, tpl],
  );
  const count = (id: string) => boards.filter((b) => b.templateId === id).length;

  return (
    <>
      <PageHead
        crumbs={<><span>ThinkFlow</span><span>›</span><b>Boards</b></>}
        title="Boards"
        sub={<><b>{plural(boards.length, 'session')}</b>, newest first. Filter by method or search by name.</>}
        actions={<button className="btn btn--primary" onClick={onNew}><Plus className="ico" /> New board</button>}
      />
      <div className="row enter" style={{ ['--i' as string]: 3, marginBottom: 18, flexWrap: 'wrap' }}>
        <div className="field" style={{ width: 280 }}>
          <Search className="ico" />
          <input placeholder="Search boards" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="chips">
          <button className="chip" aria-pressed={tpl === null} onClick={() => setTpl(null)}>All <b>{boards.length}</b></button>
          {TEMPLATES.map((t) => (
            <button key={t.id} className="chip" aria-pressed={tpl === t.id} onClick={() => setTpl(tpl === t.id ? null : t.id)}>
              <span className="dot" style={{ ['--tone' as string]: `var(--${t.tone})` }} /> {t.name} <b>{count(t.id)}</b>
            </button>
          ))}
        </div>
      </div>
      {list.length ? (
        <div className="bgrid">{list.map((b, i) => <BoardCard key={b.id} b={b} i={i + 3} />)}</div>
      ) : (
        <div className="card empty enter">
          <p><b>No boards match.</b></p>
          <p className="muted">Clear the filter or start a new board.</p>
        </div>
      )}
    </>
  );
}
