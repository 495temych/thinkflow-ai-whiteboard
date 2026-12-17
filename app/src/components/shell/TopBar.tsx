import { Bell } from 'lucide-react';
import { href, type Route } from '../../lib/router';
import { Tabs, type TabItem } from './Tabs';

const TABS: TabItem[] = [
  { key: 'home', label: 'Home', href: href.home },
  { key: 'boards', label: 'Boards', href: href.boards },
  { key: 'templates', label: 'Templates', href: href.templates() },
];

export function Brand() {
  return (
    <a href={href.home} className="brand" aria-label="ThinkFlow home">
      <span className="brand__mark">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
          <circle cx="7" cy="7" r="3" />
          <circle cx="17" cy="17" r="3" />
          <path d="M9.5 9.5 14.5 14.5M17 7h.01M7 17h.01" />
        </svg>
      </span>
      thinkflow
    </a>
  );
}

export function TopBar({ route }: { route: Route }) {
  const active = TABS.some((t) => t.key === route.name) ? route.name : null;
  return (
    <header className="top">
      <Brand />
      <Tabs items={TABS} active={active} />
      <div className="top__tools">
        <button className="icon-btn" aria-label="Notifications">
          <Bell className="ico" size={17} />
        </button>
        <span className="avatar" aria-label="You">
          A
        </span>
      </div>
    </header>
  );
}
