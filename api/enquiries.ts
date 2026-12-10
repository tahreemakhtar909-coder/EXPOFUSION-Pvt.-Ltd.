import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

export interface EnquiryInput {
  fullName?: unknown;
  companyName?: unknown;
  email?: unknown;
  phone?: unknown;
  serviceRequired?: unknown;
  projectLocation?: unknown;
  eventName?: unknown;
  boothSize?: unknown;
  projectDetails?: unknown;
  efHpCheck?: unknown;
}

export interface ValidatedEnquiry {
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

export interface EnquiryHandlerResult {
  status: number;
  body: {
    ok: boolean;
    emailSent: boolean;
    message: string;
    code?: string;
    referenceId?: string;
    submittedAt?: string;
    recipientEmail?: string;
    fieldErrors?: Record<string, string>;
  };
}

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status?: (code: number) => VercelResponse;
  json?: (payload: unknown) => void;
}

const DEFAULT_RECIPIENT_EMAIL = 'contacts@expofusion.in';
const DEFAULT_FROM_EMAIL = 'EXPOFUSION Website <noreply@expofusion.in>';
const RESEND_FALLBACK_FROM = 'EXPOFUSION Website <onboarding@resend.dev>';
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 100 * 1024;
const RESEND_TIMEOUT_MS = 14000;

const ipRequestTimestamps = new Map<string, number[]>();

function cleanSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLength);
}

function cleanMultiLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && !/[\r\n]/.test(email);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function checkRateLimit(clientIp: string): boolean {
  const now = Date.now();
  const key = clientIp || 'unknown';

  if (ipRequestTimestamps.size > 500) {
    for (const [storedIp, timestamps] of ipRequestTimestamps.entries()) {
      const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (recent.length === 0) {
        ipRequestTimestamps.delete(storedIp);
      } else {
        ipRequestTimestamps.set(storedIp, recent);
      }
    }
  }

  const existing = (ipRequestTimestamps.get(key) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequestTimestamps.set(key, existing);
    return false;
  }

  existing.push(now);
  ipRequestTimestamps.set(key, existing);
  return true;
}

export function validateEnquiryPayload(payload: EnquiryInput): {
  data?: ValidatedEnquiry;
  fieldErrors?: Record<string, string>;
  isSpamBot?: boolean;
} {
  if (typeof payload.efHpCheck === 'string' && payload.efHpCheck.trim().length > 0) {
    return { isSpamBot: true };
  }

  const fullName = cleanSingleLine(payload.fullName, 120);
  const companyName = cleanSingleLine(payload.companyName, 160);
  const email = cleanSingleLine(payload.email, 160);
  const phone = cleanSingleLine(payload.phone, 40);
  const serviceRequired = cleanSingleLine(payload.serviceRequired, 120);
  const projectLocation = cleanSingleLine(payload.projectLocation, 160);
  const eventName = cleanSingleLine(payload.eventName, 160);
  const boothSize = cleanSingleLine(payload.boothSize, 80);
  const projectDetails = cleanMultiLine(payload.projectDetails, 3000);

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName = 'Please enter your full name.';
  }
  if (companyName.length < 2) {
    fieldErrors.companyName = 'Please enter your company name.';
  }
  if (!isValidEmail(email)) {
    fieldErrors.email = 'Please enter a valid business email address.';
  }
  if (phone.replace(/[^0-9+]/g, '').length < 7) {
    fieldErrors.phone = 'Please enter a valid contact phone number.';
  }
  if (!serviceRequired) {
    fieldErrors.serviceRequired = 'Please select a service or event type.';
  }
  if (projectLocation.length < 2) {
    fieldErrors.projectLocation = 'Please enter the project city or venue.';
  }
  if (projectDetails.length < 10) {
    fieldErrors.projectDetails =
      'Please share a brief overview of your project requirements (min 10 characters).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  const randomCode = crypto.randomInt(1000, 10000);
  const referenceId = `EF-${new Date().getFullYear()}-${randomCode}`;

  return {
    data: {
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
    },
  };
}

function buildEmailContent(enquiry: ValidatedEnquiry): {
  subject: string;
  text: string;
  html: string;
} {
  const subject = `[EXPOFUSION Enquiry ${enquiry.referenceId}] ${enquiry.serviceRequired} — ${enquiry.companyName}`;

  const textLines = [
    'New Project Enquiry Received — EXPOFUSION Website',
    '================================================',
    `Reference ID:      ${enquiry.referenceId}`,
    `Submitted At:      ${enquiry.submittedAt}`,
    '',
    `Full Name:         ${enquiry.fullName}`,
    `Company Name:      ${enquiry.companyName}`,
    `Email Address:     ${enquiry.email}`,
    `Phone Number:      ${enquiry.phone}`,
    `Service Required:  ${enquiry.serviceRequired}`,
    `Project Location:  ${enquiry.projectLocation}`,
    `Event / Show Name: ${enquiry.eventName || 'Not specified'}`,
    `Approx Booth Size: ${enquiry.boothSize || 'Not specified'}`,
    '',
    'Project Details:',
    '----------------',
    enquiry.projectDetails,
  ];

  const rows: Array<[string, string]> = [
    ['Reference ID', enquiry.referenceId],
    ['Full Name', enquiry.fullName],
    ['Company Name', enquiry.companyName],
    ['Email Address', enquiry.email],
    ['Phone Number', enquiry.phone],
    ['Service Required', enquiry.serviceRequired],
    ['Project Location', enquiry.projectLocation],
    ['Event / Exhibition Name', enquiry.eventName || 'Not specified'],
    ['Approximate Booth Size', enquiry.boothSize || 'Not specified'],
    ['Submitted At (UTC)', enquiry.submittedAt],
  ];

  const tableRowsHtml = rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e6dbc8;font-weight:600;color:#042A5A;width:210px;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e6dbc8;color:#1b2c44;vertical-align:top;">${escapeHtml(value)}</td>
      </tr>`
    )
    .join('');

  const safeDetailsHtml = escapeHtml(enquiry.projectDetails).replace(/\n/g, '<br />');

  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#F5EFE4;padding:24px;color:#042A5A;">
    <div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #dfd4c0;">
      <div style="background:#042A5A;padding:20px 24px;color:#FAF6EE;">
        <p style="margin:0;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#DFC9A4;">EXPOFUSION Website Enquiry</p>
        <h1 style="margin:6px 0 0;font-size:20px;font-weight:600;color:#FAF6EE;">New Project Brief (${escapeHtml(enquiry.referenceId)})</h1>
      </div>
      <div style="padding:20px 24px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
          ${tableRowsHtml}
        </table>
        <div style="margin-top:20px;padding:16px;background:#FAF6EE;border:1px solid #e6dbc8;">
          <p style="margin:0 0 8px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#042A5A;">Project Details</p>
          <p style="margin:0;font-size:14px;line-height:1.65;color:#1b2c44;">${safeDetailsHtml}</p>
        </div>
        <p style="margin:18px 0 0;font-size:12px;color:#4f6480;">Reply directly to this email to respond to ${escapeHtml(enquiry.fullName)} (${escapeHtml(enquiry.email)}).</p>
      </div>
    </div>
  </div>`;

  return {
    subject,
    text: textLines.join('\n'),
    html,
  };
}

function readEnv(name: string): string {
  const raw = process.env[name];
  if (typeof raw !== 'string') return '';
  let value = raw.trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1).trim();
  }
  return value;
}

function readResendApiKey(): string {
  return readEnv('RESEND_API_KEY')
    .replace(/^RESEND_API_KEY\s*=\s*/i, '')
    .replace(/^["']|["']$/g, '')
    .replace(/^Bearer\s+/i, '')
    .replace(/[\r\n\s]+/g, '');
}

export function isEmailServiceConfigured(): boolean {
  return Boolean(readResendApiKey());
}

async function postToResendApi(
  apiKey: string,
  fromAddress: string,
  recipientEmail: string,
  enquiry: ValidatedEnquiry,
  content: { subject: string; text: string; html: string }
): Promise<{ ok: boolean; status: number; id?: string; errorMessage?: string }> {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [recipientEmail],
      reply_to: enquiry.email,
      subject: content.subject,
      html: content.html,
      text: content.text,
    }),
    signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
  });

  const payload = (await response.json().catch(() => ({}))) as {
    id?: string;
    message?: string;
    error?: { message?: string };
  };

  if (response.ok && payload.id) {
    return { ok: true, status: response.status, id: payload.id };
  }

  return {
    ok: false,
    status: response.status,
    errorMessage: payload.message || payload.error?.message || `HTTP ${response.status}`,
  };
}

async function sendViaResend(
  enquiry: ValidatedEnquiry,
  recipientEmail: string
): Promise<{ messageId: string; deliveredTo: string }> {
  const apiKey = readResendApiKey();
  const configuredFrom = readEnv('ENQUIRY_FROM_EMAIL');
  const primaryFrom = configuredFrom || DEFAULT_FROM_EMAIL;
  const content = buildEmailContent(enquiry);

  const firstAttempt = await postToResendApi(
    apiKey,
    primaryFrom,
    recipientEmail,
    enquiry,
    content
  );

  if (firstAttempt.ok && firstAttempt.id) {
    return {
      messageId: firstAttempt.id,
      deliveredTo: recipientEmail,
    };
  }

  let latestError = firstAttempt.errorMessage || 'Unknown Resend error';
  const isUnverifiedDomain =
    primaryFrom !== RESEND_FALLBACK_FROM &&
    latestError.toLowerCase().includes('domain is not verified');

  if (isUnverifiedDomain) {
    const fallbackAttempt = await postToResendApi(
      apiKey,
      RESEND_FALLBACK_FROM,
      recipientEmail,
      enquiry,
      content
    );

    if (fallbackAttempt.ok && fallbackAttempt.id) {
      return {
        messageId: fallbackAttempt.id,
        deliveredTo: recipientEmail,
      };
    }

    latestError = fallbackAttempt.errorMessage || latestError;
  }

  throw new Error(`Resend delivery failed: ${latestError}`);
}

export async function processEnquirySubmission(
  rawPayload: unknown,
  clientIp: string
): Promise<EnquiryHandlerResult> {
  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        ok: false,
        emailSent: false,
        code: 'RATE_LIMITED',
        message:
          'Too many enquiry submissions from this device. Please wait a few minutes or email contacts@expofusion.in directly.',
      },
    };
  }

  const payload =
    rawPayload && typeof rawPayload === 'object' && !Array.isArray(rawPayload)
      ? (rawPayload as EnquiryInput)
      : {};

  const validation = validateEnquiryPayload(payload);

  if (validation.isSpamBot) {
    return {
      status: 400,
      body: {
        ok: false,
        emailSent: false,
        code: 'INVALID_SUBMISSION',
        message: 'Unable to process this submission. Please email contacts@expofusion.in directly.',
      },
    };
  }

  if (validation.fieldErrors || !validation.data) {
    return {
      status: 400,
      body: {
        ok: false,
        emailSent: false,
        code: 'VALIDATION_ERROR',
        message: 'Please review the highlighted fields and try again.',
        fieldErrors: validation.fieldErrors,
      },
    };
  }

  const recipientEmail = readEnv('ENQUIRY_TO_EMAIL') || DEFAULT_RECIPIENT_EMAIL;

  if (!isEmailServiceConfigured()) {
    console.warn(
      'Enquiry email rejected: RESEND_API_KEY is missing from server environment variables.'
    );
    return {
      status: 503,
      body: {
        ok: false,
        emailSent: false,
        code: 'EMAIL_NOT_CONFIGURED',
        message: `Email delivery is not configured on the server yet. Please contact us directly at ${recipientEmail} while RESEND_API_KEY is being configured.`,
      },
    };
  }

  try {
    const delivery = await sendViaResend(validation.data, recipientEmail);

    return {
      status: 201,
      body: {
        ok: true,
        emailSent: true,
        referenceId: validation.data.referenceId,
        submittedAt: validation.data.submittedAt,
        recipientEmail: delivery.deliveredTo,
        message: 'Your project brief has been sent to our EXPOFUSION project desk.',
      },
    };
  } catch (error) {
    const errText = error instanceof Error ? error.message : String(error);
    const lowerErr = errText.toLowerCase();
    const isInvalidApiKey =
      lowerErr.includes('api key is invalid') ||
      lowerErr.includes('invalid api key') ||
      lowerErr.includes('http 401');
    const needsDomainVerification =
      lowerErr.includes('domain is not verified') ||
      lowerErr.includes('only send testing emails to your own email address');

    console.warn('Enquiry email delivery failed:', errText);

    return {
      status: 502,
      body: {
        ok: false,
        emailSent: false,
        code: isInvalidApiKey
          ? 'EMAIL_AUTH_FAILED'
          : needsDomainVerification
            ? 'SENDER_DOMAIN_UNVERIFIED'
            : 'EMAIL_DELIVERY_FAILED',
        message: isInvalidApiKey
          ? `Email service authentication failed on the server. Please verify RESEND_API_KEY in Vercel Environment Variables or email ${recipientEmail} directly.`
          : needsDomainVerification
            ? `Email delivery to ${recipientEmail} requires verifying the expofusion.in domain in Resend. Please try again shortly or email ${recipientEmail} directly.`
            : `We could not send your enquiry email right now. Please try again shortly or email ${recipientEmail} directly.`,
      },
    };
  }
}

function sendJson(res: VercelResponse, statusCode: number, payload: unknown): void {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (typeof res.status === 'function') {
    const statusRes = res.status(statusCode);
    if (typeof statusRes.json === 'function') {
      statusRes.json(payload);
      return;
    }
  }
  res.statusCode = statusCode;
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: VercelRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return req.body.trim() ? JSON.parse(req.body) : {};
    }
    if (Buffer.isBuffer(req.body)) {
      const str = req.body.toString('utf8').trim();
      return str ? JSON.parse(str) : {};
    }
    return req.body;
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    req.on('data', (chunk: Buffer | string) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', (err) => reject(err));
  });
}

function extractClientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length > 0) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'GET') {
    const recipientEmail = readEnv('ENQUIRY_TO_EMAIL') || DEFAULT_RECIPIENT_EMAIL;
    const resendConfigured = isEmailServiceConfigured();
    sendJson(res, 200, {
      ok: true,
      service: 'EXPOFUSION Project Desk',
      recipientEmail,
      email: recipientEmail,
      resendConfigured,
      emailConfigured: resendConfigured,
    });
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, GET');
    sendJson(res, 405, {
      ok: false,
      emailSent: false,
      code: 'METHOD_NOT_ALLOWED',
      message: 'Method not allowed. Use POST to submit an enquiry.',
    });
    return;
  }

  let parsedBody: unknown;
  try {
    parsedBody = await readJsonBody(req);
  } catch (err) {
    const isTooLarge = err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE';
    sendJson(res, isTooLarge ? 413 : 400, {
      ok: false,
      emailSent: false,
      code: isTooLarge ? 'PAYLOAD_TOO_LARGE' : 'INVALID_JSON',
      message: isTooLarge
        ? 'Your submission is too large. Please shorten your project details and try again.'
        : 'Invalid request format. Please reload the page and try again.',
    });
    return;
  }

  const clientIp = extractClientIp(req);
  const result = await processEnquirySubmission(parsedBody, clientIp);
  sendJson(res, result.status, result.body);
}
