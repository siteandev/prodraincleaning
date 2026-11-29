'use client';
import { useState } from 'react';

/**
 * Click-to-load Google My Maps embed. The real iframe pulls ~190 KB of Maps JS, which
 * dragged the /contact mobile PageSpeed score to 68 (FCP/LCP 5.2s). Nothing loads until
 * the visitor taps the placeholder.
 */
export default function MapFacade({ src, title }: { src: string; title: string }) {
  const [show, setShow] = useState(false);
  if (show) {
    return (
      <iframe
        title={title}
        src={src}
        width="100%"
        height="480"
        style={{ border: 0, marginTop: '-80px', display: 'block' }}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        aria-label="Google map showing Winnipeg and 100km service area"
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setShow(true)}
      aria-label="Load the service area map"
      className="w-full h-full flex flex-col items-center justify-center gap-3 text-center px-6"
      style={{
        background: 'linear-gradient(135deg, var(--brand-900) 0%, var(--brand-700) 100%)',
        color: '#fff',
        cursor: 'pointer',
        border: 0,
      }}
    >
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Winnipeg + 100 km service area</span>
      <span style={{ fontSize: '0.9rem', opacity: 0.85 }}>Tap to view the map</span>
    </button>
  );
}
