'use client';

import React, { useState, useEffect } from 'react';

const TYPING_SPEED = 85;
const PAUSE_AT_END = 1600;
const DELAY_BEFORE_NEXT = 450;
const DELETE_SPEED = 50;

export default function TypingText({ text, words, prefix = '', className = '' }) {
    const hasText = text != null && String(text).trim() !== '';
    const hasWords = words != null && (Array.isArray(words) ? words.length > 0 : true);
    const prefixStr = prefix != null ? String(prefix) : '';
    const usePrefixAndWords = prefixStr !== '' && hasWords;

    const list = hasText
        ? [String(text).trim()]
        : hasWords
            ? (Array.isArray(words) ? words : [words])
            : [''];

    const [wordIndex, setWordIndex] = useState(0);
    const [display, setDisplay] = useState(usePrefixAndWords ? '' : '');
    const [charIndex, setCharIndex] = useState(0);
    const [phase, setPhase] = useState('typing');
    const [prefixDone, setPrefixDone] = useState(!usePrefixAndWords);

    const currentWord = list[wordIndex % list.length] ?? '';
    const isTypingPrefix = usePrefixAndWords && !prefixDone;
    const currentTyping = isTypingPrefix ? prefixStr : currentWord;

    useEffect(() => {
        if (!usePrefixAndWords) {
            if (currentWord === '') return;
        } else if (isTypingPrefix && prefixStr === '') {
            setPrefixDone(true);
            return;
        }

        if (phase === 'typing') {
            if (charIndex < currentTyping.length) {
                const t = setTimeout(() => {
                    const next = currentTyping.slice(0, charIndex + 1);
                    setDisplay(isTypingPrefix ? next : prefixStr + next);
                    setCharIndex(charIndex + 1);
                }, TYPING_SPEED);
                return () => clearTimeout(t);
            }
            if (isTypingPrefix) {
                const t = setTimeout(() => {
                    setPrefixDone(true);
                    setPhase('typing');
                    setCharIndex(0);
                }, DELAY_BEFORE_NEXT);
                return () => clearTimeout(t);
            }
            const t = setTimeout(() => setPhase('pause'), 0);
            return () => clearTimeout(t);
        }

        if (phase === 'pause') {
            const t = setTimeout(() => setPhase('deleting'), PAUSE_AT_END);
            return () => clearTimeout(t);
        }

        if (phase === 'deleting') {
            if (charIndex > 0) {
                const t = setTimeout(() => {
                    setCharIndex(charIndex - 1);
                    const next = currentTyping.slice(0, charIndex - 1);
                    setDisplay(prefixStr + next);
                }, DELETE_SPEED);
                return () => clearTimeout(t);
            }
            const t = setTimeout(() => {
                setPhase('typing');
                setWordIndex((i) => i + 1);
                setCharIndex(0);
            }, DELAY_BEFORE_NEXT);
            return () => clearTimeout(t);
        }
    }, [currentWord, currentTyping, charIndex, phase, wordIndex, isTypingPrefix, prefixStr, usePrefixAndWords]);

    return (
        <span className={className}>
            {display}
            <span className="auth-typing-cursor" aria-hidden>|</span>
        </span>
    );
}
