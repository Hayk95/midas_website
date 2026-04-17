// Utility to emit socket events via the backend server

const SOCKET_SERVER_URL = process.env.SOCKET_SERVER_URL || 'http://localhost:4000';

/**
 * Emit a socket event via the backend server
 * @param {string} event - Event name
 * @param {string} userId - User ID (optional, for targeted updates)
 * @param {object} data - Event data
 * @param {string} conversationId - Conversation ID (optional, for chat events)
 */
export async function emitSocketEvent(event, userId, data, conversationId = null) {
  try {
    const body = { event, data };
    if (userId) body.userId = userId;
    if (conversationId) body.conversationId = conversationId;
    
    const res = await fetch(`${SOCKET_SERVER_URL}/api/socket/emit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.warn('Failed to emit socket event:', await res.text());
    }
  } catch (err) {
    console.warn('Socket emit error (backend may be offline):', err.message);
  }
}

/**
 * Emit quote update event
 * @param {object} quote - The updated quote
 */
export async function emitQuoteUpdate(quote) {
  await emitSocketEvent('quote-updated', quote?.userId, quote);
}

/**
 * Emit new quote event (for admin notifications)
 * @param {object} quote - The new quote
 */
export async function emitNewQuote(quote) {
  await emitSocketEvent('new-quote', null, quote);
}

/**
 * Emit new task event (for admin notifications)
 * @param {object} task - The new task
 */
export async function emitNewTask(task) {
  await emitSocketEvent('new-task', null, task);
}

/**
 * Emit task update event
 * @param {object} task - The updated task
 */
export async function emitTaskUpdate(task) {
  await emitSocketEvent('task-updated', null, task);
}

/**
 * Emit chat message event (for notifications)
 * @param {string} conversationId - The conversation ID
 * @param {object} message - The message data
 */
export async function emitChatMessage(conversationId, message) {
  await emitSocketEvent('chat-message', null, message, conversationId);
}

/**
 * Emit chat notification event
 * @param {object} data - Notification data
 */
export async function emitChatNotification(data) {
  await emitSocketEvent('chat-notification', null, data);
}

/**
 * Emit refresh notifications event
 */
export async function emitRefreshNotifications() {
  await emitSocketEvent('refresh-notifications', null, {});
}
