'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/index.jsx';
import TypingText from '@/components/TypingText';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import '@/styles/auth-modern.css';

export default function SignUpPage() {
    const router = useRouter();
    const { user, signUpWithEmailPassword } = useAuth();
    const [name, setName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleEmailSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        setLoading(true);
        try {
            await signUpWithEmailPassword(email, password, { name: name.trim(), lastName: lastName.trim(), phone: phone.trim(), email: email.trim() });
            router.push('/');
        } catch (err) {
            setError(err?.message || 'Sign up failed');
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
                            <p className="auth-hero__sub">Join Midas Way. One account for quotes and shipments nationwide.</p>
                        </div>
                        <div className="auth-page__form-inner auth-page__form-inner--signup">
                            <div className="auth-card auth-card--signup">
                                <div className="auth__glow" />
                                <div className="auth-card-header auth-card-header--signup">
                                    <div className="auth-badge">
                                        <span className="auth-badge-dot" />
                                        Create account
                                    </div>
                                    <h1 className="auth-title">Join Midas Way</h1>
                                    <p className="auth-subtitle">Create your account to get quotes and manage shipments.</p>
                                </div>
                                {error && (
                                    <div className="auth-error" role="alert" aria-live="polite">
                                        {error}
                                    </div>
                                )}
                                <form
                                    onSubmit={handleEmailSubmit}
                                    className={`auth-form auth-form--signup${loading ? ' auth-form--loading' : ''}${error ? ' auth-form--error' : ''}`}
                                    noValidate
                                >
                                    <div className="auth-form-fields auth-form-fields--signup">
                                        <div className="auth-field">
                                            <label htmlFor="name">First name</label>
                                            <input
                                                id="name"
                                                type="text"
                                                placeholder="First name"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                className="auth-input"
                                                autoComplete="given-name"
                                            />
                                        </div>
                                        <div className="auth-field">
                                            <label htmlFor="lastName">Last name</label>
                                            <input
                                                id="lastName"
                                                type="text"
                                                placeholder="Last name"
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value)}
                                                className="auth-input"
                                                autoComplete="family-name"
                                            />
                                        </div>
                                        <div className="auth-field">
                                            <label htmlFor="phone">Phone</label>
                                            <input
                                                id="phone"
                                                type="tel"
                                                placeholder="Phone number"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                className="auth-input"
                                                autoComplete="tel"
                                            />
                                        </div>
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
                                        <div className="auth-field auth-field--full">
                                            <label htmlFor="password">Password</label>
                                            <input
                                                id="password"
                                                type="password"
                                                placeholder="At least 6 characters"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="auth-input"
                                                autoComplete="new-password"
                                                required
                                            />
                                        </div>
                                        <div className="auth-field auth-field--full">
                                            <label htmlFor="confirmPassword">Confirm password</label>
                                            <input
                                                id="confirmPassword"
                                                type="password"
                                                placeholder="••••••••"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                className="auth-input"
                                                autoComplete="new-password"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="auth-submit-wrap">
                                        <button
                                            type="submit"
                                            className="auth-submit"
                                            disabled={loading}
                                            aria-busy={loading}
                                            aria-live="polite"
                                        >
                                            {loading ? 'Creating account…' : (
                                                <>Create account<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M5 12h14M12 5l7 7-7 7"/></svg></>
                                            )}
                                        </button>
                                    </div>
                                </form>
                                <div className="auth-footer">
                                    <div className="auth-footer-links">
                                        <Link href="/" className="auth-link">Back to home</Link>
                                        <span className="signin-divider">·</span>
                                        <Link href="/register-company" className="auth-link">Register your company</Link>
                                        <span className="signin-divider">·</span>
                                        <Link href="/signin" className="auth-link">Sign in</Link>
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
