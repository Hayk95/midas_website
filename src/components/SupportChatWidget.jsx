'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { io } from 'socket.io-client';
import { apiUrl, resolveFileUrl, getSocketUrl, getApiBase } from '@/lib/api';

const STORAGE_KEY = 'midas_support_chat';
const SUPPORT_CHAT_COMPANY_ID = process.env.NEXT_PUBLIC_SUPPORT_CHAT_COMPANY_ID || 'CO-MNJ6NULE-N9I';

function clearStoredChat() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
}

/** Restore session only if it was saved for the same API host (avoids 404 after switching local → production). */
function loadStored() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const current = getApiBase() || '';
    const saved = parsed.apiBase ?? '';
    if (saved && current && saved !== current) {
      clearStoredChat();
      return null;
    }
    const { apiBase: _a, ...rest } = parsed;
    return rest;
  } catch {
    return null;
  }
}

function saveStored(data) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...data,
        apiBase: getApiBase() || '',
      })
    );
  } catch {}
}

function formatTime(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function getMessageKey(msg) {
  if (!msg) return '';
  return msg.id ?? `${msg.createdAt ?? ''}-${msg.content ?? ''}-${msg.senderId ?? ''}`;
}

export default function SupportChatWidget() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState('start'); // 'start' | 'chat'
  const [visitorName, setVisitorName] = useState('');
  const [conversationId, setConversationId] = useState(null);
  const [visitorId, setVisitorId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [unreadCount, setUnreadCount] = useState(0);
  const [otherTyping, setOtherTyping] = useState(null);
  const [uploading, setUploading] = useState(false);
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);
  const fileInputRef = useRef(null);
  const openRef = useRef(false);
  const initialUnreadFetchedRef = useRef(false);
  const typingTimeoutRef = useRef(null);
  const conversationIdRef = useRef(null);
  openRef.current = open;
  conversationIdRef.current = conversationId;

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

  /** Conversation missing on server (wrong DB, expired, or session from another API). */
  const resetChatToStart = useCallback((errMsg) => {
    clearStoredChat();
    conversationIdRef.current = null;
    setConversationId(null);
    setVisitorId(null);
    setMessages([]);
    setStep('start');
    setUnreadCount(0);
    initialUnreadFetchedRef.current = false;
    setError(typeof errMsg === 'string' ? errMsg : '');
  }, []);

  const loadMessagesFor = useCallback(
    async (cid, vid) => {
      if (!cid || !vid) return;
      setLoading(true);
      setError('');
      try {
        const res = await fetch(
          apiUrl(`/api/support-chat/conversation/${cid}/messages?visitorId=${encodeURIComponent(vid)}`)
        );
        const data = await res.json().catch(() => ({}));
        if (res.status === 404) {
          resetChatToStart(
            'This chat is not available on this server (it may have been created elsewhere). Start a new chat.'
          );
          return;
        }
        if (!res.ok) {
          setError(data.error || 'Failed to load messages');
          return;
        }
        if (data.ok) {
          // Ignore stale responses if session was reset while this request was in flight
          if (conversationIdRef.current !== cid) return;
          setMessages(data.messages || []);
        } else setError(data.error || 'Failed to load messages');
      } catch (e) {
        setError('Failed to load messages');
      } finally {
        setLoading(false);
      }
    },
    [resetChatToStart]
  );

  const fetchMessages = useCallback(() => loadMessagesFor(conversationId, visitorId), [conversationId, visitorId, loadMessagesFor]);

  useEffect(() => {
    const stored = loadStored();
    if (stored?.conversationId && stored?.visitorId) {
      setConversationId(stored.conversationId);
      setVisitorId(stored.visitorId);
      setVisitorName(stored.visitorName || '');
      setStep('chat');
    }
  }, []);

  // Reset initial-unread guard when conversation changes so new chat gets correct count
  useEffect(() => {
    initialUnreadFetchedRef.current = false;
  }, [conversationId, visitorId]);

  // Initial unread count when we have an existing conversation (e.g. user returns to site)
  useEffect(() => {
    if (step !== 'chat' || !conversationId || !visitorId) return;
    if (initialUnreadFetchedRef.current) return;
    initialUnreadFetchedRef.current = true;
    let cancelled = false;
    fetch(
      apiUrl(`/api/support-chat/conversation/${conversationId}/messages?visitorId=${encodeURIComponent(visitorId)}&limit=100`)
    )
      .then((res) => {
        if (res.status === 404) {
          resetChatToStart('');
          return null;
        }
        return res.json().catch(() => ({}));
      })
      .then((data) => {
        if (!data || cancelled || !data.ok || openRef.current) return;
        const visitorOdId = `visitor-${visitorId}`;
        const unreadFromSupport = (data.messages || []).filter(
          (m) =>
            m.senderId &&
            !String(m.senderId).startsWith('visitor-') &&
            m.type !== 'system' &&
            !(m.readBy && m.readBy.includes(visitorOdId))
        );
        setUnreadCount(unreadFromSupport.length);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [step, conversationId, visitorId, resetChatToStart]);

  useEffect(() => {
    if (!open) setOtherTyping(null);
    if (open && step === 'chat' && conversationId && visitorId) {
      setUnreadCount(0);
      // Mark all messages as read on the server so count stays correct after refresh
      fetch(apiUrl(`/api/support-chat/conversation/${conversationId}/messages`), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitorId }),
      })
        .then((res) => {
          if (res.status === 404) {
            resetChatToStart(
              'This chat is not available on this server. Please start a new chat.'
            );
          }
        })
        .catch(() => {});
      fetchMessages();
    }
  }, [open, step, conversationId, visitorId, fetchMessages, resetChatToStart]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (otherTyping) scrollToBottom();
  }, [otherTyping]);

  // Socket: connect whenever we have a conversation (so we receive messages even when panel is closed)
  useEffect(() => {
    if (step !== 'chat' || !conversationId) return;
    const socket = io(getSocketUrl(), { transports: ['websocket', 'polling'] });
    socketRef.current = socket;
    socket.on('connect', () => {
      socket.emit('join-conversation', conversationId);
    });
    socket.on('chat-message', (data) => {
      if (data.conversationId !== conversationId || !data.message) return;
      const key = getMessageKey(data.message);
      setMessages((prev) => (prev.some((m) => getMessageKey(m) === key) ? prev : [...prev, data.message]));
      const fromSupport =
        data.message.senderId &&
        !String(data.message.senderId).startsWith('visitor-') &&
        data.message.type !== 'system';
      if (fromSupport && !openRef.current) {
        setUnreadCount((c) => Math.min(c + 1, 99));
      }
    });
    socket.on('typing', (data) => {
      if (data.conversationId !== conversationId) return;
      if (data.odId?.startsWith('visitor-')) return; // ignore own typing
      if (data.isTyping) {
        setOtherTyping({ userName: data.userName || 'Support' });
      } else {
        setOtherTyping(null);
      }
    });
    return () => {
      socket.emit('leave-conversation', conversationId);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [step, conversationId]);

  const handleStartChat = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(apiUrl('/api/support-chat/conversation'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitorName: visitorName.trim() || 'Website Visitor', companyId: SUPPORT_CHAT_COMPANY_ID }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'Failed to start chat');
        return;
      }
      setConversationId(data.conversationId);
      setVisitorId(data.visitorId);
      saveStored({
        conversationId: data.conversationId,
        visitorId: data.visitorId,
        visitorName: data.visitorName || visitorName.trim() || 'Website Visitor',
      });
      setStep('chat');
      await loadMessagesFor(data.conversationId, data.visitorId);
    } catch (e) {
      setError('Failed to start chat');
    } finally {
      setLoading(false);
    }
  };

  const emitTyping = useCallback((isTyping) => {
    const s = socketRef.current;
    if (!s || !conversationId || !visitorId) return;
    s.emit('typing', {
      conversationId,
      odId: `visitor-${visitorId}`,
      userName: visitorName || 'Website Visitor',
      isTyping,
    });
  }, [conversationId, visitorId, visitorName]);

  const handleInputChange = useCallback((e) => {
    setInput(e.target.value);
    if (!conversationId || !visitorId) return;
    emitTyping(true);
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => emitTyping(false), 1500);
  }, [conversationId, visitorId, emitTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || !conversationId || !visitorId || sending) return;
    emitTyping(false);
    if (typingTimeoutRef.current) { clearTimeout(typingTimeoutRef.current); typingTimeoutRef.current = null; }
    setSending(true);
    setInput('');
    try {
      const res = await fetch(apiUrl(`/api/support-chat/conversation/${conversationId}/messages`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitorId, content: text, senderName: visitorName || 'Website Visitor' }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        const key = getMessageKey(data.message);
        setMessages((prev) => (prev.some((m) => getMessageKey(m) === key) ? prev : [...prev, data.message]));
      } else {
        setInput(text);
        setError(data.error || 'Failed to send');
      }
    } catch (e) {
      setInput(text);
      setError('Failed to send');
    } finally {
      setSending(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !conversationId || !visitorId || uploading) return;
    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const uploadRes = await fetch(apiUrl('/api/support-chat/upload'), { method: 'POST', body: formData });
      const uploadData = await uploadRes.json().catch(() => ({}));
      if (!uploadRes.ok || !uploadData.ok) {
        setError(uploadData.error || 'Failed to upload file');
        return;
      }
      let type = 'file';
      if (uploadData.file.category === 'image') type = 'image';
      else if (uploadData.file.category === 'video') type = 'video';
      const res = await fetch(apiUrl(`/api/support-chat/conversation/${conversationId}/messages`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitorId,
          content: uploadData.file.name,
          senderName: visitorName || 'Website Visitor',
          type,
          fileUrl: uploadData.file.url,
          fileName: uploadData.file.name,
          fileType: uploadData.file.type,
          fileSize: uploadData.file.size,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        const key = getMessageKey(data.message);
        setMessages((prev) => (prev.some((m) => getMessageKey(m) === key) ? prev : [...prev, data.message]));
      } else {
        setError(data.error || 'Failed to send file');
      }
    } catch (e) {
      setError('Failed to upload or send file');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  function formatFileSize(bytes) {
    if (bytes == null) return '';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  return (
    <>
      <button
        type="button"
        className="support-chat-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label={unreadCount > 0 ? `Open support chat (${unreadCount} unread)` : 'Open support chat'}
        style={styles.fab}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        {unreadCount > 0 && (
          <span style={styles.badge} aria-hidden="true">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="support-chat-panel" style={styles.panel}>
          <div className="support-chat-header" style={styles.header}>
            <h3 className="support-chat-title" style={styles.title}>Support Chat</h3>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" style={styles.closeBtn}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="support-chat-body" style={styles.body}>
            {step === 'start' && (
              <div style={styles.startStep}>
                <p className="support-chat-muted" style={styles.startText}>Start a conversation with our team. We typically reply within a few minutes.</p>
                <form onSubmit={handleStartChat} style={styles.startForm}>
                  <input
                    type="text"
                    className="support-chat-input"
                    placeholder="Your name (optional)"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    style={styles.input}
                  />
                  {error && <p style={styles.error}>{error}</p>}
                  <button type="submit" disabled={loading} style={styles.startBtn}>
                    {loading ? 'Starting...' : 'Start chat'}
                  </button>
                </form>
              </div>
            )}

            {step === 'chat' && (
              <>
                <div className="support-chat-messages" style={styles.messagesWrap}>
                  {loading && messages.length === 0 ? (
                    <p className="support-chat-muted" style={styles.loadingText}>Loading messages...</p>
                  ) : (
                    messages.map((msg, i) => {
                      const isOwn = msg.senderId?.startsWith('visitor-');
                      if (msg.type === 'system') {
                        return (
                          <div key={i} className="support-chat-system-msg" style={styles.systemMsg}>
                            {msg.content}
                          </div>
                        );
                      }
                      return (
                        <div key={i} style={{ ...styles.messageRow, justifyContent: isOwn ? 'flex-end' : 'flex-start' }}>
                          <div
                            className={isOwn ? 'support-chat-bubble support-chat-bubble--own' : 'support-chat-bubble support-chat-bubble--other'}
                            style={{ ...styles.bubble, ...(isOwn ? styles.bubbleOwn : styles.bubbleOther) }}
                          >
                            {!isOwn && <div className="support-chat-sender-name" style={styles.senderName}>{msg.senderName}</div>}
                            {msg.type === 'image' && msg.fileUrl && (
                              <div style={styles.fileMsgWrap}>
                                <img src={resolveFileUrl(msg.fileUrl)} alt={msg.fileName || 'Image'} style={styles.msgImage} />
                              </div>
                            )}
                            {msg.type === 'video' && msg.fileUrl && (
                              <div style={styles.fileMsgWrap}>
                                <video src={resolveFileUrl(msg.fileUrl)} controls style={styles.msgVideo} />
                              </div>
                            )}
                            {msg.type === 'file' && msg.fileUrl && (
                              <a href={resolveFileUrl(msg.fileUrl)} target="_blank" rel="noopener noreferrer" style={styles.fileLink}>
                                <span style={styles.fileIcon}>📎</span>
                                <span style={styles.fileName}>{msg.fileName || 'File'}</span>
                                <span style={styles.fileSize}>{formatFileSize(msg.fileSize)}</span>
                              </a>
                            )}
                            {(msg.type === 'text' || !['image', 'video', 'file'].includes(msg.type)) && (
                              <div style={styles.bubbleContent}>{msg.content}</div>
                            )}
                            <div style={styles.bubbleTime}>{formatTime(msg.createdAt)}</div>
                          </div>
                        </div>
                      );
                    })
                  )}
                  {otherTyping && (
                    <div className="support-chat-typing" style={styles.typingIndicator}>
                      <span style={styles.typingDots}>●●●</span>
                      {otherTyping.userName} is typing...
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {error && <p className="support-chat-error" style={styles.error}>{error}</p>}

                <form onSubmit={handleSend} className="support-chat-form" style={styles.form}>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept="image/*,.svg,video/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt"
                    style={{ display: 'none' }}
                  />
                  <button
                    type="button"
                    className="support-chat-attach"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    style={styles.attachBtn}
                    title="Attach file"
                    aria-label="Attach file"
                  >
                    {uploading ? <span style={styles.uploadingText}>…</span> : '📎'}
                  </button>
                  <input
                    type="text"
                    className="support-chat-input support-chat-input--message"
                    placeholder="Type your message..."
                    value={input}
                    onChange={handleInputChange}
                    style={{ ...styles.input, ...styles.inputMessage }}
                  />
                  <button type="submit" disabled={!input.trim() || sending} style={styles.sendBtn}>
                    Send
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

const styles = {
  fab: {
    position: 'fixed',
    /* Mobile bottom offset overridden in globals.css (640px); desktop/tablet: 24px */
    bottom: 'max(24px, env(safe-area-inset-bottom, 0px))',
    right: 'max(24px, env(safe-area-inset-right, 0px))',
    width: 56,
    height: 56,
    borderRadius: 28,
    border: 'none',
    background: 'var(--gradient-primary, linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%))',
    color: '#fff',
    cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(99, 102, 241, 0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9998,
    overflow: 'visible',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    padding: '0 6px',
    borderRadius: 10,
    background: '#ef4444',
    color: '#fff',
    fontSize: 11,
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px solid #fff',
    boxSizing: 'border-box',
  },
  panel: {
    position: 'fixed',
    bottom: 'calc(90px + env(safe-area-inset-bottom, 0px))',
    right: 'max(16px, env(safe-area-inset-right, 0px))',
    width: 'min(380px, calc(100vw - 32px))',
    /* Taller window so messages + composer feel usable (capped on short viewports) */
    minHeight: 'min(440px, calc(100dvh - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px) - 112px))',
    maxHeight: 'min(600px, calc(100dvh - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px) - 100px))',
    borderRadius: 16,
    display: 'flex',
    flexDirection: 'column',
    zIndex: 9999,
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 18px',
    background: 'var(--gradient-primary, linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%))',
    color: '#fff',
  },
  title: { margin: 0, fontSize: 16, fontWeight: 700, color: '#fff' },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    border: 'none',
    background: 'rgba(255,255,255,0.2)',
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 },
  startStep: { padding: 24, display: 'flex', flexDirection: 'column', gap: 16 },
  startText: { margin: 0, fontSize: 14, lineHeight: 1.5 },
  startForm: { display: 'flex', flexDirection: 'column', gap: 12 },
  startBtn: {
    minHeight: 48,
    padding: '12px 20px',
    fontSize: 16,
    fontWeight: 600,
    border: 'none',
    borderRadius: 12,
    background: 'var(--gradient-primary, linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%))',
    color: '#fff',
    cursor: 'pointer',
  },
  messagesWrap: {
    flex: 1,
    overflowY: 'auto',
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  loadingText: { margin: 0, fontSize: 13, textAlign: 'center' },
  systemMsg: {
    alignSelf: 'center',
    padding: '6px 12px',
    borderRadius: 12,
    fontSize: 12,
  },
  messageRow: { display: 'flex' },
  bubble: {
    maxWidth: '85%',
    padding: '10px 14px',
    borderRadius: 14,
    fontSize: 14,
    lineHeight: 1.45,
  },
  bubbleOwn: {
    background: 'var(--gradient-primary, linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%))',
    color: '#fff',
    borderBottomRightRadius: 4,
  },
  bubbleOther: {
    borderBottomLeftRadius: 4,
  },
  senderName: { fontSize: 11, fontWeight: 600, marginBottom: 4 },
  bubbleContent: { wordBreak: 'break-word' },
  bubbleTime: { fontSize: 10, opacity: 0.8, marginTop: 4 },
  typingIndicator: { display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', fontSize: 13, fontStyle: 'italic' },
  typingDots: { fontSize: 8, letterSpacing: 2, animation: 'typingBlink 1.4s ease-in-out infinite' },
  error: { margin: 0, fontSize: 12, padding: '0 16px 8px' },
  form: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    flexShrink: 0,
    width: '100%',
    boxSizing: 'border-box',
  },
  /* Shared: 16px+ avoids iOS zoom-on-focus; comfortable typing */
  input: {
    padding: '12px 14px',
    fontSize: 16,
    lineHeight: 1.45,
    borderRadius: 12,
    outline: 'none',
    boxSizing: 'border-box',
    width: '100%',
    WebkitAppearance: 'none',
  },
  /* Row composer: flex-shrink fix so field doesn’t overflow or look “wrong wide” */
  inputMessage: {
    flex: '1 1 0%',
    minWidth: 0,
    width: 'auto',
    maxWidth: '100%',
  },
  sendBtn: {
    flexShrink: 0,
    minHeight: 44,
    padding: '0 16px',
    fontSize: 15,
    fontWeight: 600,
    border: 'none',
    borderRadius: 12,
    background: 'var(--gradient-primary, linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%))',
    color: '#fff',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachBtn: {
    flexShrink: 0,
    width: 44,
    height: 44,
    padding: 0,
    fontSize: 18,
    lineHeight: 1,
    borderRadius: 12,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
  },
  uploadingText: { fontSize: 14 },
  fileMsgWrap: { marginBottom: 6, borderRadius: 8, overflow: 'hidden' },
  msgImage: { maxWidth: 240, maxHeight: 200, display: 'block' },
  msgVideo: { maxWidth: 240, maxHeight: 180 },
  fileLink: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 12px',
    marginBottom: 4,
    borderRadius: 8,
    background: 'rgba(0,0,0,0.06)',
    color: 'inherit',
    textDecoration: 'none',
    fontSize: 14,
  },
  fileIcon: { fontSize: 16 },
  fileName: { fontWeight: 600, flex: 1 },
  fileSize: { fontSize: 12, opacity: 0.8 },
};
