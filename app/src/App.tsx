import { useCallback, useEffect, useState } from 'react';
import { Dock } from './components/shell/Dock';
import { Mesh } from './components/shell/Mesh';
import { TopBar } from './components/shell/TopBar';
import { useTheme } from './components/shell/useTheme';
import { NewBoardDialog } from './components/ui/NewBoardDialog';
import { Toaster } from './components/ui/Toast';
import { useRoute } from './lib/router';
import { BoardPage } from './pages/BoardPage';
import { Boards } from './pages/Boards';
import { Home } from './pages/Home';
import { Settings } from './pages/Settings';
import { Templates } from './pages/Templates';

export function App() {
  const route = useRoute();
  const { theme, toggle } = useTheme();
  const [dialog, setDialog] = useState<{ open: boolean; tpl?: string }>({ open: false });
  const openNew = useCallback((tpl?: string) => setDialog({ open: true, tpl }), []);
  const close = useCallback(() => setDialog({ open: false }), []);

  // N opens "New board" anywhere outside the canvas and text fields.
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (route.name === 'board' || e.metaKey || e.ctrlKey || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'n') { e.preventDefault(); openNew(); }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [route.name, openNew]);

  return (
    <>
      <Mesh />
      {route.name === 'board' ? (
        <BoardPage id={route.id} />
      ) : (
        <div className="app">
          <TopBar route={route} />
          <main key={route.name + ('id' in route ? route.id ?? '' : '')}>
            {route.name === 'home' && <Home onNew={openNew} />}
            {route.name === 'boards' && <Boards onNew={() => openNew()} />}
            {route.name === 'templates' && <Templates id={route.id} onNew={openNew} />}
            {route.name === 'settings' && <Settings />}
          </main>
          <Dock route={route} theme={theme} onToggleTheme={toggle} onNew={() => openNew()} />
        </div>
      )}
      <NewBoardDialog open={dialog.open} initial={dialog.tpl} onClose={close} />
      <Toaster />
    </>
  );
}
