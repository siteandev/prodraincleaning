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
  "slug": "backwater-valve-installation-winnipeg",
  "title": "Backwater Valve Installation Winnipeg | Stop Sewer Backup",
  "description": "Backwater valve installation in Winnipeg: an in-line valve on your main sewer line with an access cover for maintenance, installed to code. Upfront price.",
  "crumb": "Backwater Valve Installation",
  "serviceType": "Backwater Valve Installation",
  "heroAlt": "Basement floor opened to the main sewer line for a backwater valve in Winnipeg",
  "h1": "Backwater Valve Installation in Winnipeg",
  "heroText": "A backwater valve is a one-way gate on the sewer line leaving your house. When the city sewer is overloaded in a heavy rain or the spring melt, it closes and keeps that water out of your basement. We install in-line backwater valves across Winnipeg and the surrounding communities, with an access cover so the valve can be checked and cleaned.",
  "whatsapp": "Hi, I'd like a quote for a backwater valve",
  "introH2": "Do I Need a Backwater Valve in Winnipeg?",
  "intro": [
    "If your home was built before 1979, has a finished basement, or has had sewage come up through a floor drain before, a backwater valve is one of the most useful protections you can add. Homes built in Winnipeg since 1979 were required to have an in-line backwater valve, but many older houses never got one, and some valves installed years ago have never been opened or cleaned.",
    "The valve sits on the main sewer line under the basement floor. Wastewater from the house flows out through it normally. If sewage starts flowing back from the street, a flap closes and stops it reaching your floor drain, toilet and basement fixtures. It does nothing for groundwater, which is why it is usually paired with a sump pit and pump."
  ],
  "seeAlso": [
    {
      "label": "Backwater valves in Winnipeg: the full guide",
      "href": "/blog/backwater-valve-winnipeg"
    },
    {
      "label": "Sump pump installation and replacement",
      "href": "/sump-pump-installation-winnipeg"
    },
    {
      "label": "What to do when sewage backs up into the basement",
      "href": "/blog/sewer-backup-what-to-do"
    }
  ],
  "whenH2": "When a Backwater Valve Makes Sense",
  "when": [
    "Sewage or dirty water has come up through your basement floor drain before",
    "Your house was built before 1979 and you are not sure there is a valve",
    "You are finishing or have finished the basement",
    "Your street floods or the sewer backs up in heavy rain or spring melt",
    "You have a valve but cannot find the access cover, or it has never been cleaned"
  ],
  "calloutTitle": "Sewage coming up through the floor drain right now? Stop running water and call us.",
  "calloutBody": "A backwater valve is installed after the line is cleared. Our 24/7 emergency line answers day and night.",
  "includedH2": "What a Backwater Valve Installation Includes",
  "included": [
    {
      "title": "Locate the main line",
      "body": "We find where the main sewer line leaves the house and check its condition on camera before any concrete is cut."
    },
    {
      "title": "Open the floor and install the valve",
      "body": "The basement floor is opened at the right spot and an in-line backwater valve is installed on the main sewer line to the Manitoba Plumbing Code."
    },
    {
      "title": "Access cover for maintenance",
      "body": "The valve gets an access cover at floor level so the flap can be inspected and cleaned without digging again."
    },
    {
      "title": "Restore the floor and explain the valve",
      "body": "We close up the floor and show you where the valve is, how it works and how to keep it working."
    }
  ],
  "processH2": "How a Backwater Valve Job Works",
  "steps": [
    {
      "title": "Call and tell us about the house",
      "body": "Age of the home, whether the basement is finished, and whether you have had a backup before."
    },
    {
      "title": "Camera the line",
      "body": "We check the main line first, so the valve goes onto a pipe that is clear and sound."
    },
    {
      "title": "Flat price in writing",
      "body": "You approve a firm price before we start, including what the permit and inspection involve for your address."
    },
    {
      "title": "Install and inspect",
      "body": "The valve is installed with an access cover, and the work is made ready for the required City inspection."
    },
    {
      "title": "Walkthrough",
      "body": "You see the valve, the access cover and what to do in a storm."
    }
  ],
  "faqH2": "Backwater Valve Questions, Answered",
  "faqs": [
    {
      "q": "How do I know if my house already has a backwater valve?",
      "a": "Look for a round or square access cover in the basement floor, usually near where the main sewer line leaves the house, often close to the floor drain. Homes built in Winnipeg since 1979 were required to have one. If you cannot find it, we can locate it, or confirm there is none, with a camera inspection of the line."
    },
    {
      "q": "Is a backwater valve worth installing?",
      "a": "For most older Winnipeg homes with a basement, yes. One sewer backup can ruin flooring, drywall and everything stored downstairs, and many insurers ask whether a valve is installed. A valve does not stop groundwater seepage, so we often recommend it together with a sump pit and pump."
    },
    {
      "q": "Can I use water while the backwater valve is closed?",
      "a": "Not much. When the valve is closed during a sewer surge, water from your own fixtures cannot leave the house either. During heavy rain or a backup alert, keep laundry, showers and flushing to a minimum until the surge passes."
    },
    {
      "q": "Is there a City of Winnipeg subsidy for backwater valves?",
      "a": "The City of Winnipeg's Basement Flooding Protection Subsidy Program was cancelled after 2016 and is not currently taking applications. Check winnipeg.ca for any new program before you book, and ask your insurer whether a valve affects your sewer backup coverage."
    },
    {
      "q": "Does a backwater valve need a permit in Winnipeg?",
      "a": "Yes. Installing an in-line backwater valve needs a plumbing permit and a City inspection, even if a homeowner does the work. We explain the permit and inspection steps for your address when we quote the job."
    },
    {
      "q": "How much does a backwater valve installation cost in Winnipeg?",
      "a": "It depends on the depth and location of the main line, the basement floor and finishes, and the condition of the pipe. The price is confirmed upfront, on the call and in writing on site, before any work starts."
    }
  ],
  "related": [
    {
      "title": "Sump Pump Installation",
      "desc": "New sump pits, replacement pumps and battery backups, installed and tested.",
      "href": "/sump-pump-installation-winnipeg"
    },
    {
      "title": "Main Sewer Line Unclogging",
      "desc": "Sewer backing up now? The line is cleared and checked on camera.",
      "href": "/main-sewer-line-unclogging-winnipeg"
    },
    {
      "title": "Sewer Camera Inspection",
      "desc": "See inside your main line before you buy, renovate or add a valve.",
      "href": "/sewer-camera-inspection-winnipeg"
    },
    {
      "title": "Emergency Plumber & Drain Cleaning 24/7",
      "desc": "Sewage backup, flooding, or a drain that can't wait. We answer, dispatch and fix it.",
      "href": "/emergency-drain-plumbing-winnipeg"
    }
  ],
  "contactH2": "Book a Backwater Valve Installation in Winnipeg"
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

        <FinalCTABand />
      </main>

      <Footer />
      <MobileActionBar />
    </>
  );
}
