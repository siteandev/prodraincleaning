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
  "slug": "sump-pump-installation-winnipeg",
  "title": "Sump Pump Installation & Replacement Winnipeg | 24/7",
  "description": "Sump pump installation and replacement in Winnipeg: new pits, pedestal and submersible pumps, battery backups, discharge lines that won't freeze. Upfront price.",
  "crumb": "Sump Pump Installation",
  "serviceType": "Sump Pump Installation and Replacement",
  "heroAlt": "Sump pump pulled from the pit for replacement in a Winnipeg basement",
  "h1": "Sump Pump Installation and Replacement in Winnipeg",
  "heroText": "A new sump pump, a replacement for one that has failed, or a battery backup so the basement stays dry when the power goes out. We size the pump to your pit and your water, install it with a check valve and a discharge line that carries water away from the foundation, and test it before we leave.",
  "whatsapp": "Hi, I need a sump pump installed or replaced",
  "introH2": "Should I Replace My Sump Pump or Repair It?",
  "intro": [
    "Replace it when the motor has burned out, the pump has failed more than once, it runs constantly and still cannot keep up, or it is old enough that you would not trust it through a spring melt. Repair makes sense when the pump itself is fine and the problem is a stuck float, a failed check valve or a blocked discharge line. We test the pump and tell you which it is before anything is bought.",
    "A sump pump only protects the basement if the whole system works: the pit, the pump, the float, the check valve and the discharge line outside. Most repeat failures we see come from a good pump installed into a bad setup, so a replacement is the right time to fix the rest of it too."
  ],
  "seeAlso": [
    {
      "label": "Sump pump repair and emergency service",
      "href": "/sump-pump-repair-winnipeg"
    },
    {
      "label": "Sump pump maintenance checklist",
      "href": "/blog/sump-pump-maintenance-checklist"
    },
    {
      "label": "Backwater valve installation",
      "href": "/backwater-valve-installation-winnipeg"
    }
  ],
  "whenH2": "Signs It Is Time for a New Sump Pump",
  "when": [
    "The pump hums but does not move water, or does not start at all",
    "It runs non-stop, or cycles on and off every few seconds",
    "Water has come over the top of the pit, or the basement has flooded",
    "The pump is many years old and has never been replaced",
    "There is no backup and your basement is finished"
  ],
  "calloutTitle": "Pit full and the pump is silent? Call now.",
  "calloutBody": "A failed sump pump in a storm or spring melt is an emergency. We answer 24/7 and can usually replace a failed pump in one visit.",
  "includedH2": "What a Sump Pump Installation Includes",
  "included": [
    {
      "title": "Right pump for the pit",
      "body": "Submersible pumps sit in the water and run quieter, which suits most finished basements. Pedestal pumps keep the motor above the water and suit narrow or shallow pits. We recommend one for your pit and your inflow."
    },
    {
      "title": "Check valve and float",
      "body": "A new check valve stops pumped water falling back into the pit, and the float is set so the pump starts and stops at the right levels."
    },
    {
      "title": "Discharge line that will not freeze",
      "body": "In a Winnipeg winter a discharge line that holds water can freeze solid. We route and slope the line so it drains, and carry the water well away from the foundation."
    },
    {
      "title": "Battery backup and alarm",
      "body": "A battery backup pump keeps working when the power fails in a storm, and a high-water alarm warns you before water reaches the floor."
    }
  ],
  "processH2": "How a Sump Pump Installation Works",
  "steps": [
    {
      "title": "Call and describe the problem",
      "body": "New install, failed pump or backup? Tell us what is happening. A real person answers 24/7."
    },
    {
      "title": "Test the system",
      "body": "We test the pump, check the pit for silt and debris, and look at the discharge line outside."
    },
    {
      "title": "Flat price in writing",
      "body": "You approve a firm price for the pump and the work before anything is installed."
    },
    {
      "title": "Install",
      "body": "We fit the pump, check valve and discharge, plus a backup or alarm if you choose one."
    },
    {
      "title": "Test with water",
      "body": "We fill the pit and run a full cycle so you see the pump start, empty the pit and shut off."
    }
  ],
  "faqH2": "Sump Pump Installation Questions, Answered",
  "faqs": [
    {"q": "How much does it cost to install a sump pump in Winnipeg?", "a": "It depends on whether a pit already exists, the pump type (pedestal or submersible), whether you add a battery backup, and how far the discharge line has to run. We look first and give you a flat price before any work starts."},
    {"q": "Who is the best person to install a sump pump?", "a": "A plumber or drain specialist who sizes the pump to your pit and inflow, fits a check valve, and runs the discharge line away from the foundation so it will not freeze. That setup, not just the pump, is what keeps a basement dry."},
    {
      "q": "Pedestal or submersible sump pump: which is better?",
      "a": "For most finished basements with a standard pit, a submersible pump is the better fit because it is quieter and sits out of the way. A pedestal pump is easier to service and suits narrow or shallow pits. We look at your pit and your water and recommend one."
    },
    {
      "q": "Do I need a battery backup sump pump?",
      "a": "If your basement is finished or you store anything valuable downstairs, a backup is worth it. Storms that bring heavy rain are also the storms that knock out power, and a primary pump cannot run without it. A battery backup takes over automatically when the power fails or the main pump cannot keep up."
    },
    {
      "q": "Why does my sump pump discharge line freeze?",
      "a": "Water left sitting in a discharge line that is not sloped to drain, or that ends in a low spot, freezes in a Winnipeg winter and blocks the line, so the pump cannot empty the pit. We route and slope discharge lines so they empty after every cycle."
    },
    {
      "q": "Can you install a sump pit where there is none?",
      "a": "Yes, we install new sump pit drainage systems. The City of Winnipeg recommends homes have both a sump pit drainage system and a backwater valve, and we can quote both together."
    },
    {
      "q": "How much does sump pump installation cost in Winnipeg?",
      "a": "It depends on the pump, whether a pit already exists, the discharge route and whether you add a backup. The price is confirmed upfront, before any work starts."
    },
    {
      "q": "Can you replace a failed sump pump tonight?",
      "a": "In most cases, yes. Call +1 (204) 399-4413 any time. A real person answers and we dispatch."
    }
  ],
  "related": [
    {
      "title": "Sump Pump Repair",
      "desc": "Pump running but not pumping, or not running at all? Diagnosed and fixed 24/7.",
      "href": "/sump-pump-repair-winnipeg"
    },
    {
      "title": "Backwater Valve Installation",
      "desc": "Keep the city sewer out of your basement during a surge.",
      "href": "/backwater-valve-installation-winnipeg"
    },
    {
      "title": "Basement Floor Drain Cleaning",
      "desc": "Floor drain backing up? It may be the sewer line, not groundwater.",
      "href": "/basement-floor-drain-cleaning-winnipeg"
    },
    {
      "title": "Emergency Plumber & Drain Cleaning 24/7",
      "desc": "Flooded basement or sewer backup. We answer, dispatch and fix it.",
      "href": "/emergency-drain-plumbing-winnipeg"
    }
  ],
  "contactH2": "Book Sump Pump Installation in Winnipeg"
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
    images: [{ url: 'https://prodraincleaning.ca/assets/images/og/og-plumbing-services.jpg', width: 1200, height: 630 }],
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
        href="/assets/images/jobs/job-pump-pulled-winter-bg-tiny.webp"
        imageSrcSet="/assets/images/jobs/job-pump-pulled-winter-bg-tiny.webp 96w"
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
              srcSet="/assets/images/jobs/job-pump-pulled-winter-bg-tiny.webp 96w"
              sizes="100vw"
            />
            <img
              src="/assets/images/jobs/job-pump-pulled-winter-bg-tiny.webp"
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

        <GoogleReviews set="sumpInstall" heading="What Winnipeg Customers Say on Google" />
        <FinalCTABand />
      </main>

      <Footer />
      <MobileActionBar />
    </>
  );
}
