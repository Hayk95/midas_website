import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { apiUrl, resolveFileUrl } from '@/lib/api';
import { notFound } from 'next/navigation';

function absoluteImageUrl(url) {
  if (!url) return null;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  const apiBase = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_SOCKET_URL || '';
  if (apiBase && url.startsWith('/')) return `${apiBase.replace(/\/$/, '')}${url}`;
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://midaswaylogistics.com';
  return url.startsWith('/') ? `${base}${url}` : `${base}/${url}`;
}

async function fetchArticleBySlug(slug) {
  const res = await fetch(apiUrl(`/api/news/by-slug/${slug}`), { next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}

export async function generateMetadata({ params }) {
  const article = await fetchArticleBySlug(params.slug);
  if (!article) return { title: 'Article Not Found | Midas Way' };
  const canonicalUrl = `https://midaswaylogistics.com/news/${article.slug}`;
  const shareTitle = article.title;
  const shareDescription = article.excerpt || article.title;
  const shareImage = absoluteImageUrl(article.coverImage);
  return {
    title: `${shareTitle} | Midas Way`,
    description: shareDescription,
    openGraph: {
      title: shareTitle,
      description: shareDescription,
      url: canonicalUrl,
      siteName: 'Midas Way',
      type: 'article',
      ...(shareImage
        ? {
            images: [
              {
                url: shareImage,
                width: 1200,
                height: 630,
                alt: shareTitle,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description: shareDescription,
      ...(shareImage ? { images: [shareImage] } : {}),
    },
    alternates: { canonical: canonicalUrl },
  };
}

function formatDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function estimateReadMinutes(html) {
  const text = (html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!text) return null;
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function breadcrumbTitle(title, max = 42) {
  if (!title || title.length <= max) return title;
  return `${title.slice(0, max - 1)}…`;
}

function ShareLinks({ articleUrl, title, stack, panel }) {
  return (
    <div
      className={[
        'nw-post__social',
        stack ? 'nw-post__social--stack' : '',
        panel ? 'nw-article__social' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(articleUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="nw-post__social-btn"
        aria-label="Share on X"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="nw-post__social-btn"
        aria-label="Share on Facebook"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden>
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
        </svg>
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="nw-post__social-btn"
        aria-label="Share on LinkedIn"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden>
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" />
        </svg>
      </a>
    </div>
  );
}

export default async function NewsArticlePage({ params }) {
  const article = await fetchArticleBySlug(params.slug);
  if (!article) notFound();

  let related = [];
  try {
    const res = await fetch(apiUrl('/api/news?limit=4'), { next: { revalidate: 60 } });
    const data = await res.json().catch(() => ({}));
    const all = data?.articles || [];
    related = all
      .filter(a => a.slug !== article.slug)
      .slice(0, 3)
      .map(a => ({
        ...a,
        _id: (a._id || a.id || '').toString(),
        createdAt: a.createdAt ? (typeof a.createdAt === 'string' ? a.createdAt : a.createdAt?.toISO?.()) : null,
      }));
  } catch {}

  const articleUrl = `https://midaswaylogistics.com/news/${article.slug}`;
  const readMin = estimateReadMinutes(article.content);
  const hasCover = Boolean(article.coverImage);

  const metaLine = (
    <div className="nw-article__meta">
      <time dateTime={article.createdAt}>{formatDate(article.createdAt)}</time>
      {readMin != null && (
        <>
          <span className="nw-article__meta-dot" aria-hidden>
            ·
          </span>
          <span>{readMin} min read</span>
        </>
      )}
    </div>
  );

  const tagsBlock =
    article.tags?.length > 0 ? (
      <ul className="nw-article__tags">
        {article.tags.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    ) : null;

  const titleMeta = (
    <div className="nw-article__title-meta">
      {metaLine}
      {tagsBlock}
    </div>
  );

  const shareMob = (
    <div className="nw-article__share nw-article__share--mob">
      <span className="nw-article__share-label">Share</span>
      <ShareLinks articleUrl={articleUrl} title={article.title} panel />
    </div>
  );

  const articleColumn = (
    <>
      <aside className="nw-post__rail" aria-label="Share article">
        <div className="nw-post__rail-inner">
          <p className="nw-post__rail-label">Share</p>
          <ShareLinks articleUrl={articleUrl} title={article.title} stack panel />
        </div>
      </aside>
      <article className="nw-post__article">
        {article.content ? (
          <div className="nw-post__prose" dangerouslySetInnerHTML={{ __html: article.content }} />
        ) : (
          <p className="nw-post__empty">No content available for this article.</p>
        )}
      </article>
    </>
  );

  const relatedSection =
    related.length > 0 ? (
      <section className="nw-post__more nw-article__more" aria-labelledby="nw-post-more-title">
        <div className="nw-post__container">
          <div className="nw-post__more-head nw-article__more-head">
            <span className="nw-article__more-eyebrow">Discover</span>
            <h2 id="nw-post-more-title" className="nw-post__more-title">
              Continue reading
            </h2>
            <p className="nw-post__more-sub">Hand-picked stories from Midas Way</p>
          </div>
          <ul className="nw-post__more-grid">
            {related.map(a => (
              <li key={a._id}>
                <Link href={`/news/${a.slug}`} className="nw-post-card">
                  <div className="nw-post-card__media">
                    {a.coverImage ? (
                      <img src={resolveFileUrl(a.coverImage)} alt="" />
                    ) : (
                      <div className="nw-post-card__ph" aria-hidden>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="nw-post-card__body">
                    <div className="nw-post-card__meta">
                      <time dateTime={a.createdAt}>{formatDate(a.createdAt)}</time>
                      {a.tags?.[0] && <span className="nw-post-card__pill">{a.tags[0]}</span>}
                    </div>
                    <h3 className="nw-post-card__title">{a.title}</h3>
                    <span className="nw-post-card__cta">
                      Read article
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="nw-post__more-footer">
            <Link href="/news" className="nw-post__more-link">
              View all articles
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    ) : null;

  return (
    <>
      <Header />
      <main className={`nw-article ${hasCover ? 'nw-article--cover' : 'nw-article--no-cover'}`}>
        {hasCover ? (
          <>
            <header className="nw-article__hero nw-article__hero--fullscreen">
              <div className="nw-article__hero-visual">
                <img src={resolveFileUrl(article.coverImage)} alt="" className="nw-article__hero-img" />
                <div className="nw-article__hero-scrim" aria-hidden />
              </div>
              <div className="nw-article__hero-frame">
                <div className="nw-post__container nw-article__hero-main">
                  <p className="nw-article__kicker">News &amp; insights</p>
                  <h1 className="nw-article__title">{article.title}</h1>
                  {titleMeta}
                  {shareMob}
                </div>
              </div>
            </header>
            <div className="content content--nw">
              <div className="nw-post__body nw-article__body">
                <div className="nw-post__container nw-post__grid">{articleColumn}</div>
              </div>
              {relatedSection}
            </div>
          </>
        ) : (
          <div className="content content--nw">
            <div className="nw-article__plain">
              <div className="nw-post__container nw-article__plain-inner">
                <nav className="nw-article__toolbar" aria-label="Breadcrumb">
                  <div className="nw-article__crumbs">
                    <Link href="/">Home</Link>
                    <span className="nw-article__crumb-sep">/</span>
                    <Link href="/news">News</Link>
                    <span className="nw-article__crumb-sep">/</span>
                    <span className="nw-article__crumb-current">{breadcrumbTitle(article.title)}</span>
                  </div>
                </nav>
                <header className="nw-article__head">
                  <p className="nw-article__kicker">News &amp; insights</p>
                  <h1 className="nw-article__title">{article.title}</h1>
                  {titleMeta}
                  {shareMob}
                </header>
              </div>
              <div className="nw-post__body nw-article__body nw-article__body--plain">
                <div className="nw-post__container nw-post__grid">{articleColumn}</div>
              </div>
            </div>
            {relatedSection}
          </div>
        )}
      </main>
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
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
