import { Download, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PageHead } from '../components/ui/PageHead';
import { toast } from '../components/ui/Toast';
import { aiStatus, type AiStatus } from '../lib/ai';
import { exportAll, resetAll, useBoards } from '../lib/store';

/** System page: where data lives, which AI runs, how to export or reset (docs/UX.md, 1). */
export function Settings() {
  const boards = useBoards();
  const [ai, setAi] = useState<AiStatus | null>(null);
  useEffect(() => void aiStatus().then(setAi), []);
  const bytes = new Blob([exportAll()]).size;

  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([exportAll()], { type: 'application/json' }));
    a.download = `thinkflow-boards-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };

  return (
    <>
      <PageHead crumbs={<><span>ThinkFlow</span><span>›</span><b>Settings</b></>} title="Settings" sub="How ThinkFlow works, what it stores and what it calls." />
      <div className="sgrid">
        <div className="card enter" style={{ ['--i' as string]: 3 }}>
          <div className="card__head"><span className="card__title">AI</span>
            {ai && <span className={`badge ${ai.mode === 'live' ? 'badge--good' : 'badge--warn'}`}>{ai.mode === 'live' ? 'Live' : 'Demo mode'}</span>}
          </div>
          {ai?.mode === 'live' ? (
            <p className="muted">AI actions send the board's notes, grouped by zone, to OpenAI model <b>{ai.model}</b>. Nothing else leaves your machine.</p>
          ) : (
            <p className="muted">No API key found, so AI actions return each template's example output, marked "demo". Add <code>OPENAI_API_KEY</code> to <code>app/.env</code> and restart <code>npm run dev</code> to go live.</p>
          )}
        </div>
        <div className="card enter" style={{ ['--i' as string]: 4 }}>
          <div className="card__head"><span className="card__title">Your data</span></div>
          <p className="muted">{boards.length} boards, {(bytes / 1024).toFixed(1)} KB, stored in this browser (localStorage key <code>thinkflow.boards.v1</code>). No account, no cloud.</p>
          <div className="row" style={{ marginTop: 14 }}>
            <button className="btn btn--ghost btn--sm" onClick={download}><Download className="ico" /> Export JSON</button>
            <button className="btn btn--ghost btn--sm" onClick={() => { if (confirm('Delete all boards and restore the example? This cannot be undone.')) { resetAll(); toast('Reset to example board'); } }}>
              <RotateCcw className="ico" /> Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
