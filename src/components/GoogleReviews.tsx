import React from 'react';
import {
  googleReviews,
  reviewSets,
  GOOGLE_MAPS_URL,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
} from '@/lib/googleReviews';

function Star({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#F59E0B" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

interface Props {
  set: keyof typeof reviewSets;
  heading?: string;
  compact?: boolean;
}

/**
 * Real Google reviews, copied word for word from the Business Profile.
 * Deliberately no Review / AggregateRating schema (see src/lib/googleReviews.ts).
 */
export default function GoogleReviews({ set, heading = 'What Winnipeg Customers Say on Google', compact = false }: Props) {
  const items = reviewSets[set].map((id) => googleReviews[id]);
  const headingId = `google-reviews-${set}`;
  if (compact) {
    return (
      <div className="mt-12" aria-labelledby={headingId}>
        <h2 id={headingId} className="mb-2">{heading}</h2>
        <p className="text-sm mb-5" style={{ color: 'var(--muted)' }}>
          Rated {GOOGLE_RATING} out of 5 from {GOOGLE_REVIEW_COUNT} Google reviews. Real customers, copied word for word.
        </p>
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map((r) => (
            <li key={r.id} className="card p-5 flex flex-col">
              <span className="flex items-center gap-1 mb-2" role="img" aria-label="5 out of 5 stars on Google">
                <Star size={14} /><Star size={14} /><Star size={14} /><Star size={14} /><Star size={14} />
              </span>
              <blockquote className="text-sm leading-relaxed flex-1" style={{ color: 'var(--navy-900)' }}>
                &ldquo;{r.text}&rdquo;
              </blockquote>
              <p className="mt-3 text-sm" style={{ color: 'var(--muted)', fontWeight: 600 }}>{r.name} · Google review</p>
            </li>
          ))}
        </ul>
        <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener" className="inline-block mt-4 text-sm hover:underline" style={{ color: 'var(--brand-700)', fontWeight: 600 }}>
          Read all {GOOGLE_REVIEW_COUNT} reviews on Google
        </a>
      </div>
    );
  }
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--brand-100)' }} aria-labelledby={headingId}>
      <div className="container-wide">
        <div className="text-center mb-8">
          <h2 id={headingId} className="mb-3" style={{ color: 'var(--navy-900)' }}>
            {heading}
          </h2>
          <p className="text-base" style={{ color: 'var(--muted)' }}>
            Rated {GOOGLE_RATING} out of 5 from {GOOGLE_REVIEW_COUNT} Google reviews. Real customers, copied word for word.
          </p>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <li
              key={r.id}
              className="rounded-xl p-6 flex flex-col"
              style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--line)' }}
            >
              <span className="flex items-center gap-1 mb-3" role="img" aria-label="5 out of 5 stars on Google">
                <Star /><Star /><Star /><Star /><Star />
              </span>
              <blockquote className="text-sm leading-relaxed flex-1" style={{ color: 'var(--navy-900)' }}>
                &ldquo;{r.text}&rdquo;
              </blockquote>
              <p className="mt-4 text-sm" style={{ color: 'var(--muted)', fontWeight: 600 }}>
                {r.name} · Google review
              </p>
            </li>
          ))}
        </ul>
        <div className="text-center mt-8">
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener"
            className="inline-block font-600 hover:underline"
            style={{ color: 'var(--brand-700)', fontWeight: 600 }}
          >
            Read all {GOOGLE_REVIEW_COUNT} reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
