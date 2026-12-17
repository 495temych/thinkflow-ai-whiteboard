import type { ReactNode } from 'react';

/** Title that slides up word by word (motion.css: reveal). */
export function RevealTitle({ text }: { text: string }) {
  return (
    <h1 className="head__title reveal" key={text}>
      {text.split(' ').map((w, i) => (
        <span className="w" key={i}>
          <span style={{ ['--i' as string]: i }}>{w}</span>
          {' '}
        </span>
      ))}
    </h1>
  );
}

export function PageHead({ title, sub, actions, crumbs }: { title: string; sub?: ReactNode; actions?: ReactNode; crumbs?: ReactNode }) {
  return (
    <>
      {crumbs && <div className="crumbs enter">{crumbs}</div>}
      <div className="head">
        <div>
          <RevealTitle text={title} />
          {sub && (
            <p className="head__sub enter" style={{ ['--i' as string]: 2 }}>
              {sub}
            </p>
          )}
        </div>
        {actions && (
          <div className="head__actions enter" style={{ ['--i' as string]: 2 }}>
            {actions}
          </div>
        )}
      </div>
    </>
  );
}
