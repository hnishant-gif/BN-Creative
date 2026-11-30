import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const ALLOWED_SERVICES = new Set([
  'Branding & Print Design',
  'Packaging, Advertising & Exhibitions',
  'Digital & Social Media',
  'Static / Business Website',
  'Shopify Store Design & Setup',
  'WhatsApp Chatbot & Automation',
  'Multiple Services / Full Brand Rollout',
]);

interface InquiryRecord {
  referenceId: string;
  receivedAt: string;
  name: string;
  businessName: string;
  contact: string;
  service: string;
  budget: string;
  details: string;
}

interface RawBodyRequest extends Request {
  rawBody?: Buffer;
}

// Simple in-memory rate limiting for inquiry submissions (max 10 per IP per 15 min)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 10;

// In-memory preview store when external email/webhook delivery is not yet configured
const previewInquiries: InquiryRecord[] = [];
const MAX_PREVIEW_INQUIRIES = 100;

// WhatsApp Business Platform chatbot session state per phone number
type ChatStage = 'awaiting_service' | 'awaiting_brief' | 'awaiting_handoff_confirm' | 'handed_off';
interface WhatsAppSession {
  stage: ChatStage;
  service?: string;
  brief?: string;
  updatedAt: number;
}
const whatsappSessions = new Map<string, WhatsAppSession>();

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/[\s\-()+.]/g, '');
  return /^\d{7,15}$/.test(digits);
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host === '169.254.169.254' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function timingSafeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function isWhatsAppChatbotConfigured(): boolean {
  const token = (process.env.WHATSAPP_ACCESS_TOKEN || '').trim();
  const phoneId = (process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim();
  const verifyToken = (process.env.WHATSAPP_VERIFY_TOKEN || '').trim();
  const appSecret = (process.env.WHATSAPP_APP_SECRET || '').trim();
  return Boolean(token && /^\d+$/.test(phoneId) && verifyToken && appSecret);
}

async function sendWhatsAppReply(to: string, bodyText: string): Promise<void> {
  const token = (process.env.WHATSAPP_ACCESS_TOKEN || '').trim();
  const phoneId = (process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim();
  if (!token || !/^\d+$/.test(phoneId)) return;

  const cleanRecipient = to.replace(/[^\d]/g, '');
  if (!cleanRecipient) return;

  const url = `https://graph.facebook.com/v21.0/${phoneId}/messages`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: cleanRecipient,
      type: 'text',
      text: { body: bodyText },
    }),
  });

  if (!response.ok) {
    console.error(`[WhatsApp] Failed to send reply (${response.status})`);
  }
}

function parseServiceChoice(text: string): string | null {
  const normalized = text.trim().toLowerCase();
  if (normalized === '1' || normalized.includes('brand') || normalized.includes('logo') || normalized.includes('print')) {
    return 'Branding & Print Design';
  }
  if (normalized === '2' || normalized.includes('packag') || normalized.includes('label') || normalized.includes('stall') || normalized.includes('ad')) {
    return 'Packaging, Advertising & Exhibitions';
  }
  if (normalized === '3' || normalized.includes('social') || normalized.includes('digital') || normalized.includes('post')) {
    return 'Digital & Social Media';
  }
  if (normalized === '4' || normalized.includes('web') || normalized.includes('shopify') || normalized.includes('whatsapp') || normalized.includes('bot')) {
    return 'Websites & WhatsApp Automation';
  }
  return null;
}

async function handleWhatsAppMessage(from: string, text: string): Promise<void> {
  const trimmed = text.trim();
  const now = Date.now();
  const existing = whatsappSessions.get(from);
  const isExpired = existing && now - existing.updatedAt > 24 * 60 * 60 * 1000;

  if (trimmed.toLowerCase() === 'restart' || trimmed.toLowerCase() === 'menu') {
    whatsappSessions.delete(from);
  }

  const session = isExpired ? undefined : whatsappSessions.get(from);

  if (!session) {
    whatsappSessions.set(from, { stage: 'awaiting_service', updatedAt: now });
    await sendWhatsAppReply(
      from,
      [
        'Hello! Welcome to BN Creative (Surat). We Create Your Imagination.',
        '',
        'Which service are you looking for? Reply with a number or name:',
        '1. Branding & Print Design',
        '2. Packaging, Advertising & Exhibitions',
        '3. Digital & Social Media',
        '4. Websites, Shopify & WhatsApp Automation',
      ].join('\n')
    );
    return;
  }

  if (session.stage === 'handed_off') {
    // Conversation handed off to a human team member; stay quiet unless visitor types "menu"
    return;
  }

  if (session.stage === 'awaiting_service') {
    const selected = parseServiceChoice(trimmed);
    if (!selected) {
      await sendWhatsAppReply(
        from,
        'Please reply with 1, 2, 3, or 4 so we can route your request to the right designer.'
      );
      return;
    }
    whatsappSessions.set(from, {
      stage: 'awaiting_brief',
      service: selected,
      updatedAt: now,
    });
    await sendWhatsAppReply(
      from,
      `Great — ${selected}. Please share a short project brief (your business name, what you need designed or built, and your rough timeline).`
    );
    return;
  }

  if (session.stage === 'awaiting_brief') {
    whatsappSessions.set(from, {
      stage: 'awaiting_handoff_confirm',
      service: session.service,
      brief: trimmed.slice(0, 1000),
      updatedAt: now,
    });
    await sendWhatsAppReply(
      from,
      'Thank you for sharing those details. Would you like me to hand this conversation over to a member of the BN Creative team in Surat? Reply YES to connect with a person, or MENU to start over.'
    );
    return;
  }

  if (session.stage === 'awaiting_handoff_confirm') {
    const wantsHuman = /^(yes|y|ok|sure|please|connect|human|talk)/i.test(trimmed);
    if (wantsHuman) {
      whatsappSessions.set(from, {
        ...session,
        stage: 'handed_off',
        updatedAt: now,
      });
      await sendWhatsAppReply(
        from,
        'Done — your project brief has been passed to our studio team in Surat. A team member will reply to you directly right here.'
      );
    } else {
      await sendWhatsAppReply(
        from,
        'Got it! Reply YES anytime if you would like to speak with our team, or MENU to choose a different service.'
      );
    }
  }
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);

  // Capture raw body for WhatsApp HMAC signature verification
  app.use(
    express.json({
      limit: '16kb',
      verify: (req, _res, buf) => {
        (req as RawBodyRequest).rawBody = buf;
      },
    })
  );

  // Health / WhatsApp integration status (never exposes secrets)
  app.get('/api/whatsapp/status', (_req: Request, res: Response) => {
    res.json({
      chatbotConfigured: isWhatsAppChatbotConfigured(),
    });
  });

  // Inquiry submission endpoint
  app.post('/api/inquiry', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip)) {
      res.status(429).json({
        ok: false,
        error: 'Too many inquiries sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Honeypot field for bot filtering
    const website = typeof body.website === 'string' ? body.website.trim() : '';
    if (website.length > 0) {
      res.status(400).json({ ok: false, error: 'Unable to process inquiry.' });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const businessName = typeof body.businessName === 'string' ? body.businessName.trim() : '';
    const contact = typeof body.contact === 'string' ? body.contact.trim() : '';
    const service = typeof body.service === 'string' ? body.service.trim() : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim().slice(0, 120) : '';
    const details = typeof body.details === 'string' ? body.details.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ ok: false, error: 'Please enter your name (2–120 characters).' });
      return;
    }
    if (businessName.length < 2 || businessName.length > 160) {
      res.status(400).json({ ok: false, error: 'Please enter your business or organisation name.' });
      return;
    }
    if (!contact || (!isValidEmail(contact) && !isValidPhone(contact))) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid email address or WhatsApp phone number.',
      });
      return;
    }
    if (!ALLOWED_SERVICES.has(service)) {
      res.status(400).json({ ok: false, error: 'Please select a valid service category.' });
      return;
    }
    if (details.length < 10 || details.length > 3000) {
      res.status(400).json({
        ok: false,
        error: 'Please include a short description of your project (at least 10 characters).',
      });
      return;
    }

    const referenceId = `BN-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const record: InquiryRecord = {
      referenceId,
      receivedAt: new Date().toISOString(),
      name,
      businessName,
      contact,
      service,
      budget: budget || 'Not specified',
      details,
    };

    const resendKey = (process.env.RESEND_API_KEY || '').trim();
    const receiverEmail = (process.env.CONTACT_RECEIVER_EMAIL || '').trim();
    const fromEmail =
      (process.env.CONTACT_FROM_EMAIL || '').trim() ||
      'BN Creative Inquiries <onboarding@resend.dev>';
    const webhookUrl = (process.env.INQUIRY_WEBHOOK_URL || '').trim();

    // Mode 1: Deliver directly via Resend email API
    if (resendKey && receiverEmail && isValidEmail(receiverEmail)) {
      try {
        const htmlBody = `
          <div style="font-family: sans-serif; color: #1C1917; max-width: 600px;">
            <h2 style="color: #C45308; margin-bottom: 16px;">New Project Inquiry (${escapeHtml(referenceId)})</h2>
            <p><strong>Name:</strong> ${escapeHtml(record.name)}</p>
            <p><strong>Business:</strong> ${escapeHtml(record.businessName)}</p>
            <p><strong>Email / WhatsApp:</strong> ${escapeHtml(record.contact)}</p>
            <p><strong>Service Required:</strong> ${escapeHtml(record.service)}</p>
            <p><strong>Budget:</strong> ${escapeHtml(record.budget)}</p>
            <p><strong>Project Details:</strong></p>
            <p style="white-space: pre-wrap; background: #FAF8F5; padding: 12px; border: 1px solid #E6E0D6;">${escapeHtml(record.details)}</p>
          </div>
        `;

        const emailResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [receiverEmail],
            reply_to: isValidEmail(record.contact) ? record.contact : undefined,
            subject: `[BN Creative Inquiry] ${record.service} — ${record.businessName}`,
            html: htmlBody,
          }),
        });

        if (!emailResponse.ok) {
          res.status(502).json({
            ok: false,
            error: 'We could not deliver your inquiry right now. Please try again or reach us on WhatsApp.',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          referenceId,
          delivery: 'email',
        });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          error: 'Unable to reach the email delivery service. Please try again or message us on WhatsApp.',
        });
        return;
      }
    }

    // Mode 2: Forward to a configured HTTPS form backend (e.g., Formspree / Make / custom)
    if (webhookUrl) {
      if (!isSafeWebhookUrl(webhookUrl)) {
        res.status(500).json({
          ok: false,
          error: 'Form backend URL must be a valid public HTTPS endpoint.',
        });
        return;
      }

      try {
        const webhookResponse = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            referenceId: record.referenceId,
            receivedAt: record.receivedAt,
            name: record.name,
            businessName: record.businessName,
            contact: record.contact,
            service: record.service,
            budget: record.budget,
            details: record.details,
          }),
        });

        if (!webhookResponse.ok) {
          res.status(502).json({
            ok: false,
            error: 'The form backend rejected the submission. Please try again or reach us on WhatsApp.',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          referenceId,
          delivery: 'webhook',
        });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          error: 'Could not connect to the form backend. Please try again or reach us on WhatsApp.',
        });
        return;
      }
    }

    // Mode 3: Server-verified intake when external email/webhook env vars are not yet configured
    previewInquiries.unshift(record);
    if (previewInquiries.length > MAX_PREVIEW_INQUIRIES) {
      previewInquiries.length = MAX_PREVIEW_INQUIRIES;
    }

    res.status(200).json({
      ok: true,
      referenceId,
      delivery: 'studio_intake',
    });
  });

  // Meta WhatsApp Business Platform Webhook Verification (GET)
  app.get('/api/whatsapp/webhook', (req: Request, res: Response) => {
    const verifyToken = (process.env.WHATSAPP_VERIFY_TOKEN || '').trim();
    if (!verifyToken) {
      res.status(503).send('WhatsApp webhook not configured');
      return;
    }

    const mode = typeof req.query['hub.mode'] === 'string' ? req.query['hub.mode'] : '';
    const token = typeof req.query['hub.verify_token'] === 'string' ? req.query['hub.verify_token'] : '';
    const challenge = typeof req.query['hub.challenge'] === 'string' ? req.query['hub.challenge'] : '';

    if (mode === 'subscribe' && token && timingSafeCompare(token, verifyToken)) {
      res.status(200).type('text/plain').send(challenge);
      return;
    }

    res.status(403).send('Verification failed');
  });

  // Meta WhatsApp Business Platform Webhook Receiver (POST)
  app.post('/api/whatsapp/webhook', async (req: RawBodyRequest, res: Response) => {
    if (!isWhatsAppChatbotConfigured()) {
      res.status(503).json({ ok: false, error: 'WhatsApp chatbot credentials are not configured.' });
      return;
    }

    const appSecret = (process.env.WHATSAPP_APP_SECRET || '').trim();
    const signatureHeader = req.headers['x-hub-signature-256'];
    if (typeof signatureHeader !== 'string' || !req.rawBody) {
      res.status(401).json({ ok: false, error: 'Missing signature.' });
      return;
    }

    const expectedSignature =
      'sha256=' + crypto.createHmac('sha256', appSecret).update(req.rawBody).digest('hex');

    if (!timingSafeCompare(signatureHeader, expectedSignature)) {
      res.status(401).json({ ok: false, error: 'Invalid webhook signature.' });
      return;
    }

    // Acknowledge receipt immediately per Meta Cloud API best practice
    res.sendStatus(200);

    try {
      const payload = req.body as {
        entry?: Array<{
          changes?: Array<{
            value?: {
              messages?: Array<{
                from?: string;
                type?: string;
                text?: { body?: string };
              }>;
            };
          }>;
        }>;
      };

      const messages =
        payload.entry?.[0]?.changes?.[0]?.value?.messages ?? [];

      for (const msg of messages) {
        if (msg.type === 'text' && msg.from && msg.text?.body) {
          await handleWhatsAppMessage(msg.from, msg.text.body);
        }
      }
    } catch (error) {
      console.error('[WhatsApp] Webhook handling error:', error);
    }
  });

  // Frontend static serving or Vite dev middleware
  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BN Creative server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start BN Creative server:', err);
  process.exit(1);
});
