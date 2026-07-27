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

  // In-memory cache for Instagram Graph API response (15 min)
  let cachedNormalizedPosts: any[] | null = null;
  let lastInstagramFetchTime = 0;

  // API Endpoint: Instagram Feed via Instagram Graph API
  const getInstagramPostsHandler = async (req: express.Request, res: express.Response) => {
    const token = process.env.INSTAGRAM_ACCESS_TOKEN;
    const apiVersion = process.env.INSTAGRAM_API_VERSION || 'v25.0';
    const now = Date.now();
    const CACHE_DURATION_MS = 15 * 60 * 1000; // 15 Minutes

    if (!token) {
      console.warn('INSTAGRAM_ACCESS_TOKEN ist nicht konfiguriert');
      return res.json({
        configured: false,
        message: 'INSTAGRAM_ACCESS_TOKEN ist nicht konfiguriert',
        posts: []
      });
    }

    // Use cache if still valid (15 minutes)
    if (cachedNormalizedPosts && (now - lastInstagramFetchTime < CACHE_DURATION_MS)) {
      return res.json({
        configured: true,
        posts: cachedNormalizedPosts
      });
    }

    try {
      const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,like_count,comments_count,children{media_type,media_url,thumbnail_url}';
      // Use access_token as query param — Graph API commonly expects this and it
      // makes error messages in the response body clearer for debugging.
      const apiUrl = `https://graph.instagram.com/${apiVersion}/me/media?fields=${fields}&limit=12&access_token=${encodeURIComponent(token)}`;

      // 10 second timeout using AbortController
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch(apiUrl, { signal: controller.signal });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errBody = await response.text().catch(() => '<no body>');
        console.error('Instagram Graph API error status:', response.status, errBody);
        if (cachedNormalizedPosts) {
          return res.json({ configured: true, posts: cachedNormalizedPosts, cached: true });
        }
        return res.status(502).json({ configured: true, error: 'Instagram API vorübergehend nicht erreichbar', posts: [] });
      }

      const data: any = await response.json();
      if (!data || !Array.isArray(data.data)) {
        if (cachedNormalizedPosts) {
          return res.json({ configured: true, posts: cachedNormalizedPosts, cached: true });
        }
        return res.json({ configured: true, posts: [] });
      }

      const rawItems: any[] = data.data;
      const normalizedList: any[] = [];

      for (const item of rawItems) {
        let imageUrl: string | undefined = undefined;

        if (item.media_type === 'IMAGE') {
          imageUrl = item.media_url;
        } else if (item.media_type === 'VIDEO') {
          imageUrl = item.thumbnail_url || item.media_url;
        } else if (item.media_type === 'CAROUSEL_ALBUM') {
          const firstChild = item.children?.data?.[0];
          if (firstChild) {
            if (firstChild.media_type === 'VIDEO') {
              imageUrl = firstChild.thumbnail_url || firstChild.media_url;
            } else {
              imageUrl = firstChild.media_url;
            }
          }
          if (!imageUrl) {
            imageUrl = item.thumbnail_url || item.media_url;
          }
        }

        // Skip post if no valid preview image
        if (!imageUrl) {
          continue;
        }

        const normalizedPost: any = {
          id: String(item.id),
          caption: item.caption || '',
          mediaType: item.media_type || 'IMAGE',
          imageUrl: imageUrl,
          permalink: item.permalink || 'https://www.instagram.com/lu.veni/',
          timestamp: item.timestamp || new Date().toISOString(),
        };

        // Only include counts if provided by API (no automatic 0s)
        if (typeof item.like_count === 'number') {
          normalizedPost.likeCount = item.like_count;
        }
        if (typeof item.comments_count === 'number') {
          normalizedPost.commentsCount = item.comments_count;
        }

        normalizedList.push(normalizedPost);
      }

      // Sort posts by timestamp descending
      normalizedList.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

      // Limit to max 6 posts
      const finalPosts = normalizedList.slice(0, 6);

      // Cache result
      cachedNormalizedPosts = finalPosts;
      lastInstagramFetchTime = now;

      return res.json({
        configured: true,
        posts: finalPosts
      });

    } catch (err: any) {
      console.error('Instagram API request failed:', err.name === 'AbortError' ? 'Timeout (10s)' : 'Connection Error');
      if (cachedNormalizedPosts) {
        return res.json({ configured: true, posts: cachedNormalizedPosts, cached: true });
      }
      return res.status(500).json({ configured: true, error: 'Instagram API Fehler', posts: [] });
    }
  };

  app.get('/api/instagram-posts', getInstagramPostsHandler);
  app.get('/api/instagram/posts', getInstagramPostsHandler);

  // API Endpoint: Trigger manual Instagram re-sync
  app.post('/api/instagram/sync', (req, res) => {
    lastInstagramFetchTime = 0; // Reset cache
    res.json({ success: true, message: 'Instagram Sync reset.' });
  });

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
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Luveni Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
