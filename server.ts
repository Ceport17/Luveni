import express from 'express';
import compression from 'compression';
import path from 'path';
import { createServer as createViteServer } from 'vite';

// Kleiner Server für Entwicklung (Vite-Middleware) und Produktion (statische Dateien aus dist/).
// Das Kontaktformular läuft direkt über Formspree und braucht keinen eigenen Endpunkt.
async function startServer() {
  const app = express();
  const PORT = 3000;

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');

    // HTML, JS, CSS und Texte komprimiert ausliefern (gzip)
    app.use(compression());

    app.use(
      express.static(distPath, {
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html')) {
            // HTML immer neu prüfen, damit Updates sofort ankommen
            res.setHeader('Cache-Control', 'no-cache');
          } else if (filePath.includes(path.sep + 'assets' + path.sep)) {
            // Dateien mit Hash im Namen dürfen lange gecacht werden
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        },
      })
    );

    // Unbekannte Adressen: Startseite ausliefern, aber als 404 kennzeichnen
    app.get('*', (_req, res) => {
      res.status(404).sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Luveni Server läuft auf http://0.0.0.0:${PORT}`);
  });
}

startServer();
