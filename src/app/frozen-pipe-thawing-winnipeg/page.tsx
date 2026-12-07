import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import TrustStrip from '@/components/TrustStrip';
import ServiceAreaStrip from '@/components/ServiceAreaStrip';
import FinalCTABand from '@/components/FinalCTABand';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import PhoneLink from '@/components/PhoneLink';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://prodraincleaning.ca';

const D = {
  "slug": "frozen-pipe-thawing-winnipeg",
  "title": "Frozen Pipe Thawing & Burst Pipe Plumber Winnipeg | 24/7",
  "description": "Frozen pipes or a burst pipe in Winnipeg? 24/7 frozen pipe thawing with no open flame, burst pipe and water line repair, frozen drains cleared. Upfront price.",
  "crumb": "Frozen Pipe Thawing",
  "serviceType": "Frozen Pipe Thawing and Burst Pipe Repair",
  "heroAlt": "Plumber working on a frozen line in a Winnipeg basement in winter",
  "h1": "Frozen Pipe Thawing and Burst Pipe Help in Winnipeg, 24/7",
  "heroText": "No water at the tap on a minus 30 morning, a pipe that has split, or a drain that froze overnight. We thaw frozen pipes safely, repair burst pipes and water lines, and clear frozen drains across Winnipeg, day and night, all winter.",
  "whatsapp": "Hi, I think my pipes are frozen",
  "introH2": "What Should I Do If My Pipes Are Frozen?",
  "intro": [
    "Leave the frozen tap open so water can flow as it thaws, and open the cabinet doors under sinks on outside walls to let warm air in. Warm an exposed pipe gently with a hair dryer, starting at the tap end and working back. Never use an open flame or a torch: it is a fire hazard around wood framing and can split the pipe. If the frozen section is inside a wall or ceiling, or you cannot find it, call.",
    "If a pipe has already burst, shut off the main water valve first, usually where the water line comes into the basement, then open a tap on the lowest floor to drain the system. Turn off power to anything the water is reaching. Then call us and we will repair the damaged section."
  ],
  "seeAlso": [
    {
      "label": "Frozen pipes and drains: how to thaw them safely",
      "href": "/blog/frozen-pipes-winnipeg-how-to-thaw-safely"
    },
    {
      "label": "Burst pipe emergency: what to do",
      "href": "/blog/burst-pipe-emergency-what-to-do"
    },
    {
      "label": "Does home insurance cover frozen pipes in Manitoba?",
      "href": "/blog/does-home-insurance-cover-frozen-pipes-manitoba"
    }
  ],
  "whenH2": "Signs of a Frozen or Burst Pipe",
  "when": [
    "No water, or only a trickle, from one or more taps in a cold snap",
    "Frost on an exposed pipe, or a bulge or split in it",
    "Water stains, dripping or a sudden puddle near a wall or ceiling",
    "A drain that stops draining during very cold weather",
    "The sump pump runs but water does not leave the discharge line"
  ],
  "calloutTitle": "Pipe burst? Shut off the main water valve, then call.",
  "calloutBody": "We answer 24/7 through every Winnipeg winter. A real person picks up and we dispatch.",
  "includedH2": "What a Frozen Pipe Call Includes",
  "included": [
    {
      "title": "Find the frozen section",
      "body": "We trace the line to find where it froze, often on an outside wall, in a crawl space or near an unheated garage or addition."
    },
    {
      "title": "Thaw it safely",
      "body": "Controlled heat, never an open flame, and the line is checked for splits as the water starts to move."
    },
    {
      "title": "Repair burst pipes and water lines",
      "body": "Split or cracked sections are cut out and replaced, and the line is pressure-checked before the water goes back on."
    },
    {
      "title": "Stop it happening again",
      "body": "We point out the cold spots and what would keep that pipe from freezing next time."
    }
  ],
  "processH2": "How a Frozen Pipe Job Works",
  "steps": [
    {
      "title": "Call us",
      "body": "Tell us what has no water, or where the leak is. A real person answers 24/7."
    },
    {
      "title": "What to do right now",
      "body": "We talk you through the main shutoff and keeping the damage down while we are on the way."
    },
    {
      "title": "Flat price in writing",
      "body": "You approve a firm price before we start."
    },
    {
      "title": "Thaw and repair",
      "body": "The line is thawed safely and any damaged section is repaired."
    },
    {
      "title": "Water back on and checked",
      "body": "We turn the water on, check for leaks and make sure every fixture runs."
    }
  ],
  "faqH2": "Frozen Pipe Questions, Answered",
  "faqs": [
    {
      "q": "How long can pipes stay frozen before they burst?",
      "a": "There is no safe number of hours. Pressure builds between the ice and the closed tap, and a pipe can split within hours in a hard cold snap. Thaw it as soon as you find it, and keep the tap open while you do."
    },
    {
      "q": "Is it safe to thaw a frozen pipe with a torch?",
      "a": "No. An open flame is one of the most common causes of house fires during cold snaps, and it can also split or melt the pipe. Use gentle heat, or call us."
    },
    {
      "q": "My drain froze, not my water pipe. Do you handle that?",
      "a": "Yes. A drain that stops draining in a deep freeze can be frozen, or partly clogged and then iced over. We find which, and clear it. Our guide to frozen pipes and drains explains how to tell the difference."
    },
    {
      "q": "Does home insurance cover a burst pipe?",
      "a": "Policies vary. Sudden damage from a burst pipe is often covered, while damage from a pipe left unheated may not be. Check with your insurer or broker, and take photos before cleanup."
    },
    {
      "q": "Can you come out tonight?",
      "a": "Yes, every night of the winter. Call +1 (204) 399-4413 and a real person answers."
    }
  ],
  "related": [
    {
      "title": "Emergency Plumber & Drain Cleaning 24/7",
      "desc": "Burst pipe, flooding or sewer backup. We answer, dispatch and fix it.",
      "href": "/emergency-drain-plumbing-winnipeg"
    },
    {
      "title": "Plumbing Services",
      "desc": "Leaks, pipe and water line repair, faucets, toilets and more.",
      "href": "/plumbing-services-winnipeg"
    },
    {
      "title": "Sump Pump Installation",
      "desc": "Discharge lines routed so they do not freeze, plus battery backups.",
      "href": "/sump-pump-installation-winnipeg"
    },
    {
      "title": "Clogged Drain Cleaning",
      "desc": "Drains cleared same-day, including ones that iced up in a cold snap.",
      "href": "/drain-cleaning-winnipeg"
    }
  ],
  "contactH2": "Book Frozen Pipe Help in Winnipeg"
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
    images: [{ url: 'https://prodraincleaning.ca/assets/images/og/og-emergency-drain-plumbing.jpg', width: 1200, height: 630 }],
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
  name: D.h1,
  url: pageUrl,
  provider: { '@id': `${baseUrl}/#business` },
  areaServed: [
    { '@type': 'Place', name: 'Winnipeg, MB' },
    { '@type': 'Place', name: 'Selkirk, MB' },
    { '@type': 'Place', name: 'St. Norbert, MB' },
    { '@type': 'Place', name: 'Headingley, MB' },
    { '@type': 'Place', name: 'Oak Bluff, MB' },
    { '@type': 'Place', name: 'Lorette, MB' },
    { '@type': 'Place', name: 'Niverville, MB' },
    { '@type': 'Place', name: 'Steinbach, MB' },
    { '@type': 'Place', name: 'Stonewall, MB' },
    { '@type': 'Place', name: 'East St. Paul, MB' },
    { '@type': 'Place', name: 'West St. Paul, MB' },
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
        href="/assets/images/jobs/job-floor-drain-cable-bg-tiny.webp"
        imageSrcSet="/assets/images/jobs/job-floor-drain-cable-bg-tiny.webp 96w"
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
              srcSet="/assets/images/jobs/job-floor-drain-cable-bg-tiny.webp 96w"
              sizes="100vw"
            />
            <img
              src="/assets/images/jobs/job-floor-drain-cable-bg-tiny.webp"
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

        <FinalCTABand />
      </main>

      <Footer />
      <MobileActionBar />
    </>
  );
}
