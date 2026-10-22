import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Im fertigen Build liegt das HTML schon vorgerendert im #root (siehe scripts/prerender.mjs)
// und wird nur „aufgeweckt“. Im Entwicklungsmodus ist #root leer.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
