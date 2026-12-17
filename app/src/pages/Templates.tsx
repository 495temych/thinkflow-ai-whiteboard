import { ArrowLeft, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { BoardPreview } from '../components/ui/BoardPreview';
import { PageHead } from '../components/ui/PageHead';
import { TemplateIcon } from '../components/ui/TemplateIcon';
import { href } from '../lib/router';
import { getTemplate, TEMPLATES } from '../templates';
import type { TemplateCategory } from '../templates/types';

export function Templates({ id, onNew }: { id?: string; onNew: (tpl: string) => void }) {
  if (id) return <TemplateDetail id={id} onNew={onNew} />;
  return <Gallery onNew={onNew} />;
}

function Gallery({ onNew }: { onNew: (tpl: string) => void }) {
  const cats = [...new Set(TEMPLATES.map((t) => t.category))];
  const [cat, setCat] = useState<TemplateCategory | null>(null);
  const list = TEMPLATES.filter((t) => !cat || t.category === cat);
  return (
    <>
      <PageHead
        crumbs={<><span>ThinkFlow</span><span>›</span><b>Templates</b></>}
        title="Templates"
        sub="Each method comes with a canvas layout, facilitation steps and its own AI actions."
      />
      <div className="chips enter" style={{ ['--i' as string]: 3, marginBottom: 18 }}>
        <button className="chip" aria-pressed={cat === null} onClick={() => setCat(null)}>All <b>{TEMPLATES.length}</b></button>
        {cats.map((c) => (
          <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(cat === c ? null : c)}>{c}</button>
        ))}
      </div>
      <div className="tgrid">
        {list.map((t, i) => (
          <article key={t.id} className="tcard card card--interactive enter" style={{ ['--i' as string]: i + 3, ['--tone' as string]: `var(--${t.tone})` }}>
            <a className="bcard__link" href={href.templates(t.id)} aria-label={`About ${t.name}`} />
            <div className="tcard__preview"><BoardPreview zones={t.zones} /></div>
            <div className="row" style={{ marginTop: 14 }}>
              <span className="tpl-mini__ico"><TemplateIcon t={t} /></span>
              <div className="grow">
                <h3 className="bcard__title">{t.name}</h3>
                <span className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{t.category} · {t.duration}</span>
              </div>
            </div>
            <p className="muted" style={{ marginTop: 10 }}>{t.tagline}</p>
            <div className="row" style={{ marginTop: 14, position: 'relative', zIndex: 1 }}>
              <span className="badge badge--plain"><Sparkles size={12} /> {t.ai.length} AI actions</span>
              <span className="grow" />
              <button className="btn btn--primary btn--sm" onClick={() => onNew(t.id)}>Use</button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function TemplateDetail({ id, onNew }: { id: string; onNew: (tpl: string) => void }) {
  const t = getTemplate(id);
  return (
    <>
      <PageHead
        crumbs={<><a href={href.templates()} className="row" style={{ gap: 4 }}><ArrowLeft size={14} /> Templates</a><span>›</span><b>{t.name}</b></>}
        title={t.name}
        sub={t.description}
        actions={<button className="btn btn--primary" onClick={() => onNew(t.id)}>Use this template <ArrowRight className="ico" /></button>}
      />
      <div className="tdetail" style={{ ['--tone' as string]: `var(--${t.tone})` }}>
        <div className="card enter tdetail__preview" style={{ ['--i' as string]: 3 }}>
          <BoardPreview zones={t.zones} />
          <div className="chips" style={{ marginTop: 14, flexWrap: 'wrap' }}>
            <span className="badge badge--plain"><Clock size={12} /> {t.duration}</span>
            {t.bestFor.map((b) => <span key={b} className="badge badge--tone">{b}</span>)}
          </div>
        </div>
        <div className="card enter" style={{ ['--i' as string]: 4 }}>
          <div className="card__head"><span className="card__title">Steps</span><span className="card__sub">{t.steps.length || 'None'}</span></div>
          <ol className="steplist">
            {t.steps.map((s) => <li key={s.title}><b>{s.title}</b><span className="muted">{s.hint}</span></li>)}
            {!t.steps.length && <li><span className="muted">Freeform. No steps.</span></li>}
          </ol>
        </div>
        <div className="card enter" style={{ ['--i' as string]: 5 }}>
          <div className="card__head"><span className="card__title"><Sparkles size={17} /> AI actions</span></div>
          <ul className="steplist steplist--plain">
            {t.ai.map((a) => <li key={a.id}><b>{a.label}</b><span className="muted">{a.description}</span></li>)}
          </ul>
        </div>
        <div className="card enter" style={{ ['--i' as string]: 6 }}>
          <div className="card__head"><span className="card__title">Zones</span><span className="card__sub">{t.zones.length}</span></div>
          <ul className="steplist steplist--plain">
            {t.zones.map((z) => <li key={z.id}><b className="row" style={{ gap: 8 }}><span className="dot" style={{ ['--tone' as string]: `var(--${z.tone})` }} />{z.title}</b><span className="muted">{z.hint}</span></li>)}
          </ul>
        </div>
      </div>
    </>
  );
}
