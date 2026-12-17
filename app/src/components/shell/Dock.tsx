import { Home, LayoutGrid, Moon, Plus, Settings, Shapes, Sun } from 'lucide-react';
import type { ReactNode } from 'react';
import { href, type Route } from '../../lib/router';

type Props = { route: Route; theme: 'light' | 'dark'; onToggleTheme: () => void; onNew: () => void };

function DockLink({ to, label, current, children, kbd }: { to: string; label: string; current: boolean; children: ReactNode; kbd?: string }) {
  return (
    <a href={to} className="dock__btn" aria-current={current ? 'page' : undefined} aria-label={label}>
      {children}
      <span className="dock__tip">
        {label}
        {kbd && <kbd>{kbd}</kbd>}
      </span>
    </a>
  );
}

/** The fixed dark rail: create, navigate, theme. */
export function Dock({ route, theme, onToggleTheme, onNew }: Props) {
  return (
    <nav className="dock" aria-label="Quick actions">
      <button className="dock__btn dock__btn--accent" onClick={onNew} aria-label="New board">
        <Plus className="ico" />
        <span className="dock__tip">
          New board<kbd>N</kbd>
        </span>
      </button>
      <div className="dock__sep" />
      <DockLink to={href.home} label="Home" current={route.name === 'home'}>
        <Home className="ico" />
      </DockLink>
      <DockLink to={href.boards} label="All boards" current={route.name === 'boards'}>
        <LayoutGrid className="ico" />
      </DockLink>
      <DockLink to={href.templates()} label="Templates" current={route.name === 'templates'}>
        <Shapes className="ico" />
      </DockLink>
      <div className="dock__sep" />
      <DockLink to={href.settings} label="Settings" current={route.name === 'settings'}>
        <Settings className="ico" />
      </DockLink>
      <button className="dock__btn" onClick={onToggleTheme} aria-label="Toggle theme">
        {theme === 'light' ? <Moon className="ico" /> : <Sun className="ico" />}
        <span className="dock__tip">{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
      </button>
    </nav>
  );
}
