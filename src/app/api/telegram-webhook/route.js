import { NextResponse } from 'next/server';

/**
 * Parse price from text: "500", "$500", "500.00"
 */
function parsePriceOnly(text) {
  if (!text || typeof text !== 'string') return null;
  const trimmed = text.trim().replace(/^[$€£,]/, '').replace(/,/g, '');
  const price = parseFloat(trimmed);
  if (isNaN(price) || price < 0) return null;
  return price;
}

/**
 * Extract quote ID from bot's "New quote" message (e.g. "📋 ID: abc123" or "ID: abc123")
 * Handles emoji and newlines in the message.
 */
function extractQuoteIdFromReply(replyText) {
  if (!replyText || typeof replyText !== 'string') return null;
  const match = replyText.match(/ID:\s*([A-Za-z0-9_-]+)/);
  return match ? match[1].trim() : null;
}

/**
 * Parse message for "quoteId price" or "quoteId $500" or "/price quoteId 500".
 * Returns { quoteId, price } or null.
 */
function parsePriceMessage(text) {
  if (!text || typeof text !== 'string') return null;
  const trimmed = text.trim();
  let parts = trimmed.split(/\s+/);
  if (parts[0] === '/price') parts = parts.slice(1);
  if (parts.length < 2) return null;
  const quoteId = parts[0];
  const priceStr = parts[1].replace(/^[$€£,]/, '').replace(/,/g, '');
  const price = parseFloat(priceStr);
  if (!quoteId || isNaN(price) || price < 0) return null;
  return { quoteId, price };
}

/**
 * GET: Verify endpoint is reachable (e.g. open in browser after deploy).
 * POST: Telegram sends updates here when someone messages the bot – only works after setWebhook.
 */
export async function GET() {
  return new Response(
    'Telegram webhook endpoint. POST only from Telegram. Set webhook: GET /api/telegram-set-webhook?baseUrl=https://YOUR_DOMAIN',
    { status: 200, headers: { 'Content-Type': 'text/plain' } }
  );
}

/**
 * Telegram sends POST to this URL when someone messages the bot.
 * Agent can set price in two ways:
 * 1. Reply to the "New quote" message with just the price (e.g. "500" or "$500")
 * 2. Send: QUOTE_ID PRICE (e.g. "abc123 500") or /price abc123 500
 * Profile listens in real time, so the user sees the price immediately.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const message = body?.message ?? body?.edited_message;
    if (!message?.text) {
      return NextResponse.json({ ok: true });
    }
    const text = message.text.trim();
    let quoteId = null;
    let price = null;

    // Method 1: Reply to bot's quote message with just price (e.g. "500")
    const replyTo = message.reply_to_message;
    if (replyTo?.text) {
      quoteId = extractQuoteIdFromReply(replyTo.text);
      price = parsePriceOnly(text);
    }

    // Method 2: Single message "quoteId price" or "/price quoteId price"
    if (!quoteId || price == null) {
      const parsed = parsePriceMessage(message.text);
      if (parsed) {
        quoteId = parsed.quoteId;
        price = parsed.price;
      }
    }

    if (!quoteId || price == null) {
      console.log('telegram-webhook: no quoteId or price parsed, text=', text?.slice(0, 80));
      return NextResponse.json({ ok: true });
    }

    console.log('telegram-webhook: updating price quoteId=', quoteId, 'price=', price);
    const apiBase = (process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_SOCKET_URL || '').replace(/\/$/, '');
    if (apiBase) {
      const res = await fetch(`${apiBase}/api/quotes/${quoteId}/price`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price }),
      });
      console.log('telegram-webhook: backend update status=', res.status);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('telegram-webhook:', err);
    return NextResponse.json({ ok: true });
  }
}
