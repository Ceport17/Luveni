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

    // animate PT button on load
    try {
      const btn = document.querySelector<HTMLElement>('[data-pt-button]');
      if (btn) {
        btn.classList.add('animate-highlight');
        // small pulse shortly after
        setTimeout(() => btn.classList.add('pulse'), 900);
        // remove highlight after animation to avoid permanent glow
        setTimeout(() => btn.classList.remove('animate-highlight'), 2200);
      }
    } catch (e) {
      // ignore
    }
  });
}
