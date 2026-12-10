import 'dotenv/config';
import express from 'express';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isEmailServiceConfigured, processEnquirySubmission } from './api/enquiries.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolvePort(): number {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--port' || arg === '-p') {
      const next = Number(args[i + 1]);
      if (Number.isInteger(next) && next > 0) return next;
    } else if (arg.startsWith('--port=')) {
      const parsed = Number(arg.slice('--port='.length));
      if (Number.isInteger(parsed) && parsed > 0) return parsed;
    }
  }
  const envPort = Number(process.env.PORT);
  if (Number.isInteger(envPort) && envPort > 0) return envPort;
  return 3000;
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  app.get('/health', (_req, res) => {
    res.status(200).json({ ok: true });
  });

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ ok: true });
  });

  const enquiryHealthHandler = (_req: express.Request, res: express.Response) => {
    const recipientEmail = process.env.ENQUIRY_TO_EMAIL || 'contacts@expofusion.in';
    const resendConfigured = isEmailServiceConfigured();
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      service: 'EXPOFUSION Project Desk',
      recipientEmail,
      email: recipientEmail,
      resendConfigured,
      emailConfigured: resendConfigured,
    });
  };

  app.get('/api/enquiries', enquiryHealthHandler);
  app.get('/api/enquiries/health', enquiryHealthHandler);

  app.post('/api/enquiries', async (req, res) => {
    const forwarded = req.headers['x-forwarded-for'];
    const clientIp =
      typeof forwarded === 'string' && forwarded.length > 0
        ? forwarded.split(',')[0].trim()
        : req.ip || req.socket.remoteAddress || 'unknown';

    const result = await processEnquirySubmission(req.body, clientIp);
    res.setHeader('Cache-Control', 'no-store');
    res.status(result.status).json(result.body);
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, message: 'API endpoint not found.' });
  });

  const publicDir = path.resolve(__dirname, 'public');
  const distDir = path.resolve(__dirname, 'dist');
  const distIndexFile = path.join(distDir, 'index.html');
  const hasDistBuild = existsSync(distIndexFile);
  const isStartScript = process.env.npm_lifecycle_event === 'start';
  const isDevScript = process.env.npm_lifecycle_event === 'dev';
  const isDevMode = isDevScript
    ? true
    : isStartScript && hasDistBuild
      ? false
      : process.env.NODE_ENV === 'development' ||
        (!hasDistBuild && process.env.NODE_ENV !== 'production');

  const serveSeoFile = (fileName: string, contentType: string) => (_req: express.Request, res: express.Response) => {
    const targetFile = isDevMode
      ? path.join(publicDir, fileName)
      : existsSync(path.join(distDir, fileName))
        ? path.join(distDir, fileName)
        : path.join(publicDir, fileName);

    res.type(contentType);
    res.sendFile(targetFile, (err) => {
      if (err && !res.headersSent) {
        res.status(404).send('Not found');
      }
    });
  };

  app.get('/robots.txt', serveSeoFile('robots.txt', 'text/plain; charset=utf-8'));
  app.get('/sitemap.xml', serveSeoFile('sitemap.xml', 'application/xml; charset=utf-8'));

  if (isDevMode) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      express.static(distDir, {
        index: 'index.html',
        maxAge: '1h',
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.sendFile(distIndexFile, (err) => {
        if (err && !res.headersSent) {
          console.error('Failed to serve index.html:', err);
          res.status(500).send('Unable to load application.');
        }
      });
    });
  }

  const primaryPort = resolvePort();
  const startListening = (port: number, allowFallbackTo3000: boolean) => {
    const server = app.listen(port, '0.0.0.0', () => {
      console.log(`EXPOFUSION server listening on http://0.0.0.0:${port}`);
    });

    server.on('error', (error: NodeJS.ErrnoException) => {
      if (error.code === 'EADDRINUSE' && allowFallbackTo3000 && port !== 3000) {
        console.warn(`Port ${port} is already in use; falling back to port 3000.`);
        startListening(3000, false);
        return;
      }
      console.error('Failed to bind EXPOFUSION server:', error);
      process.exit(1);
    });
  };

  startListening(primaryPort, true);
}

createApp().catch((error) => {
  console.error('Fatal server startup error:', error);
  process.exit(1);
});
