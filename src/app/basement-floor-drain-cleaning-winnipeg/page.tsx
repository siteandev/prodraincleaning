import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import TrustStrip from '@/components/TrustStrip';
import ServiceAreaStrip from '@/components/ServiceAreaStrip';
import GoogleReviews from '@/components/GoogleReviews';
import FinalCTABand from '@/components/FinalCTABand';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import PhoneLink from '@/components/PhoneLink';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://prodraincleaning.ca';

const D = {
  "slug": "basement-floor-drain-cleaning-winnipeg",
  "title": "Basement Floor Drain Cleaning Winnipeg | 24/7 Unclogging",
  "description": "Clogged basement floor drain in Winnipeg? We unclog basement and floor drains 24/7, check the line on camera, and give you a flat price before we start.",
  "crumb": "Basement Floor Drain Cleaning",
  "serviceType": "Basement Floor Drain Cleaning",
  "heroAlt": "Unclogging a clogged basement floor drain in Winnipeg",
  "h1": "Basement Floor Drain Cleaning in Winnipeg, Open 24/7",
  "heroText": "Water pooling around the basement floor drain, a sewage smell, or the drain backing up when the washer empties? We unclog basement floor drains across Winnipeg day and night, find out why it blocked, and show you the line on camera.",
  "whatsapp": "Hi, my basement floor drain is clogged",
  "introH2": "Do I Need Professional Drain Cleaning for a Basement Backup?",
  "intro": [
    "If more than one fixture is affected, water is coming up through the floor drain, or the backup smells like sewage, yes: call a drain cleaner, because the blockage is usually in the main line past the floor drain, where a plunger or store-bought snake cannot reach. A single slow floor drain with no odour and no backup can sometimes be cleared by removing the grate and cleaning out the trap, but if it comes back, the line needs to be cleaned properly.",
    "Your basement floor drain sits at the lowest point of the house, so it is the first place a blocked main sewer line shows itself. We clear the drain and the line behind it, then camera the pipe so you know whether it was grease and debris, roots, or a damaged section that needs a different plan."
  ],
  "seeAlso": [
    {
      "label": "Basement floor drain clogged: what is wrong?",
      "href": "/blog/basement-floor-drain-clogged-whats-wrong"
    },
    {
      "label": "Basement drain gurgling when the toilet flushes",
      "href": "/blog/basement-drain-gurgling-when-toilet-flushes"
    },
    {
      "label": "Main sewer line unclogging",
      "href": "/main-sewer-line-unclogging-winnipeg"
    }
  ],
  "whenH2": "Signs Your Basement Floor Drain Needs Cleaning",
  "when": [
    "Water pools around the floor drain or comes up through it",
    "The floor drain backs up when the washing machine drains or a toilet flushes",
    "Gurgling from the floor drain when upstairs fixtures run",
    "A sewage smell coming from the basement drain",
    "The drain has been snaked before and keeps blocking again"
  ],
  "calloutTitle": "Sewage coming up through the basement drain? Stop running water and call us.",
  "calloutBody": "We run 24/7 emergency service. A real person answers and we dispatch immediately.",
  "includedH2": "What a Basement Floor Drain Cleaning Visit Includes",
  "included": [
    {
      "title": "Find where the blockage is",
      "body": "We work out whether the problem is the floor drain itself or the main sewer line it ties into."
    },
    {
      "title": "Clear the drain and the line",
      "body": "The blockage is cleared from the floor drain through to the main line, not just pushed further down."
    },
    {
      "title": "Camera check of the line",
      "body": "We look at the pipe on screen so you can see what caused the backup and whether the line is sound."
    },
    {
      "title": "Honest advice on next steps",
      "body": "If roots or a damaged section are the cause, we explain the options before anything else is done."
    }
  ],
  "processH2": "How a Basement Floor Drain Job Works",
  "steps": [
    {
      "title": "Call and describe the problem",
      "body": "Tell us what the drain is doing and which fixtures are affected. A real person answers 24/7."
    },
    {
      "title": "We dispatch",
      "body": "A technician comes to your home in Winnipeg or the surrounding communities."
    },
    {
      "title": "Flat price in writing",
      "body": "You approve a firm number on site before we start. No hourly meter."
    },
    {
      "title": "Clear and verify",
      "body": "We clear the drain and the line behind it, then check it on camera."
    },
    {
      "title": "Footage and prevention tips",
      "body": "You see the result and get our straight view on how to stop it happening again."
    }
  ],
  "faqH2": "Basement Floor Drain Questions, Answered",
  "faqs": [
    {"q": "How often should a basement floor drain be cleaned?", "a": "Only when it shows signs: slow draining, gurgling, a sewer smell or water coming up. Keep water in the trap so it does not dry out, and check it before spring melt. If it backs up more than once, have the line checked on camera."},
    {"q": "How much does it cost to unclog a basement floor drain?", "a": "Because the floor drain sits close to the main line, it is usually priced like a main drain job rather than a single sink. We give you a range on the phone and a flat price on site before we start."},
    {"q": "What is the drain in your basement floor called?", "a": "A floor drain. It connects to your home's main sewer line through a trap, and many Winnipeg homes also have a backwater valve on that line to stop sewage flowing back in."},
    {
      "q": "Do I need professional drain cleaning for basement backups?",
      "a": "Usually, yes. If water is coming up through the floor drain, several fixtures are slow, or it smells like sewage, the blockage is typically in the main line past the floor drain, which a plunger or small snake cannot reach."
    },
    {
      "q": "Why is my basement floor drain backing up?",
      "a": "The most common causes are a blocked main sewer line (grease, wipes, debris or roots), a dried-out or clogged trap, or heavy rain overloading the system. Because the floor drain is the lowest drain in the house, it backs up first when the line downstream is blocked."
    },
    {
      "q": "Why does my basement floor drain gurgle when I flush the toilet?",
      "a": "Gurgling usually means air is being pushed through the trap because water cannot flow freely down the line, which often points to a partial blockage in the main drain or a venting problem. It is worth having checked before it becomes a full backup."
    },
    {
      "q": "How much does basement floor drain cleaning cost in Winnipeg?",
      "a": "It depends on where the blockage is, access, and what is causing it. The price is confirmed upfront, on the call and in writing on site, before any work starts."
    },
    {
      "q": "Can you come out tonight?",
      "a": "Yes. We run 24/7 emergency service. Call +1 (204) 399-4413 and a real person answers."
    }
  ],
  "related": [
    {
      "title": "Main Sewer Line Unclogging",
      "desc": "Multiple fixtures backing up at once points to the main line. Cleared and checked on camera.",
      "href": "/main-sewer-line-unclogging-winnipeg"
    },
    {
      "title": "Clogged Drain Cleaning",
      "desc": "Kitchen sinks, tubs, showers, toilets, floor drains and laundry lines cleared same-day.",
      "href": "/drain-cleaning-winnipeg"
    },
    {
      "title": "Sump Pump Repair",
      "desc": "Sump pump not running or the pit filling up? Repair and replacement, 24/7.",
      "href": "/sump-pump-repair-winnipeg"
    },
    {
      "title": "24/7 Emergency Service",
      "desc": "Sewage backup, flooding, or a drain that can't wait. We answer, dispatch and fix it.",
      "href": "/emergency-drain-plumbing-winnipeg"
    }
  ],
  "contactH2": "Book Basement Floor Drain Cleaning in Winnipeg"
};

const pageUrl = `${baseUrl}/${D.slug}`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: D.title,
  description: D.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: D.title,
    description: D.description,
    url: pageUrl,
    siteName: 'Pro Drain Cleaning',
    images: [{ url: 'https://prodraincleaning.ca/assets/images/og/og-main-sewer-line.jpg', width: 1200, height: 630 }],
    locale: 'en_CA',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
    { '@type': 'ListItem', position: 2, name: D.crumb, item: pageUrl },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: D.serviceType,
  provider: { '@id': `${baseUrl}/#business` },
  areaServed: [
    { '@type': 'City', name: 'Winnipeg' },
    { '@type': 'City', name: 'Selkirk' },
    { '@type': 'Place', name: 'St. Norbert' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: D.faqs.map((f: { q: string; a: string }) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/assets/images/jobs/job-under-slab-drain-line-bg-tiny.webp"
        imageSrcSet="/assets/images/jobs/job-under-slab-drain-line-bg-tiny.webp 96w"
        imageSizes="100vw"
        fetchPriority="high"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <AnnouncementBar />
      <Header />

      <main id="main-content" className="mobile-pb">
        <nav className="container-wide py-3 text-sm" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2" style={{ color: 'var(--muted)' }}>
            <li><Link href="/" className="hover:underline" style={{ color: 'var(--orange-600)' }}>Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" style={{ color: 'var(--ink)' }}>{D.crumb}</li>
          </ol>
        </nav>

        <section
          className="relative w-full flex items-center overflow-hidden"
          style={{ minHeight: 'clamp(500px, 70vh, 760px)', background: 'linear-gradient(135deg, var(--brand-900) 0%, var(--brand-700) 100%)' }}
          aria-labelledby="page-hero-h1"
        >
          <picture className="absolute inset-0 z-0 opacity-20" aria-hidden="true">
            <source
              type="image/webp"
              srcSet="/assets/images/jobs/job-under-slab-drain-line-bg-tiny.webp 96w"
              sizes="100vw"
            />
            <img
              src="/assets/images/jobs/job-under-slab-drain-line-bg-tiny.webp"
              alt={D.heroAlt}
              width={1280}
              height={720}
              loading="eager"
              fetchPriority="high"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
            />
          </picture>
          <div className="absolute inset-0 z-0" style={{ background: 'rgba(11,79,108,0.84)' }} aria-hidden="true" />
          <div className="container-wide relative z-10 py-20">
            <div className="max-w-3xl">
              <p className="text-xs font-700 uppercase tracking-widest mb-4" style={{ color: 'var(--orange-500)', fontWeight: 700, letterSpacing: '0.15em' }}>
                WINNIPEG · SELKIRK · ST. NORBERT · 100 KM AROUND — OPEN 24/7
              </p>
              <h1 id="page-hero-h1" className="text-white mb-5" style={{ fontWeight: 800 }}>{D.h1}</h1>
              <p className="text-xl leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.88)' }}>{D.heroText}</p>
              <div className="flex flex-col sm:flex-row gap-3 mb-5">
                <PhoneLink className="btn-primary shimmer-btn text-base">Call Now — +1 (204) 399-4413</PhoneLink>
                <Link href={`https://wa.me/12043994413?text=${encodeURIComponent(D.whatsapp)}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base">WhatsApp Us</Link>
                <Link href="#page-contact" className="btn-secondary-white text-base">Get Estimate</Link>
              </div>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>Open 24/7 · Winnipeg + 100 km</p>
            </div>
          </div>
        </section>

        <TrustStrip />

        <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="mb-5" style={{ color: 'var(--navy-900)' }}>{D.introH2}</h2>
            {D.intro.map((p: string, i: number) => (
              <p key={i} className="text-lg leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>{p}</p>
            ))}
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              {D.seeAlso.map((l: { label: string; href: string }, i: number) => (
                <span key={l.href}>{i > 0 ? ' · ' : ''}<Link href={l.href} style={{ color: 'var(--brand-700)' }}>{l.label}</Link></span>
              ))}
            </p>
          </div>
        </section>

        <section className="section-padding" style={{ backgroundColor: 'var(--navy-100)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="mb-6" style={{ color: 'var(--navy-900)' }}>{D.whenH2}</h2>
            <ul className="flex flex-col gap-3 mb-8">
              {D.when.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-base" style={{ color: 'var(--ink)' }}>
                  <span className="trust-item-check mt-0.5 flex-shrink-0" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="rounded-brand p-6 text-center" style={{ backgroundColor: 'var(--orange-100)', border: '1.5px solid var(--orange-600)' }}>
              <p className="font-700 text-lg mb-3" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>{D.calloutTitle}</p>
              <p className="mb-4" style={{ color: 'var(--muted)' }}>{D.calloutBody}</p>
              <PhoneLink className="btn-primary shimmer-btn">Call +1 (204) 399-4413 Now</PhoneLink>
            </div>
          </div>
        </section>

        <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="text-center mb-10" style={{ color: 'var(--navy-900)' }}>{D.includedH2}</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {D.included.map((c: { title: string; body: string }, i: number) => (
                <div key={i} className="card-base p-6">
                  <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>{c.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding" style={{ backgroundColor: 'var(--navy-100)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="text-center mb-10" style={{ color: 'var(--navy-900)' }}>{D.processH2}</h2>
            <div className="flex flex-col gap-5">
              {D.steps.map((s: { title: string; body: string }, i: number) => (
                <div key={i} className="flex gap-5 items-start">
                  <div className="step-number flex-shrink-0 w-16 text-center">{String(i + 1).padStart(2, '0')}</div>
                  <div className="card-base p-6 flex-1">
                    <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>{s.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <PhoneLink className="btn-primary shimmer-btn">Book Now — Call +1 (204) 399-4413</PhoneLink>
            </div>
          </div>
        </section>

        <section className="section-padding" style={{ backgroundColor: 'var(--navy-900)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="text-center mb-10 text-white">Why Winnipeg Calls Pro Drain Cleaning</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { title: 'Drains and sewers are all we do', body: 'Not a sideline between furnace calls. Specialists solve in one visit what generalists solve in three.' },
                { title: 'Answered 24/7 by a real person', body: 'Nights, weekends, Christmas, −35°C. No answering service, no callback queue.' },
                { title: 'Upfront flat-rate pricing', body: 'You approve the number before we start. No hourly meter running while we diagnose.' },
                { title: 'Camera-verified results', body: 'We show you the line on screen and send you the video. Proof, not promises.' },
              ].map((tile, i) => (
                <div key={i} className="rounded-brand p-6" style={{ backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                  <h3 className="font-700 text-lg mb-2 text-white" style={{ fontWeight: 700 }}>{tile.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.72)' }}>{tile.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ServiceAreaStrip />

        <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="text-center mb-10" style={{ color: 'var(--navy-900)' }}>{D.faqH2}</h2>
            <div className="flex flex-col gap-3">
              {D.faqs.map((item: { q: string; a: string }, i: number) => (
                <details key={i} className="accordion-item" style={{ listStyle: 'none' }}>
                  <summary className="accordion-trigger" style={{ cursor: 'pointer', listStyle: 'none' }}>
                    <span>{item.q}</span>
                    <svg className="accordion-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </summary>
                  <div className="accordion-body" style={{ paddingTop: '0.75rem', paddingBottom: '1rem' }}>
                    <p style={{ color: 'var(--muted)' }}>{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding" style={{ backgroundColor: 'var(--navy-100)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="mb-8" style={{ color: 'var(--navy-900)' }}>Related Services</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {D.related.map((card: { title: string; desc: string; href: string }, i: number) => (
                <Link key={i} href={card.href} className="card-base p-6 block hover:shadow-lg transition-shadow">
                  <h3 className="font-700 text-base mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>{card.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{card.desc}</p>
                  <span className="text-sm font-600 mt-3 inline-block" style={{ color: 'var(--orange-600)', fontWeight: 600 }}>Learn more →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="page-contact" className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
          <div className="container-wide max-w-2xl mx-auto text-center">
            <h2 className="mb-3" style={{ color: 'var(--navy-900)' }}>{D.contactH2}</h2>
            <p className="text-lg mb-8" style={{ color: 'var(--muted)' }}>
              Need us now? <PhoneLink className="font-700 underline" style={{ color: 'var(--orange-600)', fontWeight: 700 }}>Call +1 (204) 399-4413</PhoneLink>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PhoneLink className="btn-primary shimmer-btn">Call Now — +1 (204) 399-4413</PhoneLink>
              <Link href={`https://wa.me/12043994413?text=${encodeURIComponent(D.whatsapp)}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">WhatsApp Us</Link>
            </div>
          </div>
        </section>

        <GoogleReviews set="basement" heading="Drain Cleaning Reviews From Winnipeg Customers" />
        <FinalCTABand />
      </main>

      <Footer />
      <MobileActionBar />
    </>
  );
}
