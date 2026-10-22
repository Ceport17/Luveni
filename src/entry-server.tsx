import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { PAGE_META, PATHS } from './routes';

// Wird nur beim Build genutzt, um jede Seite als fertiges HTML zu erzeugen.
export function render(path: string) {
  return renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>
  );
}
