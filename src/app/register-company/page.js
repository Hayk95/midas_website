'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import TypingText from '@/components/TypingText';
import { registerCompany } from '@/lib/auth-api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import '@/styles/auth-modern.css';

const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL || '/admin';

export default function RegisterCompanyPage() {
  const router = useRouter();
  const [companyName, setCompanyName] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [mcNumber, setMcNumber] = useState('');
  const [dotNumber, setDotNumber] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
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
      await registerCompany({
        companyName,
        name,
        email,
        password,
        phone: phone || undefined,
        mcNumber: mcNumber || undefined,
        dotNumber: dotNumber || undefined,
      });
      router.push(`${ADMIN_URL}/login?registered=1`);
    } catch (err) {
      setError(err?.message || 'Registration failed');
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
            <div className="hero__vignette" />
          </div>
          <div className="auth-page__brand-inner">
            <div className="auth-page__intro">
              <h2 className="auth-hero__title">
                <TypingText prefix="Register your " words={['Company', 'Carrier', 'Logistics']} className="auth-hero__title--accent" />
              </h2>
              <p className="auth-hero__sub">Create your logistics company account. Get full admin access to manage quotes, loads, and agents.</p>
            </div>
            <div className="auth-page__form-inner auth-page__form-inner--signup">
              <div className="auth-card auth-card--signup">
                <div className="auth__glow" />
                <div className="auth-card-header auth-card-header--signup">
                  <div className="auth-badge">
                    <span className="auth-badge-dot" />
                    Company registration
                  </div>
                  <h1 className="auth-title">Register your company</h1>
                  <p className="auth-subtitle">Create a company and get super admin access to the dashboard.</p>
                </div>
                {error && (
                  <div className="auth-error" role="alert" aria-live="polite">
                    {error}
                  </div>
                )}
                <form
                  onSubmit={handleSubmit}
                  className={`auth-form auth-form--signup${loading ? ' auth-form--loading' : ''}${error ? ' auth-form--error' : ''}`}
                  noValidate
                >
                  <div className="auth-form-fields auth-form-fields--signup">
                    <div className="auth-field auth-field--full">
                      <label htmlFor="companyName">Company name *</label>
                      <input
                        id="companyName"
                        type="text"
                        placeholder="Your Logistics Co."
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                    <div className="auth-field">
                      <label htmlFor="mcNumber">MC Number</label>
                      <input
                        id="mcNumber"
                        type="text"
                        placeholder="MC-000000"
                        value={mcNumber}
                        onChange={(e) => setMcNumber(e.target.value)}
                        className="auth-input"
                      />
                    </div>
                    <div className="auth-field">
                      <label htmlFor="dotNumber">DOT Number</label>
                      <input
                        id="dotNumber"
                        type="text"
                        placeholder="DOT-000000"
                        value={dotNumber}
                        onChange={(e) => setDotNumber(e.target.value)}
                        className="auth-input"
                      />
                    </div>
                    <div className="auth-field auth-field--full">
                      <label htmlFor="name">Admin full name *</label>
                      <input
                        id="name"
                        type="text"
                        placeholder="John Smith"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                    <div className="auth-field auth-field--full">
                      <label htmlFor="email">Admin email *</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="admin@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                    <div className="auth-field auth-field--full">
                      <label htmlFor="phone">Phone</label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="auth-input"
                      />
                    </div>
                    <div className="auth-field auth-field--full">
                      <label htmlFor="password">Password *</label>
                      <input
                        id="password"
                        type="password"
                        placeholder="At least 6 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                    <div className="auth-field auth-field--full">
                      <label htmlFor="confirmPassword">Confirm password *</label>
                      <input
                        id="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="auth-input"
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
                        <>Create company & sign in<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </>
                      )}
                    </button>
                  </div>
                </form>
                <div className="auth-footer">
                  <div className="auth-footer-links">
                    <Link href="/" className="auth-link">Back to home</Link>
                    <span className="signin-divider">·</span>
                    <Link href="/signup" className="auth-link">Create customer account</Link>
                    <span className="signin-divider">·</span>
                    <Link href="/signin" className="auth-link">Sign in</Link>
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
