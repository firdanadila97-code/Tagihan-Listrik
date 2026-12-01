import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DEFAULT_N8N_WEBHOOK_URL =
  'https://automation-n8n.wvzy0c.easypanel.host/webhook/5445ee17-f4ff-42bb-835c-850aa8f4cc3f';

interface ClientChatMessage {
  role: 'user' | 'model';
  text: string;
}

function getValidatedWebhookUrl(): string {
  const raw = (process.env.N8N_WEBHOOK_URL || DEFAULT_N8N_WEBHOOK_URL).trim();
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error('INVALID_WEBHOOK_URL');
  }

  if (parsed.protocol !== 'https:') {
    throw new Error('INVALID_WEBHOOK_PROTOCOL');
  }

  const host = parsed.hostname.toLowerCase();
  const blockedHostPatterns = [
    /^localhost$/,
    /^127\./,
    /^10\./,
    /^192\.168\./,
    /^169\.254\./,
    /^172\.(1[6-9]|2\d|3[0-1])\./,
    /^0\.0\.0\.0$/,
    /^\[::1\]$/,
  ];
  if (blockedHostPatterns.some((pattern) => pattern.test(host))) {
    throw new Error('BLOCKED_WEBHOOK_HOST');
  }

  return parsed.toString();
}

function validateHistory(raw: unknown): ClientChatMessage[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: ClientChatMessage[] = [];
  for (const item of raw.slice(-16)) {
    if (
      item &&
      typeof item === 'object' &&
      'role' in item &&
      'text' in item &&
      (item.role === 'user' || item.role === 'model') &&
      typeof item.text === 'string' &&
      item.text.trim().length > 0
    ) {
      cleaned.push({
        role: item.role,
        text: item.text.trim().slice(0, 2000),
      });
    }
  }
  return cleaned;
}

function validateSessionId(raw: unknown): string {
  if (typeof raw === 'string') {
    const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
    if (cleaned.length >= 4) {
      return cleaned;
    }
  }
  return `ecovolt-${crypto.randomUUID()}`;
}

function extractN8nReply(payload: unknown, depth = 0): string | null {
  if (depth > 5 || payload === null || payload === undefined) return null;

  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const found = extractN8nReply(item, depth + 1);
      if (found) return found;
    }
    return null;
  }

  if (typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    const preferredKeys = [
      'output',
      'reply',
      'response',
      'answer',
      'text',
      'message',
      'content',
      'result',
      'chatOutput',
      'json',
      'data',
    ];

    for (const key of preferredKeys) {
      if (key in record) {
        const found = extractN8nReply(record[key], depth + 1);
        if (found) return found;
      }
    }

    for (const value of Object.values(record)) {
      if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
      }
    }
  }

  return null;
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const rawMessage = req.body?.message;
    if (typeof rawMessage !== 'string' || rawMessage.trim().length === 0) {
      res.status(400).json({
        error: 'Pesan tidak boleh kosong.',
      });
      return;
    }

    const userMessage = rawMessage.trim().slice(0, 1500);
    const history = validateHistory(req.body?.history);
    const sessionId = validateSessionId(req.body?.sessionId);

    let webhookUrl: string;
    try {
      webhookUrl = getValidatedWebhookUrl();
    } catch {
      res.status(500).json({
        error: 'Konfigurasi alamat webhook n8n di server tidak valid.',
      });
      return;
    }

    // Set up SSE headers compatible with EcoChatbot client
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const upstreamResponse = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain, */*',
        },
        body: JSON.stringify({
          message: userMessage,
          chatInput: userMessage,
          text: userMessage,
          sessionId,
          history,
          source: 'ecovolt-indonesia',
          timestamp: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(30_000),
      });

      const contentType = upstreamResponse.headers.get('content-type') || '';
      const rawBody = await upstreamResponse.text();

      if (!upstreamResponse.ok) {
        let friendlyError = `Webhook n8n mengembalikan status ${upstreamResponse.status}.`;
        if (
          upstreamResponse.status === 404 &&
          webhookUrl.includes('/webhook-test/')
        ) {
          friendlyError =
            'Webhook n8n mode test belum aktif. Klik "Execute workflow" / "Listen for test event" di n8n terlebih dahulu, atau gunakan URL webhook produksi.';
        } else if (upstreamResponse.status === 401 || upstreamResponse.status === 403) {
          friendlyError =
            'Akses ke webhook n8n ditolak. Periksa pengaturan autentikasi webhook di n8n.';
        }
        sendEvent({ type: 'error', error: friendlyError });
        res.end();
        return;
      }

      let replyText: string | null = null;
      if (rawBody.trim().length > 0) {
        if (contentType.includes('application/json') || rawBody.trim().startsWith('{') || rawBody.trim().startsWith('[')) {
          try {
            const parsedJson: unknown = JSON.parse(rawBody);
            replyText = extractN8nReply(parsedJson);
          } catch {
            replyText = rawBody.trim();
          }
        } else {
          replyText = rawBody.trim();
        }
      }

      if (!replyText) {
        replyText =
          'Pesan Anda telah diterima oleh workflow n8n, namun belum ada teks balasan yang dikembalikan oleh node Respond to Webhook.';
      }

      sendEvent({ type: 'chunk', text: replyText });
      sendEvent({ type: 'done' });
      res.end();
    } catch (err: unknown) {
      let friendlyMessage =
        'Gagal terhubung ke webhook n8n. Periksa apakah server n8n aktif dan dapat diakses.';
      if (err instanceof Error && err.name === 'TimeoutError') {
        friendlyMessage =
          'Waktu tunggu balasan dari workflow n8n habis (melebihi 30 detik). Silakan coba lagi.';
      }
      sendEvent({ type: 'error', error: friendlyMessage });
      res.end();
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EcoVolt Indonesia server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
