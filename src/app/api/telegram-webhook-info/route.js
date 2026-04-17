import { NextResponse } from 'next/server';

/**
 * Check current Telegram webhook URL (for debugging).
 * Visit: GET /api/telegram-webhook-info
 */
export async function GET() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    return NextResponse.json(
      { ok: false, error: 'TELEGRAM_BOT_TOKEN not set' },
      { status: 500 }
    );
  }
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/getWebhookInfo`);
    const data = await res.json();
    if (!data.ok) {
      return NextResponse.json({ ok: false, error: data.description, telegram: data }, { status: 502 });
    }
    const url = data.result?.url || null;
    return NextResponse.json({
      ok: true,
      webhookUrl: url,
      message: url
        ? 'Webhook is set. Messages to the bot are sent to the backend.'
        : 'Webhook not set. Visit /api/telegram-set-webhook?baseUrl=https://YOUR_DOMAIN to set it.',
    });
  } catch (err) {
    console.error('telegram-webhook-info:', err);
    return NextResponse.json({ ok: false, error: err?.message }, { status: 500 });
  }
}
