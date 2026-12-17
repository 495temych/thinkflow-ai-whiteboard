import { useEffect, useState } from 'react';

/** Hash routes. Six screens do not need a router library (docs/DECISIONS.md, 4). */
export type Route =
  | { name: 'home' }
  | { name: 'boards' }
  | { name: 'templates'; id?: string }
  | { name: 'board'; id: string }
  | { name: 'settings' };

export function parse(hash: string): Route {
  const [, a, b] = hash.replace(/^#/, '').split('/');
  if (a === 'boards') return { name: 'boards' };
  if (a === 'templates') return { name: 'templates', id: b };
  if (a === 'b' && b) return { name: 'board', id: b };
  if (a === 'settings') return { name: 'settings' };
  return { name: 'home' };
}

export const href = {
  home: '#/',
  boards: '#/boards',
  templates: (id?: string) => (id ? `#/templates/${id}` : '#/templates'),
  board: (id: string) => `#/b/${id}`,
  settings: '#/settings',
};

export function go(to: string) {
  window.location.hash = to.replace(/^#/, '');
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parse(window.location.hash));
  useEffect(() => {
    const on = () => {
      setRoute(parse(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}
