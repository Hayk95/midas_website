import { NextResponse } from 'next/server';

/**
 * One-time setup: set Telegram webhook so the bot receives messages.
 * Visit: GET /api/telegram-set-webhook?baseUrl=https://YOUR_PUBLIC_DOMAIN
 * Example: https://yoursite.com/api/telegram-set-webhook?baseUrl=https://yoursite.com
 * Local dev: use ngrok, then baseUrl=https://xxx.ngrok.io
 *
 * Telegram will then POST updates to: baseUrl/api/telegram-webhook
 */
export async function GET(request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    return NextResponse.json(
      { ok: false, error: 'TELEGRAM_BOT_TOKEN not set in .env' },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(request.url);
  const baseUrl = searchParams.get('baseUrl')?.trim();
  if (!baseUrl) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Missing baseUrl',
        usage: 'GET /api/telegram-set-webhook?baseUrl=https://YOUR_PUBLIC_DOMAIN',
        example: 'https://yoursite.com/api/telegram-set-webhook?baseUrl=https://yoursite.com',
      },
      { status: 400 }
    );
  }

  const webhookUrl = `${baseUrl.replace(/\/$/, '')}/api/telegram-webhook`;
  const setWebhookUrl = `https://api.telegram.org/bot${token}/setWebhook?url=${encodeURIComponent(webhookUrl)}`;

  try {
    const res = await fetch(setWebhookUrl);
    const data = await res.json();
    if (!data.ok) {
      return NextResponse.json(
        { ok: false, error: data.description || 'Telegram setWebhook failed', telegram: data },
        { status: 502 }
      );
    }
    return NextResponse.json({
      ok: true,
      message: 'Webhook set. Telegram will now POST updates to this backend.',
      webhookUrl,
      getWebhookInfo: `${baseUrl.replace(/\/$/, '')}/api/telegram-webhook-info`,
    });
  } catch (err) {
    console.error('telegram-set-webhook:', err);
    return NextResponse.json(
      { ok: false, error: err?.message || 'Failed to set webhook' },
      { status: 500 }
    );
  }
}
