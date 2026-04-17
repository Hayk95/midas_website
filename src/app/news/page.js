import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { apiUrl, resolveFileUrl } from '@/lib/api';

export const metadata = {
  title: 'News & Updates | Midas Way',
  description: 'Latest news, tips, and updates from Midas Way about shipping, transport, and the logistics industry.',
  openGraph: {
    title: 'News & Updates | Midas Way',
    description: 'Latest news and updates from Midas Way.',
    url: 'https://midaswaylogistics.com/news',
    siteName: 'Midas Way',
    type: 'website',
  },
  alternates: { canonical: 'https://midaswaylogistics.com/news' },
};

function formatDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default async function NewsPage() {
  let articles = [];
  try {
    const res = await fetch(apiUrl('/api/news'), { next: { revalidate: 60 } });
    const data = await res.json().catch(() => ({}));
    const raw = data?.articles || [];
    articles = raw.map(a => ({
      ...a,
      _id: (a._id || a.id || '').toString(),
      createdAt: a.createdAt ? (typeof a.createdAt === 'string' ? a.createdAt : a.createdAt?.toISO?.()) : null,
      updatedAt: a.updatedAt ? (typeof a.updatedAt === 'string' ? a.updatedAt : a.updatedAt?.toISO?.()) : null,
    }));
  } catch (err) {
    console.error('Failed to fetch news:', err);
  }

  const featured = articles[0] || null;
  const rest = articles.slice(1);

  return (
    <>
      <Header />

      <div className="content content--nw">
        <div className="nw-page">
          {/* Hero */}
          

          {/* Articles: featured + grid */}
          <section className="nw-page__articles" aria-label="Articles">
            {articles.length === 0 ? (
              <div className="nw-page__empty">
                <div className="nw-page__empty-icon" aria-hidden>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
                  </svg>
                </div>
                <p className="nw-page__empty-text">No articles yet. Check back soon.</p>
              </div>
            ) : (
              <>
                {/* Featured (first article) */}
                {featured && (
                  <div className="nw-page__featured">
                    <Link href={`/news/${featured.slug}`} className="nw-page__featured-card">
                      <div className="nw-page__featured-media">
                        {featured.coverImage ? (
                          <img src={resolveFileUrl(featured.coverImage)} alt={featured.title} />
                        ) : (
                          <div className="nw-page__featured-placeholder" aria-hidden>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="nw-page__featured-body">
                        <span className="nw-page__featured-badge">Latest</span>
                        <div className="nw-page__featured-meta">
                          <time dateTime={featured.createdAt}>{formatDate(featured.createdAt)}</time>
                          {featured.tags?.[0] && <span className="nw-page__featured-tag">{featured.tags[0]}</span>}
                        </div>
                        <h2 className="nw-page__featured-title">{featured.title}</h2>
                        {featured.excerpt && <p className="nw-page__featured-excerpt">{featured.excerpt}</p>}
                        <span className="nw-page__featured-cta">
                          Read article
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </span>
                      </div>
                    </Link>
                  </div>
                )}

                {/* Rest of articles */}
                {rest.length > 0 && (
                  <div className="nw-page__grid-wrap">
                    <h2 className="nw-page__grid-title">More articles</h2>
                    <ul className="nw-page__grid">
                      {rest.map((a) => (
                        <li key={a._id}>
                          <Link href={`/news/${a.slug}`} className="nw-page__card">
                            <div className="nw-page__card-media">
                              {a.coverImage ? (
                                <img src={resolveFileUrl(a.coverImage)} alt={a.title} />
                              ) : (
                                <div className="nw-page__card-placeholder" aria-hidden>
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
                                  </svg>
                                </div>
                              )}
                            </div>
                            <div className="nw-page__card-body">
                              <div className="nw-page__card-meta">
                                <time dateTime={a.createdAt}>{formatDate(a.createdAt)}</time>
                                {a.tags?.[0] && <span className="nw-page__card-tag">{a.tags[0]}</span>}
                              </div>
                              <h3 className="nw-page__card-title">{a.title}</h3>
                              {a.excerpt && <p className="nw-page__card-excerpt">{a.excerpt}</p>}
                              <span className="nw-page__card-link">
                                Read more
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                              </span>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </div>

      {/* CTA */}
      <section className="sec sec--cta">
        <div className="cta__bg">
          <div className="cta__orb cta__orb--1" />
          <div className="cta__orb cta__orb--2" />
          <div className="cta__orb cta__orb--3" />
          <div className="cta__grid-bg" />
        </div>
        <div className="cta__inner">
          <h2 className="cta__title">Ready to Ship?</h2>
          <p className="cta__desc">Get an instant, free quote today. No credit card required.</p>
          <Link href="/quote" className="cta__btn">
            <span>Get Your Free Quote</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
