import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  // Load environment variables from .env if present
  dotenv.config();
  // If root .env is missing but a .env exists under src/components, load it as a fallback
  try {
    const fs = await import('fs');
    const rootEnvPath = path.join(process.cwd(), '.env');
    const fallbackEnvPath = path.join(process.cwd(), 'src', 'components', '.env');
    if (!fs.existsSync(rootEnvPath) && fs.existsSync(fallbackEnvPath)) {
      dotenv.config({ path: fallbackEnvPath });
      console.log('Loaded environment variables from src/components/.env');
    }
  } catch (e) {
    // Non-fatal — continue without fallback if fs import fails
  }
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Instagram feed endpoints removed — embedding posts caused technical issues.
  // The frontend now shows only a static profile card and a link to the Instagram channel.
  // If you want to re-enable server-side fetching in the future, restore the implementation
  // above and set INSTAGRAM_ACCESS_TOKEN/INSTAGRAM_API_VERSION in a root .env (not in src/components/.env).

  // API Endpoint: Contact Form
  app.post('/api/contact', (req, res) => {
    const { name, email, phone, catInterest, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Bitte füllen Sie alle Pflichtfelder aus.' });
    }

    console.log('Neue Kontaktanfrage für Luveni:', { name, email, phone, catInterest, message, receivedAt: new Date().toISOString() });
    
    return res.json({
      success: true,
      message: 'Vielen Dank für Ihre Nachricht! Wir werden uns schnellstmöglich bei Ihnen melden.',
    });
  });

  // Vite Middleware in development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');

    // Serve static assets with aggressive caching for hashed files and
    // short/no-cache for index.html to allow deploys to update quickly.
    app.use(
      express.static(distPath, {
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html')) {
            // Always revalidate HTML so clients get latest index.html
            res.setHeader('Cache-Control', 'no-cache');
          } else if (filePath.includes(path.sep + 'assets' + path.sep) || /\.[0-9a-f]{8,}\.\w+$/.test(filePath)) {
            // Hashed asset files -> long cache
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else {
            // default small caching
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        },
      })
    );

    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Luveni Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
