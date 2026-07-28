import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initScrollEffects } from './utils/scrollEffects';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// initialize lightweight scroll effects after initial load
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    initScrollEffects();
  });
}
