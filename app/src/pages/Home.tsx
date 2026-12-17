import { ArrowRight, ArrowUpRight, Plus, Shapes } from 'lucide-react';
import { useMemo } from 'react';
import { countStickies } from '../lib/board';
import { ago, greeting, plural } from '../lib/format';
import { href } from '../lib/router';
import { useBoards } from '../lib/store';
import { getTemplate, TEMPLATES } from '../templates';
import { BoardCard } from '../components/ui/BoardCard';
import { BoardPreview } from '../components/ui/BoardPreview';
import { PageHead } from '../components/ui/PageHead';
import { TemplateIcon } from '../components/ui/TemplateIcon';

export function Home({ onNew }: { onNew: (tpl?: string) => void }) {
  const boards = useBoards();
  const sorted = useMemo(() => [...boards].sort((a, b) => b.updatedAt - a.updatedAt), [boards]);
  const last = sorted[0];
  const week = Date.now() - 7 * 864e5;
  const activeWeek = boards.filter((b) => b.updatedAt > week).length;
  const notes = boards.reduce((n, b) => n + countStickies(b), 0);
  const aiRuns = boards.reduce((n, b) => n + b.aiRuns, 0);
  const lastTpl = last && getTemplate(last.templateId);
  const stepsLeft = last && lastTpl ? lastTpl.steps.length - last.stepsDone.length : 0;

  return (
    <>
      <PageHead
        title={`${greeting()}, Artemii`}
        sub={<><b>{plural(boards.length, 'board')}</b> in your space · <b>{activeWeek}</b> touched this week</>}
        actions={
          <>
            <a className="btn btn--ghost" href={href.templates()}><Shapes className="ico" /> Templates</a>
            <button className="btn btn--primary" onClick={() => onNew()}><Plus className="ico" /> New board</button>
          </>
        }
      />

      <section className="home__top">
        {last && lastTpl ? (
          <a href={href.board(last.id)} className="card card--ink home__hero enter card--interactive" style={{ ['--i' as string]: 1 }}>
            <div className="card__head">
              <span className="card__title">Continue where you left off</span>
              <span className="row muted" style={{ fontSize: 'var(--fs-sm)' }}><span className="live-dot" /> {ago(last.updatedAt)}</span>
            </div>
            <div className="home__hero-body">
              <div>
                <div className="home__hero-title">{last.title}</div>
                <p className="muted">{lastTpl.name} · {plural(countStickies(last), 'note')}</p>
                {lastTpl.steps.length > 0 && (
                  <div className="steps-bar" aria-label={`${last.stepsDone.length} of ${lastTpl.steps.length} steps done`}>
                    {lastTpl.steps.map((s, i) => (
                      <span key={s.title} className={last.stepsDone.includes(i) ? 'on' : ''} title={s.title} />
                    ))}
                  </div>
                )}
                <p className="muted" style={{ marginTop: 8, fontSize: 'var(--fs-sm)' }}>
                  {lastTpl.steps.length ? (stepsLeft > 0 ? `${plural(stepsLeft, 'step')} to go` : 'All steps done') : 'Freeform board'}
                </p>
              </div>
              <div className="home__hero-preview"><BoardPreview nodes={last.nodes} /></div>
            </div>
            <span className="btn btn--accent btn--sm home__hero-cta">Open canvas <ArrowRight className="ico" /></span>
          </a>
        ) : (
          <button className="card card--ink home__hero enter" onClick={() => onNew()}>
            <div className="home__hero-title">Start your first board</div>
          </button>
        )}

        <div className="card enter" style={{ ['--i' as string]: 2 }}>
          <div className="stat__label">Boards</div>
          <div className="stat__value" style={{ marginTop: 14 }}>{boards.length}</div>
          <div className="stat__suffix">{activeWeek} active this week</div>
        </div>
        <div className="card enter" style={{ ['--i' as string]: 3 }}>
          <div className="stat__label">Notes on canvas</div>
          <div className="stat__value" style={{ marginTop: 14 }}>{notes}</div>
          <div className="stat__suffix">across all boards</div>
        </div>
        <a href={href.templates()} className="card card--tone card--interactive enter" style={{ ['--i' as string]: 4, ['--tone' as string]: 'var(--saffron)' }}>
          <div className="stat__label" style={{ color: 'inherit', opacity: .75 }}>Methods ready</div>
          <div className="stat__value" style={{ marginTop: 14 }}>{TEMPLATES.length}</div>
          <div className="row" style={{ fontWeight: 600, fontSize: 'var(--fs-sm)' }}>Browse templates <ArrowUpRight size={14} /></div>
        </a>
        <div className="card card--tone enter" style={{ ['--i' as string]: 5, ['--tone' as string]: 'var(--pine)', color: '#fff' }}>
          <div className="stat__label" style={{ color: 'inherit', opacity: .8 }}>AI assists</div>
          <div className="stat__value" style={{ marginTop: 14 }}>{aiRuns}</div>
          <div className="stat__suffix" style={{ color: 'inherit', opacity: .8 }}>runs on your boards</div>
        </div>
      </section>

      <section className="card enter" style={{ ['--i' as string]: 5, marginTop: 'var(--gap)' }}>
        <div className="card__head">
          <span className="card__title">Start from a method</span>
          <a className="card__link" href={href.templates()}>All templates <ArrowRight size={15} /></a>
        </div>
        <div className="tpl-strip">
          {TEMPLATES.map((t) => (
            <button key={t.id} className="tpl-mini card--interactive" style={{ ['--tone' as string]: `var(--${t.tone})` }} onClick={() => onNew(t.id)}>
              <span className="tpl-mini__ico"><TemplateIcon t={t} /></span>
              <b>{t.name}</b>
              <span className="muted">{t.duration}</span>
            </button>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 'var(--gap)' }}>
        <div className="card__head enter" style={{ ['--i' as string]: 6 }}>
          <span className="card__title">Recent sessions</span>
          <a className="card__link" href={href.boards}>All boards <ArrowRight size={15} /></a>
        </div>
        <div className="bgrid">
          {sorted.slice(0, 6).map((b, i) => <BoardCard key={b.id} b={b} i={i + 6} />)}
        </div>
      </section>
    </>
  );
}
