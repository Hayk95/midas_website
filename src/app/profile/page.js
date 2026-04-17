'use client';

import React, { useState, useEffect, useCallback, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import './profile-page.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/index.jsx';
import { useQuotes } from '@/hooks/useQuotes.js';
import { apiUrl } from '@/lib/api';
import { useSocket } from '@/hooks/useSocket.js';
import { displayQuoteRouteField, getQuoteShipmentInfo, getQuoteFullDetailSections } from '@/lib/quoteDisplay';
import { quoteProgressStageIndex, QUOTE_PROGRESS_STAGES } from '@/lib/quoteProgress';

/** Header clearance for fixed header (matches profile-page padding). */
const PROFILE_SHELL_STYLE = {
  minHeight: '100vh',
  paddingTop: 100,
};

function ShipmentTypeIcon({ categoryKey, className = '' }) {
  const k = categoryKey || 'default';
  const cls = `profile-quote-shipment__icon profile-shipment-icon-wrap profile-shipment-icon-wrap--${k} ${className}`.trim();
  if (k === 'motorcycles') {
    return (
      <span className={cls} aria-hidden>
        <svg className="profile-shipment-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="5.5" cy="17.5" r="3.5" />
          <circle cx="18.5" cy="17.5" r="3.5" />
          <circle cx="15" cy="5" r="1" />
          <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
        </svg>
      </span>
    );
  }
  if (k === 'vehicles') {
    return (
      <span className={cls} aria-hidden>
        <svg className="profile-shipment-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 17H3v-6l2-5h9l4 5h1a2 2 0 012 2v4h-2" />
          <circle cx="7" cy="17" r="2" />
          <circle cx="17" cy="17" r="2" />
          <path d="M9 17h6" />
        </svg>
      </span>
    );
  }
  return (
    <span className={cls} aria-hidden>
      <svg className="profile-shipment-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8l-7-4-7 4v8l7 4 7-4z" />
        <path d="M3.27 6.96L12 12.01l8.73-5.05" />
        <path d="M12 22.08V12" />
      </svg>
    </span>
  );
}

function PfHeroStatIcon({ variant }) {
  const a = { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (variant === 'total') {
    return (
      <svg {...a} aria-hidden>
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 12h6M9 16h4" />
      </svg>
    );
  }
  if (variant === 'due') {
    return (
      <svg {...a} aria-hidden>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
        <path d="M6 15h.01M10 15h4" />
      </svg>
    );
  }
  if (variant === 'wait') {
    return (
      <svg {...a} aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    );
  }
  return (
    <svg {...a} aria-hidden>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function ProfileAppearanceSettings({ compact = false }) {
  const { theme, setTheme } = useTheme();
  return (
    <div className={`pf-settings ${compact ? 'pf-settings--compact' : ''}`}>
      <div className="pf-settings__copy">
        <p className="pf-settings__label" id={compact ? 'pf-appearance-compact' : 'pf-appearance'}>
          Appearance
        </p>
        {!compact ? (
          <p className="pf-settings__hint">Use light or dark theme across the site. Your choice is saved on this device.</p>
        ) : null}
      </div>
      <div
        className="pf-settings__segment"
        role="group"
        aria-labelledby={compact ? 'pf-appearance-compact' : 'pf-appearance'}
      >
        <button
          type="button"
          className={`pf-settings__opt ${theme === 'light' ? 'pf-settings__opt--active' : ''}`}
          onClick={() => setTheme('light')}
          aria-pressed={theme === 'light'}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          Light
        </button>
        <button
          type="button"
          className={`pf-settings__opt ${theme === 'dark' ? 'pf-settings__opt--active' : ''}`}
          onClick={() => setTheme('dark')}
          aria-pressed={theme === 'dark'}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
          Dark
        </button>
      </div>
    </div>
  );
}

function formatQuoteDate(createdAt) {
  if (!createdAt) return '—';
  try {
    return new Date(createdAt).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return String(createdAt);
  }
}

function getQuoteStatusBadge(q) {
  const totalPrice = q.price ?? 0;
  const acceptPrice = q.acceptPrice ?? 0;
  const paidAmount = q.paidAmount ?? 0;
  const remaining = totalPrice - paidAmount;
  const isPriced = totalPrice > 0;
  const isAccepted = acceptPrice > 0 ? paidAmount >= acceptPrice : paidAmount > 0;
  const isFullyPaid = q.status === 'paid' || (isPriced && remaining <= 0);
  let badgeClass = 'profile-quote-badge--pending';
  let badgeText = 'Pending';
  if (isFullyPaid) {
    badgeClass = 'profile-quote-badge--paid';
    badgeText = 'Paid';
  } else if (isAccepted && remaining > 0) {
    badgeClass = 'profile-quote-badge--accepted';
    badgeText = 'Accepted';
  } else if (isPriced) {
    badgeClass = 'profile-quote-badge--priced';
    badgeText = 'Price ready';
  }
  return { badgeClass, badgeText };
}

function QuoteCard({ q, onPay, payingId }) {
  const totalPrice = q.price ?? 0;
  const acceptPrice = q.acceptPrice ?? 0;
  const paidAmount = q.paidAmount ?? 0;
  const remaining = totalPrice - paidAmount;
  const isPriced = totalPrice > 0;
  const isAccepted = acceptPrice > 0 ? paidAmount >= acceptPrice : paidAmount > 0;
  const isFullyPaid = q.status === 'paid' || (isPriced && remaining <= 0);
  const quoteKey = q.quoteId || q.id;
  const isPaying = payingId === quoteKey;
  const shipment = getQuoteShipmentInfo(q.formData, q.vehicles);
  const fullSections = getQuoteFullDetailSections(q.formData, q.vehicles);

  const formatPrice = (amount) => `$${Number(amount).toLocaleString()}`;

  // Determine what to pay next
  const needsAcceptPayment = acceptPrice > 0 && paidAmount < acceptPrice;
  const acceptRemaining = needsAcceptPayment ? acceptPrice - paidAmount : 0;

  const { badgeClass, badgeText } = getQuoteStatusBadge(q);

  const refStr = quoteKey != null ? String(quoteKey) : '';
  const assignedAgentRaw =
    q.assignedAgentName ||
    q.formData?.assignedAgentName ||
    q.formData?.agentName ||
    q.formData?.assignedAgent;
  const assignedAgent =
    assignedAgentRaw != null && String(assignedAgentRaw).trim() !== ''
      ? String(assignedAgentRaw).trim()
      : null;

  const progressSteps = useMemo(
    () => [
      assignedAgent
        ? `We received your request and linked you with ${assignedAgent}.`
        : 'We received your request and are matching you with the right specialist.',
      'Your quote is in our queue — the team will pick it up shortly.',
      'Connecting you with your specialist…',
      'Your specialist is reviewing your shipment and route details.',
      'We’re preparing your personalized price for this load.',
      'Your price will appear here soon — usually within a few minutes. We’ll email you as well.',
    ],
    [assignedAgent],
  );

  /** Backend-driven stage; updates live via socket (`quote-updated`). */
  const timelineStep = quoteProgressStageIndex(q.progressStage);

  const routeHeadingId = `quote-route-${quoteKey}`;
  const fromLabel =
    displayQuoteRouteField(q.formData?.zipFrom) || displayQuoteRouteField(q.formData?.from) || '—';
  const toLabel =
    displayQuoteRouteField(q.formData?.zipTo) || displayQuoteRouteField(q.formData?.to) || '—';

  let paymentHint = null;
  if (isPriced && !isFullyPaid) {
    if (needsAcceptPayment) {
      paymentHint = 'Pay the deposit to accept this quote and secure your booking.';
    } else if (remaining > 0) {
      paymentHint = "Pay the remaining balance when you're ready.";
    }
  }

  const paymentBlock = isPriced ? (
    <div className="profile-payment profile-payment--aside profile-payment--priced-reveal">
      {paymentHint ? <p className="profile-payment__hint">{paymentHint}</p> : null}
      <div className="profile-payment__hero">
        <span className="profile-payment__hero-label">Quote total</span>
        <span className="profile-payment__hero-amount">{formatPrice(totalPrice)}</span>
      </div>
      <dl className="profile-payment__rows">
        {acceptPrice > 0 ? (
          <div className="profile-payment__row">
            <dt>Deposit to accept</dt>
            <dd>
              <span className={isAccepted ? 'profile-payment__dd--ok' : 'profile-payment__dd--accent'}>
                {formatPrice(acceptPrice)}
                {isAccepted ? ' · paid' : ''}
              </span>
            </dd>
          </div>
        ) : null}
        <div className="profile-payment__row">
          <dt>Paid so far</dt>
          <dd className={paidAmount > 0 ? 'profile-payment__dd--ok' : ''}>{formatPrice(paidAmount)}</dd>
        </div>
        {remaining > 0 && !needsAcceptPayment ? (
          <div className="profile-payment__row profile-payment__row--due">
            <dt>Balance left</dt>
            <dd>{formatPrice(remaining)}</dd>
          </div>
        ) : null}
        {needsAcceptPayment ? (
          <div className="profile-payment__row profile-payment__row--due">
            <dt>Due now (deposit)</dt>
            <dd>{formatPrice(acceptRemaining)}</dd>
          </div>
        ) : null}
      </dl>
      <div className="profile-payment__actions">
        {needsAcceptPayment ? (
          <button
            type="button"
            className="profile-quote-cta profile-quote-cta--accept"
            onClick={() => onPay(quoteKey, acceptRemaining)}
            disabled={isPaying}
          >
            {isPaying ? 'Opening checkout…' : `Pay ${formatPrice(acceptRemaining)} deposit`}
          </button>
        ) : null}
        {remaining > 0 && !needsAcceptPayment ? (
          <button
            type="button"
            className="profile-quote-cta profile-quote-cta--pay"
            onClick={() => onPay(quoteKey, remaining)}
            disabled={isPaying}
          >
            {isPaying ? 'Opening checkout…' : `Pay ${formatPrice(remaining)}`}
          </button>
        ) : null}
        {isFullyPaid ? (
          <p className="profile-payment__done" role="status">
            <span className="profile-payment__done-icon" aria-hidden>
              ✓
            </span>
            Fully paid — you&apos;re all set.
          </p>
        ) : null}
      </div>
    </div>
  ) : (
    <div className="profile-quote-await profile-quote-await--aside" role="status" aria-live="polite">
      <div
        className="profile-quote-await__stage"
        aria-label={`Quote progress, step ${timelineStep + 1} of ${QUOTE_PROGRESS_STAGES.length}`}
        style={{
          '--await-step': timelineStep,
          '--await-total': QUOTE_PROGRESS_STAGES.length,
          '--await-pct': `${((timelineStep + 1) / QUOTE_PROGRESS_STAGES.length) * 100}%`,
        }}
      >
        <div className="profile-quote-await__ambience" aria-hidden>
          <div className="profile-quote-await__ambience-rotate" />
        </div>
        <div className="profile-quote-await__sheet" aria-hidden />
        <div className="profile-quote-await__body">
          <div className="profile-quote-await__meta" aria-hidden>
            <span className="profile-quote-await__live-dot" />
            <span className="profile-quote-await__live-text">Live</span>
            <span className="profile-quote-await__step-fraction">
              {timelineStep + 1}/{QUOTE_PROGRESS_STAGES.length}
            </span>
          </div>
          <div className="profile-quote-await__message-shell">
            <div
              key={`${quoteKey}-${timelineStep}-${q.progressUpdatedAt || 'static'}`}
              className="profile-quote-await__msg-track"
            >
              <p
                className={
                  timelineStep >= progressSteps.length - 1
                    ? 'profile-quote-await__message profile-quote-await__message--final'
                    : 'profile-quote-await__message'
                }
              >
                {progressSteps[Math.min(timelineStep, progressSteps.length - 1)]}
              </p>
            </div>
          </div>
          <div className="profile-quote-await__track-block">
            <div className="profile-quote-await__track" aria-hidden>
              <span className="profile-quote-await__track-fill" />
            </div>
            <div
              className="profile-quote-await__rail"
              aria-label={`Step ${timelineStep + 1} of ${QUOTE_PROGRESS_STAGES.length} — updates live from our team`}
            >
              {QUOTE_PROGRESS_STAGES.map((stageId, i) => (
                <span
                  key={`${quoteKey}-${stageId}`}
                  className={
                    i < timelineStep
                      ? 'profile-quote-await__rail-dot profile-quote-await__rail-dot--done'
                      : i === timelineStep
                        ? 'profile-quote-await__rail-dot profile-quote-await__rail-dot--active'
                        : 'profile-quote-await__rail-dot'
                  }
                  style={{ '--dot-i': i }}
                  title={progressSteps[i]}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <article
      className="profile-quote-card"
      aria-label={`Quote ${refStr ? `${refStr} · ` : ''}${fromLabel} to ${toLabel}. ${badgeText}.`}
    >
      <header className="profile-quote-card__head">
        <div className="profile-quote-card__identity">
          {refStr ? (
            <>
              <span className="profile-quote-card__id-label">Reference</span>
              <span className="profile-quote-card__id-value" title={refStr}>
                {refStr.length > 20 ? `${refStr.slice(0, 10)}…${refStr.slice(-8)}` : refStr}
              </span>
            </>
          ) : (
            <span className="profile-quote-card__id-label">Your quote</span>
          )}
        </div>
        <span className={`profile-quote-badge ${badgeClass}`}>{badgeText}</span>
      </header>

      <div className="profile-quote-card__body">
        <div className="profile-quote-card__primary">
          <h3 className="profile-quote-card__route-title" id={routeHeadingId}>
            Shipment route
          </h3>
          <p className="profile-quote-route-line" aria-labelledby={routeHeadingId}>
            <span className="profile-quote-route-line__label">From</span>
            <span className="profile-quote-route-line__text profile-quote-route-line__text--from">{fromLabel}</span>
            <span className="profile-quote-route-line__arrow" aria-hidden>
              →
            </span>
            <span className="profile-quote-route-line__label">To</span>
            <span className="profile-quote-route-line__text profile-quote-route-line__text--to">{toLabel}</span>
          </p>

          <div className="profile-quote-shipment">
            <ShipmentTypeIcon categoryKey={shipment.categoryKey} />
            <div className="profile-quote-shipment__copy">
              <span className="profile-quote-shipment__eyebrow">Shipment</span>
              <span className="profile-quote-shipment__title">{shipment.typeLabel}</span>
              {shipment.details ? (
                <span className="profile-quote-shipment__desc">{shipment.details}</span>
              ) : (
                <span className="profile-quote-shipment__desc profile-quote-shipment__desc--muted">
                  Open details below for full info
                </span>
              )}
            </div>
          </div>

          <ul className="profile-quote-meta">
            <li className="profile-quote-meta__chip">
              <span className="profile-quote-meta__key">Submitted</span>
              <time className="profile-quote-meta__val" dateTime={q.createdAt || undefined}>
                {formatQuoteDate(q.createdAt)}
              </time>
            </li>
            {q.formData?.email ? (
              <li className="profile-quote-meta__chip profile-quote-meta__chip--email">
                <span className="profile-quote-meta__key">Contact</span>
                <span className="profile-quote-meta__val" title={q.formData.email}>
                  {q.formData.email}
                </span>
              </li>
            ) : null}
          </ul>

          {fullSections.length > 0 ? (
            <details className="profile-quote-details">
              <summary className="profile-quote-details__summary">
                <span className="profile-quote-details__summary-text">All quote details</span>
                <span className="profile-quote-details__summary-hint">Tap to expand</span>
              </summary>
              <div className="profile-quote-details__body">
                {fullSections.map((sec) => (
                  <div key={sec.title} className="profile-quote-detail-section">
                    <h4 className="profile-quote-detail-section__title">{sec.title}</h4>
                    <dl className="profile-quote-detail-dl">
                      {sec.rows.map((row) => (
                        <div key={row.label} className="profile-quote-detail-row">
                          <dt className="profile-quote-detail-dt">{row.label}</dt>
                          <dd className="profile-quote-detail-dd">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </details>
          ) : null}
        </div>

        <aside className="profile-quote-card__aside" aria-label="Pricing and payment">
          {paymentBlock}
        </aside>
      </div>
    </article>
  );
}

function LoadingSkeleton() {
  return (
    <div className="profile-quote-skeleton-list" aria-hidden>
      {[1, 2, 3].map((i) => (
        <div key={i} className="profile-quote-skeleton profile-quote-skeleton--card">
          <div className="profile-quote-skeleton__row profile-quote-skeleton__row--head" />
          <div className="profile-quote-skeleton__body">
            <div className="profile-quote-skeleton__primary">
              <div className="profile-quote-skeleton__route" />
              <div className="profile-quote-skeleton__shipment" />
              <div className="profile-quote-skeleton__chips">
                <span className="profile-quote-skeleton__chip" />
                <span className="profile-quote-skeleton__chip" />
              </div>
            </div>
            <div className="profile-quote-skeleton__aside">
              <div className="profile-quote-skeleton__panel" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProfilePageContent() {
  const { user, loading, getToken } = useAuth();
  const { quotes, loading: quotesLoading, error: quotesError, refetch, updateQuoteFromSocket } = useQuotes();
  const [payingId, setPayingId] = useState(null);
  const [payError, setPayError] = useState(null);
  const searchParams = useSearchParams();

  // Socket callback for real-time quote updates
  const handleQuoteUpdate = useCallback((quote) => {
    console.log('Socket: quote updated', quote?.quoteId);
    updateQuoteFromSocket(quote);
  }, [updateQuoteFromSocket]);

  useSocket(handleQuoteUpdate);

  const quoteInsights = useMemo(() => {
    let paymentDue = 0;
    let awaitingPrice = 0;
    let completed = 0;
    for (const q of quotes) {
      const totalPrice = q.price ?? 0;
      const acceptPrice = q.acceptPrice ?? 0;
      const paidAmount = q.paidAmount ?? 0;
      const remaining = totalPrice - paidAmount;
      const isPriced = totalPrice > 0;
      const needsAcceptPayment = acceptPrice > 0 && paidAmount < acceptPrice;
      const isFullyPaid =
        q.status === 'paid' || (isPriced && remaining <= 0);
      if (isFullyPaid) {
        completed += 1;
        continue;
      }
      if (!isPriced) {
        awaitingPrice += 1;
        continue;
      }
      if (needsAcceptPayment || remaining > 0) {
        paymentDue += 1;
      }
    }
    return { paymentDue, awaitingPrice, completed, total: quotes.length };
  }, [quotes]);

  // Check if user just completed payment
  useEffect(() => {
    if (searchParams.get('paid') === '1') {
      refetch();
      window.history.replaceState({}, '', '/profile');
    }
  }, [searchParams, refetch]);

  async function handlePay(quoteId, amount) {
    setPayingId(quoteId);
    setPayError(null);
    try {
      const token = getToken?.();
      if (!token) {
        setPayError('Please sign in again');
        setPayingId(null);
        return;
      }
      const res = await fetch(apiUrl(`/api/quotes/${quoteId}/pay`), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ quoteId, amount }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Payment failed');
      }
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (err) {
      console.error('Pay error:', err);
      setPayError(err.message || 'Payment failed');
      setPayingId(null);
    }
  }

  if (loading) {
    return (
      <div className="content profile-app profile-app--gate" style={PROFILE_SHELL_STYLE}>
        <Header />
        <div className="profile-app__mesh" aria-hidden>
          <div className="profile-app__orb profile-app__orb--1" />
          <div className="profile-app__orb profile-app__orb--2" />
          <div className="profile-app__grain" />
        </div>
        <main className="profile-app__main" aria-label="Profile">
          <div className="profile-gate profile-gate--loading" aria-busy="true">
            <div className="profile-gate__sk-avatar" />
            <div className="profile-gate__sk-line profile-gate__sk-line--lg" />
            <div className="profile-gate__sk-line profile-gate__sk-line--sm" />
            <p className="profile-gate__sk-hint">Loading your account…</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="content profile-app profile-app--gate" style={PROFILE_SHELL_STYLE}>
        <Header />
        <div className="profile-app__mesh" aria-hidden>
          <div className="profile-app__orb profile-app__orb--1" />
          <div className="profile-app__orb profile-app__orb--2" />
          <div className="profile-app__orb profile-app__orb--3" />
          <div className="profile-app__grain" />
        </div>
        <main className="profile-app__main" aria-label="Profile">
          <div className="profile-gate">
            <div className="profile-gate__visual" aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
            </div>
            <h1 className="profile-gate__title">Sign in to your workspace</h1>
            <p className="profile-gate__text">
              View shipments, live quote status, and secure payments — in one calm dashboard.
            </p>
            <ul className="profile-gate__list">
              <li>Track every quote from request to paid</li>
              <li>See updates the moment your price is ready</li>
              <li>Pay deposits or balances when you&apos;re ready to book</li>
            </ul>
            <ProfileAppearanceSettings compact />
            <Link href="/signin" className="profile-gate__cta">
              Sign in
            </Link>
            <nav className="profile-gate__foot" aria-label="Quick links">
              <Link href="/">Home</Link>
              <span className="profile-gate__foot-sep" aria-hidden>
                ·
              </span>
              <Link href="/quote">Get a quote</Link>
            </nav>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="content profile-app" style={PROFILE_SHELL_STYLE}>
      <Header />
      <div className="profile-app__mesh" aria-hidden>
        <div className="profile-app__orb profile-app__orb--1" />
        <div className="profile-app__orb profile-app__orb--2" />
        <div className="profile-app__orb profile-app__orb--3" />
        <div className="profile-app__grain" />
      </div>
      <main className="profile-app__main" aria-label="Profile">
        <div className="profile-app__dash">
          <aside className="profile-app__dash-side" aria-label="Account">
            <section className="pf-hero" aria-labelledby="profile-heading">
              <div className="pf-hero__sheen" aria-hidden />
              <div className="pf-hero__inner">
                <header className="pf-hero__head">
                  <div className="pf-hero__user">
                    <div className="pf-hero__avatar">
                      {user.photoURL ? (
                        <img src={user.photoURL} alt="" width={44} height={44} />
                      ) : (
                        <span className="pf-hero__avatar-ph" aria-hidden>
                          {user.displayName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || '?'}
                        </span>
                      )}
                    </div>
                    <div className="pf-hero__meta">
                      <h1 id="profile-heading" className="pf-hero__title">
                        {user.displayName || 'Member'}
                      </h1>
                      {user.email ? <p className="pf-hero__email">{user.email}</p> : null}
                    </div>
                  </div>
                  <div className="pf-hero__cta">
                    <Link href="/quote" className="pf-hero__btn pf-hero__btn--primary pf-hero__btn--block">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      New quote
                    </Link>
                  </div>
                </header>

                <div className="pf-hero__bento" role="group" aria-label="Quote summary">
                  <div className="pf-hero__tile">
                    <span className="pf-hero__tile-icon">
                      <PfHeroStatIcon variant="total" />
                    </span>
                    <span className="pf-hero__tile-val" aria-live="polite">
                      {quotesLoading ? '—' : quoteInsights.total}
                    </span>
                    <span className="pf-hero__tile-label">Total quotes</span>
                  </div>
                  <div className="pf-hero__tile pf-hero__tile--accent">
                    <span className="pf-hero__tile-icon">
                      <PfHeroStatIcon variant="due" />
                    </span>
                    <span className="pf-hero__tile-val" aria-live="polite">
                      {quotesLoading ? '—' : quoteInsights.paymentDue}
                    </span>
                    <span className="pf-hero__tile-label">Payment due</span>
                  </div>
                  <div className="pf-hero__tile">
                    <span className="pf-hero__tile-icon">
                      <PfHeroStatIcon variant="wait" />
                    </span>
                    <span className="pf-hero__tile-val" aria-live="polite">
                      {quotesLoading ? '—' : quoteInsights.awaitingPrice}
                    </span>
                    <span className="pf-hero__tile-label">Awaiting price</span>
                  </div>
                  <div className="pf-hero__tile pf-hero__tile--success">
                    <span className="pf-hero__tile-icon">
                      <PfHeroStatIcon variant="done" />
                    </span>
                    <span className="pf-hero__tile-val" aria-live="polite">
                      {quotesLoading ? '—' : quoteInsights.completed}
                    </span>
                    <span className="pf-hero__tile-label">Completed</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="pf-settings-card" aria-labelledby="profile-settings-heading">
              <h2 id="profile-settings-heading" className="pf-settings-card__title">
                Settings
              </h2>
              <ProfileAppearanceSettings />
            </section>
          </aside>

          <div className="profile-app__dash-main">
            <section
              id="quote-history"
              className="profile-dash__quotes profile-history profile-history--pro"
              aria-labelledby="quote-history-heading"
            >
              {quotesError && (
                <div className="profile-history-error-wrap" role="alert">
                  <p className="profile-history-error">{quotesError}</p>
                  <button
                    type="button"
                    onClick={() => refetch()}
                    className="profile-btn profile-btn--secondary profile-history-retry"
                  >
                    Retry
                  </button>
                </div>
              )}
              {quotesLoading ? (
                <LoadingSkeleton />
              ) : quotes.length === 0 ? (
                <div className="profile-history-empty">
                  <div className="profile-empty-icon" aria-hidden />
                  <p>No quotes yet.</p>
                  <p className="profile-history-empty-hint">
                    Submit a quote while signed in and it will appear here with status and price.
                  </p>
                  <Link href="/quote" className="profile-btn profile-btn--primary profile-btn--empty-cta">
                    Get your first quote
                  </Link>
                </div>
              ) : (
                <>
                  {payError ? (
                    <div className="profile-pay-error" role="alert">
                      {payError}
                    </div>
                  ) : null}
                  <ol className="profile-quote-list" aria-label="Your quotes, newest first">
                    {quotes.map((q) => {
                      const k = q.quoteId || q.id;
                      return (
                        <li key={k} id={k != null ? `quote-card-${k}` : undefined}>
                          <QuoteCard q={q} onPay={handlePay} payingId={payingId} />
                        </li>
                      );
                    })}
                  </ol>
                </>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="content profile-app profile-app--busy" style={PROFILE_SHELL_STYLE} aria-busy="true">
          <Header />
          <p style={{ padding: '2rem 0' }}>Loading…</p>
        </div>
      }
    >
      <ProfilePageContent />
        <Footer />
    </Suspense>
  );
}
