"use client"
import React, { useState, useEffect, useRef } from 'react';
import Link from "next/link";
import { useAuth } from '@/hooks/index.jsx';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);
    const accountRef = useRef(null);
    const { user, loading, signOut } = useAuth();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!accountOpen) return undefined;
        const onDoc = (e) => {
            if (accountRef.current && !accountRef.current.contains(e.target)) {
                setAccountOpen(false);
            }
        };
        const onKey = (e) => {
            if (e.key === 'Escape') setAccountOpen(false);
        };
        document.addEventListener('mousedown', onDoc);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onDoc);
            document.removeEventListener('keydown', onKey);
        };
    }, [accountOpen]);

    return (
        <header className={`hdr ${isScrolled ? 'hdr--scrolled' : ''}`}>
            <div className="hdr__shell">
                <div className="hdr__inner">
                    <Link href="/" className="hdr__logo">
                        <img src="/logo.png" alt="MidasWay Logistics" />
                    </Link>

                    <div className="hdr__actions">
                        {!loading && (
                            user ? (
                                <div
                                    className={`hdr__account ${accountOpen ? 'hdr__account--open' : ''}`}
                                    ref={accountRef}
                                >
                                    <button
                                        type="button"
                                        className="hdr__account-trigger"
                                        onClick={() => setAccountOpen((v) => !v)}
                                        aria-expanded={accountOpen}
                                        aria-haspopup="true"
                                        aria-label="Account menu"
                                    >
                                        <span className="hdr__avatar-ring">
                                            {user.photoURL ? (
                                                <img src={user.photoURL} alt="" className="hdr__avatar hdr__avatar--lg" />
                                            ) : (
                                                <span className="hdr__avatar hdr__avatar--placeholder hdr__avatar--lg">
                                                    {(user.displayName || user.email || '?')[0].toUpperCase()}
                                                </span>
                                            )}
                                        </span>
                                        <span className="hdr__account-name">
                                            {user.displayName || (user.email && user.email.split('@')[0]) || 'Account'}
                                        </span>
                                        <svg className="hdr__account-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                                            <path d="M6 9l6 6 6-6" />
                                        </svg>
                                    </button>
                                    <div className="hdr__account-panel" role="menu">
                                        <div className="hdr__account-head">
                                            <p className="hdr__account-title">Signed in</p>
                                            <p className="hdr__account-email">{user.email}</p>
                                        </div>
                                        <Link href="/profile" className="hdr__account-item" role="menuitem" onClick={() => setAccountOpen(false)}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                            Profile &amp; quotes
                                        </Link>
                                        <button
                                            type="button"
                                            className="hdr__account-item hdr__account-item--danger"
                                            role="menuitem"
                                            onClick={() => {
                                                signOut();
                                                setAccountOpen(false);
                                            }}
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                                            Sign out
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <Link href="/signin" className="hdr__btn hdr__btn--signin">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                                        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                                        <polyline points="10 17 15 12 10 7" />
                                        <line x1="15" y1="12" x2="3" y2="12" />
                                    </svg>
                                    Sign in
                                </Link>
                            )
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
