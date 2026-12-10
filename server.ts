import 'dotenv/config';
import express from 'express';
import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const TMP_ENQUIRIES_FILE = path.join(os.tmpdir(), 'expofusion-enquiries.json');

interface EnquiryPayload {
  fullName?: unknown;
  companyName?: unknown;
  email?: unknown;
  phone?: unknown;
  serviceRequired?: unknown;
  projectLocation?: unknown;
  eventName?: unknown;
  boothSize?: unknown;
  projectDetails?: unknown;
}

interface StoredEnquiry {
  referenceId: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  projectLocation: string;
  eventName: string;
  boothSize: string;
  projectDetails: string;
  submittedAt: string;
}

const memoryEnquiries: StoredEnquiry[] = [];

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

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function appendEnquiryToFile(filePath: string, record: StoredEnquiry): Promise<void> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  let existing: StoredEnquiry[] = [];
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.push(record);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf-8');
}

async function persistEnquiry(record: StoredEnquiry): Promise<void> {
  try {
    await appendEnquiryToFile(ENQUIRIES_FILE, record);
    return;
  } catch {
    // Fallback to temp directory if app directory is read-only in production.
  }

  try {
    await appendEnquiryToFile(TMP_ENQUIRIES_FILE, record);
    return;
  } catch {
    memoryEnquiries.push(record);
  }
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_req, res) => {
    res.status(200).json({ ok: true });
  });

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ ok: true });
  });

  app.get('/api/enquiries/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'EXPOFUSION Project Desk',
      email: 'contacts@expofusion.in',
    });
  });

  app.post('/api/enquiries', async (req, res) => {
    try {
      const body = (req.body || {}) as EnquiryPayload;

      const fullName = cleanString(body.fullName, 120);
      const companyName = cleanString(body.companyName, 160);
      const email = cleanString(body.email, 160);
      const phone = cleanString(body.phone, 40);
      const serviceRequired = cleanString(body.serviceRequired, 120);
      const projectLocation = cleanString(body.projectLocation, 160);
      const eventName = cleanString(body.eventName, 160);
      const boothSize = cleanString(body.boothSize, 80);
      const projectDetails = cleanString(body.projectDetails, 3000);

      const fieldErrors: Record<string, string> = {};

      if (fullName.length < 2) fieldErrors.fullName = 'Please enter your full name.';
      if (companyName.length < 2) fieldErrors.companyName = 'Please enter your company name.';
      if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid business email address.';
      if (phone.replace(/[^0-9+]/g, '').length < 7) {
        fieldErrors.phone = 'Please enter a valid contact phone number.';
      }
      if (!serviceRequired) fieldErrors.serviceRequired = 'Please select a service.';
      if (projectLocation.length < 2) {
        fieldErrors.projectLocation = 'Please enter the project city or venue.';
      }
      if (projectDetails.length < 10) {
        fieldErrors.projectDetails = 'Please share a brief overview of your project requirements.';
      }

      if (Object.keys(fieldErrors).length > 0) {
        res.status(400).json({
          ok: false,
          message: 'Please review the highlighted fields and try again.',
          fieldErrors,
        });
        return;
      }

      const randomCode = Math.floor(1000 + Math.random() * 9000);
      const referenceId = `EF-${new Date().getFullYear()}-${randomCode}`;
      const record: StoredEnquiry = {
        referenceId,
        fullName,
        companyName,
        email,
        phone,
        serviceRequired,
        projectLocation,
        eventName,
        boothSize,
        projectDetails,
        submittedAt: new Date().toISOString(),
      };

      await persistEnquiry(record);

      res.status(201).json({
        ok: true,
        referenceId,
        submittedAt: record.submittedAt,
        recipientEmail: 'contacts@expofusion.in',
        message: 'Your project brief has been logged with our project desk.',
      });
    } catch (error) {
      console.error('Failed to process enquiry:', error);
      res.status(500).json({
        ok: false,
        message: 'Unable to submit your enquiry right now. Please email contacts@expofusion.in directly.',
      });
    }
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
