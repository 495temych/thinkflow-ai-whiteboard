import '@fontsource-variable/urbanist';
import '@xyflow/react/dist/style.css';
import './design/tokens.css';
import './design/base.css';
import './design/components.css';
import './design/motion.css';
import './design/pages.css';
import './design/board.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
