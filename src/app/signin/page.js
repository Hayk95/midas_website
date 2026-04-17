'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/index.jsx';
import TypingText from '@/components/TypingText';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import '@/styles/auth-modern.css';

export default function SignInPage() {
    const router = useRouter();
    const { user, loginWithEmailPassword } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleEmailSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await loginWithEmailPassword(email, password);
            router.push('/');
        } catch (err) {
            setError(err?.message || 'Sign in failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="content content--auth auth-shell">
            <Header />
            <section className="auth-page">
                <div className="auth-page__brand">
                    <div className="auth-page__brand-bg" aria-hidden>
                        <div className="aurora aurora--1" />
                        <div className="aurora aurora--2" />
                        <div className="aurora aurora--3" />
                        <div className="hero__dots" />
                        <div className="auth-hero__floating-points">
                            {Array.from({ length: 20 }).map((_, i) => (
                                <div key={i} className="auth-hero__point" />
                            ))}
                        </div>
                        <div className="beam beam--1" />
                        <div className="beam beam--2" />
                        <div className="beam beam--3" />
                        <div className="hero__ring hero__ring--1" />
                        <div className="hero__ring hero__ring--2" />
                        <div className="auth-hero__state-tags" aria-hidden>
                            <span className="auth-hero__state-tag">Texas</span>
                            <span className="auth-hero__state-tag">Florida</span>
                            <span className="auth-hero__state-tag">New York</span>
                            <span className="auth-hero__state-tag">California</span>
                            <span className="auth-hero__state-tag">Georgia</span>
                            <span className="auth-hero__state-tag">Ohio</span>
                            <span className="auth-hero__state-tag">Arizona</span>
                            <span className="auth-hero__state-tag">Nevada</span>
                        </div>
                        <div className="hero__vignette" />
                    </div>
                    <div className="auth-page__brand-inner">
                        <div className="auth-page__intro">
                            {user && (
                                <p className="auth-hero__greeting" aria-live="polite">
                                    Hi, {user.displayName || (user.email && user.email.split('@')[0]) || 'there'}
                                </p>
                            )}
                            <h2 className="auth-hero__title">
                                <TypingText prefix="You can ship " words={['Vehicle', 'Motorcycle', 'Freight', 'Heavy', 'Both']} className="auth-hero__title--accent" />
                            </h2>
                            <p className="auth-hero__sub">Nationwide. Reliable. One account for all your shipping.</p>
                        </div>
                        <div className="auth-page__form-inner">
                            <div className="auth-card">
                                <div className="auth__glow" />
                                <div className="auth-card-header">
                                    <div className="auth-badge">
                                        <span className="auth-badge-dot" />
                                        Sign in
                                    </div>
                                    <h1 className="auth-title">Welcome back</h1>
                                    <p className="auth-subtitle">Sign in to manage your shipments and get quotes.</p>
                                </div>
                                {error && (
                                    <div className="auth-error" role="alert" aria-live="polite">
                                        {error}
                                    </div>
                                )}
                                <form
                                    onSubmit={handleEmailSubmit}
                                    className={`auth-form${loading ? ' auth-form--loading' : ''}${error ? ' auth-form--error' : ''}`}
                                    noValidate
                                >
                                    <div className="auth-field">
                                        <label htmlFor="email">Email</label>
                                        <input
                                            id="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="auth-input"
                                            autoComplete="email"
                                            required
                                        />
                                    </div>
                                    <div className="auth-field">
                                        <label htmlFor="password">Password</label>
                                        <input
                                            id="password"
                                            type="password"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="auth-input"
                                            autoComplete="current-password"
                                            required
                                        />
                                    </div>
                                    <div className="auth-submit-wrap">
                                        <button
                                            type="submit"
                                            className="auth-submit"
                                            disabled={loading}
                                            aria-busy={loading}
                                            aria-live="polite"
                                        >
                                            {loading ? 'Signing in…' : (
                                                <>Sign in<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M5 12h14M12 5l7 7-7 7"/></svg></>
                                            )}
                                        </button>
                                    </div>
                                </form>
                                <div className="auth-footer">
                                    <div className="auth-footer-links">
                                        <Link href="/" className="auth-link">Back to home</Link>
                                        <span className="signin-divider">·</span>
                                        <Link href="/signup" className="auth-link">Create account</Link>
                                        <span className="signin-divider">·</span>
                                        <Link href="/quote" className="auth-link">Get a quote</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
}
