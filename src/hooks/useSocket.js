'use client';

import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '@/contexts/AuthContext';

const SOCKET_SERVER_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:4000';

/**
 * Socket.io for real-time quote updates. Connects only when a user is signed in.
 * Uses a ref for the callback so the connection is not torn down on every render.
 */
export function useSocket(onQuoteUpdate) {
  const { user } = useAuth();
  const callbackRef = useRef(onQuoteUpdate);
  callbackRef.current = onQuoteUpdate;
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!user?.uid) {
      setConnected(false);
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      return;
    }

    const socket = io(SOCKET_SERVER_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 12,
      reconnectionDelay: 800,
      reconnectionDelayMax: 8000,
    });
    socketRef.current = socket;

    const handleConnect = () => {
      setConnected(true);
      socket.emit('join-user', user.uid);
    };

    const handleDisconnect = () => {
      setConnected(false);
    };

    const handleQuoteUpdated = (quote) => {
      callbackRef.current?.(quote);
    };

    /** Real-time progress only (also sent with full quote-updated; handles race where patch arrives first). */
    const handleQuoteProgress = (payload) => {
      if (!payload?.quoteId) return;
      callbackRef.current?.({
        quoteId: payload.quoteId,
        progressStage: payload.progressStage,
        progressUpdatedAt: payload.progressUpdatedAt,
      });
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('quote-updated', handleQuoteUpdated);
    socket.on('quote-progress', handleQuoteProgress);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('quote-updated', handleQuoteUpdated);
      socket.off('quote-progress', handleQuoteProgress);
      socket.disconnect();
      socketRef.current = null;
      setConnected(false);
    };
  }, [user?.uid]);

  return { connected, socket: socketRef.current };
}
