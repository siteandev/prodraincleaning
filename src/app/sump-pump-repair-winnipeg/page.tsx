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

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Sump Pump Repair & Installation Winnipeg | 24/7",
  description: "Sump pump repair, replacement and new installation in Winnipeg, 24/7. Pedestal, submersible and battery backup pumps, diagnosed first and priced upfront.",
  alternates: { canonical: `${baseUrl}/sump-pump-repair-winnipeg` },
  openGraph: {
    title: "Sump Pump Repair & Installation Winnipeg | 24/7",
    description: "Sump pump repair, replacement and new installation in Winnipeg, 24/7. Pedestal, submersible and battery backup pumps, diagnosed first and priced upfront.",
    url: `${baseUrl}/sump-pump-repair-winnipeg`,
    siteName: 'Pro Drain Cleaning',
    images: [
      {
        url: 'https://prodraincleaning.ca/assets/images/og/og-default.jpg',
        width: 1200,
        height: 630,
      },
    ],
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
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Sump Pump Repair Winnipeg',
      item: `${baseUrl}/sump-pump-repair-winnipeg`,
    },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Sump Pump Repair and Installation',
  name: 'Sump Pump Repair, Replacement and Installation in Winnipeg',
  url: `${baseUrl}/sump-pump-repair-winnipeg`,
  provider: { '@id': 'https://prodraincleaning.ca/#business' },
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
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Sump Pump Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sump Pump Repair' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sump Pump Replacement' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sump Pump Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Battery Backup Sump Pump Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sump Pump Inspection & Spring Readiness Check' } },
    ],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: "How much does sump pump repair cost in Winnipeg?",
      acceptedAnswer: { '@type': 'Answer', text: "It depends on what failed — a float switch, check valve, impeller or the motor itself. We diagnose the pump first and give you a flat price before any work starts, so you approve the number before we begin. Call +1 (204) 399-4413 for same-day service." },
    },
    {
      '@type': 'Question',
      name: "Should I repair or replace my sump pump?",
      acceptedAnswer: { '@type': 'Answer', text: "If the pump is relatively new and the problem is a single part such as the float switch or check valve, repair usually makes sense. If the pump is over 10 years old, failing repeatedly, or undersized for your pit, replacement is normally the better value. We'll tell you which on the visit." },
    },
    {
      '@type': 'Question',
      name: "Do you install new sump pumps in Winnipeg?",
      acceptedAnswer: { '@type': 'Answer', text: "Yes. We install pedestal and submersible sump pumps, battery backup systems and combination units across Winnipeg, Selkirk, St. Norbert and 100 km around, and can usually assess and install the right pump in one visit." },
    },
    {
      '@type': 'Question',
      name: "Do I need a battery backup sump pump?",
      acceptedAnswer: { '@type': 'Answer', text: "In Winnipeg it's strongly worth considering. Spring melt and summer storms are exactly when power outages happen, and a primary pump with no power is no protection. A battery backup keeps water moving if the main pump or the power fails." },
    },
    {
      '@type': 'Question',
      name: "My sump pump runs constantly — is that an emergency?",
      acceptedAnswer: { '@type': 'Answer', text: "It can be. A pump that never shuts off may have a stuck float switch, a failed check valve letting water cycle back, or more inflow than it can handle. If water is rising in the pit, call us 24/7 at +1 (204) 399-4413." },
    },
    {
      '@type': 'Question',
      name: "When should I test my sump pump?",
      acceptedAnswer: { '@type': 'Answer', text: "Before spring melt — ideally February or early March. Pour a bucket of water into the pit and confirm the float lifts, the pump starts, and the water drains away from the house. See our pre-spring checklist for the full routine." },
    },
    {
      '@type': 'Question',
      name: "Pedestal or submersible sump pump: which is better for my basement?",
      acceptedAnswer: { '@type': 'Answer', text: "It depends on the pit. A submersible pump sits in the water, runs quieter and suits most finished basements with a standard-size pit. A pedestal pump keeps the motor above the water, which makes it easier to service and suits narrow or shallow pits. We look at your pit, how much water comes in, and how far the water has to be pumped, then recommend one and confirm the price before we install." },
    },
    {
      '@type': 'Question',
      name: "Can you replace my sump pump the same day it fails?",
      acceptedAnswer: { '@type': 'Answer', text: "In most cases, yes. A failed pump is usually replaced with a correctly sized unit in one visit, and we check the float, check valve and discharge line at the same time so the new pump is not let down by an old part. Call +1 (204) 399-4413, day or night." },
    },
    {
      '@type': 'Question',
      name: "Do you service sump pumps outside Winnipeg?",
      acceptedAnswer: { '@type': 'Answer', text: "Yes — Selkirk, St. Norbert, Headingley, Oak Bluff, Lorette, Niverville, Steinbach, Stonewall, East and West St. Paul and other communities within about 100 km of Winnipeg." },
    }
  ],
};

const relatedServices = [
  { title: "Plumbing Services Winnipeg", desc: "Leak detection, pipe and water line repair, faucets, toilets, backwater valves and frozen pipes.", href: "/plumbing-services-winnipeg" },
  { title: "Emergency Plumber & Drain Cleaning 24/7", desc: "Flooding basement, sewer backup or burst pipe — we answer and dispatch around the clock.", href: "/emergency-drain-plumbing-winnipeg" },
  { title: "Clogged Drain Cleaning", desc: "Floor drains, kitchen, bathroom and laundry drains cleared 24/7.", href: "/drain-cleaning-winnipeg" },
  { title: "Sewer Line Cleaning & Unclogging", desc: "Roots cut, line cleared and the cause proven on camera.", href: "/main-sewer-line-unclogging-winnipeg" },
];

const faqItems = [
  { q: "How much does sump pump repair cost in Winnipeg?", a: "It depends on what failed — a float switch, check valve, impeller or the motor itself. We diagnose the pump first and give you a flat price before any work starts, so you approve the number before we begin. Call +1 (204) 399-4413 for same-day service." },
  { q: "Should I repair or replace my sump pump?", a: "If the pump is relatively new and the problem is a single part such as the float switch or check valve, repair usually makes sense. If the pump is over 10 years old, failing repeatedly, or undersized for your pit, replacement is normally the better value. We'll tell you which on the visit." },
  { q: "Do you install new sump pumps in Winnipeg?", a: "Yes. We install pedestal and submersible sump pumps, battery backup systems and combination units across Winnipeg, Selkirk, St. Norbert and 100 km around, and can usually assess and install the right pump in one visit." },
  { q: "Do I need a battery backup sump pump?", a: "In Winnipeg it's strongly worth considering. Spring melt and summer storms are exactly when power outages happen, and a primary pump with no power is no protection. A battery backup keeps water moving if the main pump or the power fails." },
  { q: "My sump pump runs constantly — is that an emergency?", a: "It can be. A pump that never shuts off may have a stuck float switch, a failed check valve letting water cycle back, or more inflow than it can handle. If water is rising in the pit, call us 24/7 at +1 (204) 399-4413." },
  { q: "When should I test my sump pump?", a: "Before spring melt — ideally February or early March. Pour a bucket of water into the pit and confirm the float lifts, the pump starts, and the water drains away from the house. See our pre-spring checklist for the full routine." },
  { q: "Pedestal or submersible sump pump: which is better for my basement?", a: "It depends on the pit. A submersible pump sits in the water, runs quieter and suits most finished basements with a standard-size pit. A pedestal pump keeps the motor above the water, which makes it easier to service and suits narrow or shallow pits. We look at your pit, how much water comes in, and how far the water has to be pumped, then recommend one and confirm the price before we install." },
  { q: "Can you replace my sump pump the same day it fails?", a: "In most cases, yes. A failed pump is usually replaced with a correctly sized unit in one visit, and we check the float, check valve and discharge line at the same time so the new pump is not let down by an old part. Call +1 (204) 399-4413, day or night." },
  { q: "Do you service sump pumps outside Winnipeg?", a: "Yes — Selkirk, St. Norbert, Headingley, Oak Bluff, Lorette, Niverville, Steinbach, Stonewall, East and West St. Paul and other communities within about 100 km of Winnipeg." },
];

export default function SumpPumpRepairWinnipegPage() {
  return (
    <>
      {/* LCP hero image preload — browser fetches it immediately before render */}
      <link
        rel="preload"
        as="image"
        href="/assets/images/jobs/job-pump-pulled-winter-bg-tiny.webp"
        imageSrcSet="/assets/images/jobs/job-pump-pulled-winter-bg-tiny.webp 96w"
        imageSizes="100vw"
        fetchPriority="high"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <AnnouncementBar />
      <Header />

      <main id="main-content" className="mobile-pb">
        {/* Breadcrumb */}
        <nav className="container-wide py-3 text-sm" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2" style={{ color: 'var(--muted)' }}>
            <li>
              <Link href="/" className="hover:underline" style={{ color: 'var(--orange-600)' }}>
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/plumbing-services-winnipeg" className="hover:underline" style={{ color: 'var(--orange-600)' }}>
                Plumbing Services
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" style={{ color: 'var(--ink)' }}>
              Sump Pump Repair Winnipeg
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section
          className="relative w-full flex items-center overflow-hidden"
          style={{
            minHeight: 'clamp(500px, 70vh, 760px)',
            background: 'linear-gradient(135deg, var(--brand-900) 0%, var(--brand-700) 100%)',
          }}
          aria-labelledby="sump-hero-h1"
        >
          <picture
            className="absolute inset-0 z-0 opacity-20"
            aria-hidden="true"
          >
            <source
              type="image/webp"
              srcSet="/assets/images/jobs/job-pump-pulled-winter-bg-tiny.webp 96w"
              sizes="100vw"
            />
            <img
              src="/assets/images/jobs/job-pump-pulled-winter-bg-tiny.webp"
              alt=""
              width={1280}
              height={720}
              loading="eager"
              fetchPriority="high"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
            />
          </picture>
          <div
            className="absolute inset-0 z-0"
            style={{ background: 'rgba(11,79,108,0.82)' }}
            aria-hidden="true"
          />
          <div className="container-wide relative z-10 py-20">
            <div className="max-w-3xl">
              <p
                className="text-xs font-700 uppercase tracking-widest mb-4"
                style={{ color: 'var(--orange-500)', fontWeight: 700, letterSpacing: '0.15em' }}
              >
                WINNIPEG · SELKIRK · ST. NORBERT · 100 KM AROUND — OPEN 24/7
              </p>
              <h1
                id="sump-hero-h1"
                className="text-white mb-5"
                style={{ fontWeight: 800 }}
              >
                Sump Pump Repair in Winnipeg — Repair, Replacement &amp; Installation, 24/7
              </h1>
              <p
                className="text-xl leading-relaxed mb-8"
                style={{ color: 'rgba(255,255,255,0.88)' }}
              >
                A sump pump that won&apos;t start, runs nonstop or cycles on and off is a flooded
                basement waiting to happen. We diagnose the pump first, give you a flat price before
                any work starts, and repair or replace it the same day — pedestal, submersible and
                battery backup systems, across Winnipeg, Selkirk, St. Norbert and 100 km around.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-5">
                <PhoneLink className="btn-primary shimmer-btn text-base">
                  Call Now — +1 (204) 399-4413
                </PhoneLink>
                <Link
                  href="https://wa.me/12043994413?text=Hi%2C%20my%20sump%20pump%20needs%20repair"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp text-base"
                >
                  WhatsApp Us
                </Link>
                <Link href="/book-online" className="btn-secondary-white text-base">
                  Get Estimate
                </Link>
              </div>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Open 24/7 · Winnipeg + 100 km
              </p>
            </div>
          </div>
        </section>

        <TrustStrip />

        {/* Intro block */}
        <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="mb-5" style={{ color: 'var(--navy-900)' }}>
              Winnipeg Basements Depend on the Sump Pump
            </h2>
            <p className="text-lg leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
              Between spring melt off the Red River Valley&apos;s clay soil and summer cloudbursts, the
              sump pump is often the only thing standing between groundwater and your basement floor.
              Most fail quietly — a float switch that sticks, a check valve that lets water cycle back,
              an impeller packed with debris, or a motor that has simply worn out — and nobody notices
              until the pit overflows.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--muted)' }}>
              Pro Drain Cleaning repairs, replaces and installs sump pumps 24/7. We find the actual
              failure first, tell you whether repair or replacement makes more sense, and quote a flat
              price before work starts. Not sure your pump is ready for spring?{' '}
              <Link href="/blog/sump-pump-maintenance-checklist" style={{ color: 'var(--orange-600)' }} className="hover:underline">
                Use our pre-spring checklist
              </Link>
              , read{' '}
              <Link href="/blog/spring-thaw-flooding-sump-pump-winnipeg" style={{ color: 'var(--orange-600)' }} className="hover:underline">
                how to get ready for spring thaw flooding
              </Link>{' '}
              or call{' '}
              <PhoneLink className="font-700 hover:underline" style={{ color: 'var(--orange-600)', fontWeight: 700 }}>
                +1 (204) 399-4413
              </PhoneLink>.
            </p>
          </div>
        </section>

        {/* Signs you need a plumber */}
        <section className="section-padding" style={{ backgroundColor: 'var(--navy-100)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="mb-6" style={{ color: 'var(--navy-900)' }}>
              Signs Your Sump Pump Needs Repair
            </h2>
            <ul className="flex flex-col gap-3">
              {[
                'The pump runs constantly, even when it has not rained',
                'It cycles on and off every few seconds',
                'The float rises but the motor does not start',
                'Grinding, rattling or humming noises from the pit',
                'Water standing in the pit or seeping onto the basement floor',
                'The pump is over 10 years old, or you have never tested it',
              ].map((symptom, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-base"
                  style={{ color: 'var(--ink)' }}
                >
                  <span
                    className="trust-item-check mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {symptom}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Commercial-intent questions this page ranks for (emergency / replacement / maintenance) */}
        <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="mb-6" style={{ color: 'var(--navy-900)' }}>
              Emergency Sump Pump Repair, Replacement and Maintenance in Winnipeg
            </h2>
            <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>
              Do you offer emergency sump pump repair in Winnipeg?
            </h3>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
              Yes. If your sump pump has stopped, is running non-stop, or the pit is filling faster than it empties, call +1 (204) 399-4413 any time, day or night, and a real person answers and dispatches. Until we arrive, keep stored items off the basement floor and avoid running extra water down the drains.
            </p>
            <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>
              Should I repair or replace my sump pump?
            </h3>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
              A stuck float switch, a failed check valve or a blocked discharge line can usually be repaired, while a pump with a burned-out motor, or one that has failed more than once, is normally worth replacing. We diagnose the pump first and confirm the price for sump pump repair or replacement before any work starts.
            </p>
            <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>
              How do I maintain a sump pump in Winnipeg?
            </h3>
            <p className="text-base leading-relaxed mb-2" style={{ color: 'var(--muted)' }}>
              Test it before the spring thaw by pouring a bucket of water into the pit and checking that the pump starts, empties the pit and shuts off, and make sure the discharge line outside is clear and not frozen. Our{' '}
              <Link href="/blog/sump-pump-maintenance-checklist" style={{ color: 'var(--orange-600)' }} className="hover:underline">sump pump maintenance checklist</Link>
              {' '}and{' '}
              <Link href="/blog/spring-thaw-flooding-sump-pump-winnipeg" style={{ color: 'var(--orange-600)' }} className="hover:underline">spring thaw readiness guide</Link>
              {' '}walk through every step, and if the pump fails the test, we repair or replace it.
            </p>
          </div>
        </section>

        {/* Sump pump services */}
        <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="mb-8" style={{ color: 'var(--navy-900)' }}>
              Sump Pump Services in Winnipeg
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="card-base p-6">
                <h3 className="font-700 text-base mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Sump pump repair</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>Float switches, check valves, impellers, discharge lines and wiring diagnosed and repaired on site.</p>
              </div>
              <div className="card-base p-6">
                <h3 className="font-700 text-base mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Sump pump replacement</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>Worn-out or undersized pumps swapped for the right capacity for your pit and inflow, usually in one visit.</p>
              </div>
              <div className="card-base p-6">
                <h3 className="font-700 text-base mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>New sump pump installation</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>Pedestal and submersible pumps installed with a proper discharge so water ends up away from the foundation.</p>
              </div>
              <div className="card-base p-6">
                <h3 className="font-700 text-base mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Battery backup systems</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>A secondary battery pump or combination unit that keeps working through power outages during storms and melt.</p>
              </div>
              <div className="card-base p-6">
                <h3 className="font-700 text-base mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Spring readiness check</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>A pre-melt test of the float, pump, check valve and discharge so problems are found before the thaw, not during it.</p>
              </div>
              <div className="card-base p-6">
                <h3 className="font-700 text-base mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Pit cleaning &amp; discharge correction</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>Silted pits cleaned out and discharge lines extended or re-routed so water is not dumped back against the foundation.</p>
              </div>
            </div>
          </div>
        </section>


        {/* Installation and replacement in depth (GSC 2026-12-07: "sump pump installation winnipeg" and "sump pump replacement winnipeg" at position 25-29) */}
        <section className="section-padding" style={{ backgroundColor: 'var(--navy-100)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="mb-6" style={{ color: 'var(--navy-900)' }}>
              Sump Pump Installation and Replacement in Winnipeg
            </h2>
            <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
              A new or replacement sump pump only protects the basement if the whole system works together: the pit, the pump, the float, the check valve and the discharge line. Most repeat failures we see come from a good pump installed into a bad setup, so we look at all of it, not just the motor.
            </p>
            <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>New sump pump installation</h3>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
              For a home that has never had a pump, or a pit that sits empty with no pump in it, we confirm where groundwater collects, size the pump to the inflow and how high the water has to be lifted, install the pump with a check valve, and run the discharge so water ends up well away from the foundation instead of soaking back toward it. A battery backup can go in at the same time.
            </p>
            <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Sump pump replacement</h3>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
              Replacement usually makes sense when the motor has burned out, the pump has failed more than once, it is undersized for the water coming in, or it is old enough that you no longer trust it before spring melt. We pull the old pump, check the pit for silt and debris, replace the check valve if it is worn, fit the new pump and test it with water before we leave.
            </p>
            <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Pedestal or submersible?</h3>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
              Submersible pumps sit in the water and are quieter, which suits most finished basements. Pedestal pumps keep the motor above the pit, which makes them easier to service and a good fit for narrow or shallow pits. We recommend one based on your pit and your water, and confirm the price before any work starts.
            </p>
            <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>What happens on a sump pump visit</h3>
            <ol className="flex flex-col gap-3 mb-6">
                <li className="flex items-start gap-3 text-base" style={{ color: 'var(--ink)' }}><span aria-hidden="true" style={{ color: 'var(--orange-600)', fontWeight: 700 }}>1.</span><span>We test the pump with water and watch the float, the motor and the check valve.</span></li>
                <li className="flex items-start gap-3 text-base" style={{ color: 'var(--ink)' }}><span aria-hidden="true" style={{ color: 'var(--orange-600)', fontWeight: 700 }}>2.</span><span>We check the pit for silt, gravel and debris, and the discharge line outside for blockages or ice.</span></li>
                <li className="flex items-start gap-3 text-base" style={{ color: 'var(--ink)' }}><span aria-hidden="true" style={{ color: 'var(--orange-600)', fontWeight: 700 }}>3.</span><span>We tell you whether repair or replacement makes more sense, and give you a flat price before starting.</span></li>
                <li className="flex items-start gap-3 text-base" style={{ color: 'var(--ink)' }}><span aria-hidden="true" style={{ color: 'var(--orange-600)', fontWeight: 700 }}>4.</span><span>We do the work, then run the pump through a full cycle so you can see it start, empty the pit and shut off.</span></li>
            </ol>
            <p className="text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
              Water already rising? Call{' '}
              <PhoneLink className="font-700 hover:underline" style={{ color: 'var(--orange-600)', fontWeight: 700 }}>+1 (204) 399-4413</PhoneLink>
              {' '}any time. If the floor drain is also backing up, the problem may be the sewer line rather than groundwater; see{' '}
              <Link href="/basement-floor-drain-cleaning-winnipeg" style={{ color: 'var(--orange-600)' }} className="hover:underline">basement floor drain cleaning in Winnipeg</Link>.
            </p>
          </div>
        </section>

        <ServiceAreaStrip />

        {/* FAQ */}
        <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="text-center mb-10" style={{ color: 'var(--navy-900)' }}>
              Sump Pump Questions, Answered
            </h2>
            <div className="flex flex-col gap-3">
              {faqItems.map((item, i) => (
                <details key={i} className="accordion-item" style={{ listStyle: 'none' }}>
                  <summary
                    className="accordion-trigger"
                    style={{ cursor: 'pointer', listStyle: 'none' }}
                  >
                    <span>{item.q}</span>
                    <svg
                      className="accordion-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </summary>
                  <div
                    className="accordion-body"
                    style={{ paddingTop: '0.75rem', paddingBottom: '1rem' }}
                  >
                    <p style={{ color: 'var(--muted)' }}>{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Related Services — all 5 hub pages */}
        <section className="section-padding" style={{ backgroundColor: 'var(--navy-100)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="mb-8" style={{ color: 'var(--navy-900)' }}>
              Related Services
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              {relatedServices.map((card, i) => (
                <Link
                  key={i}
                  href={card.href}
                  className="card-base p-6 block hover:shadow-lg transition-shadow"
                >
                  <h3
                    className="font-700 text-base mb-2"
                    style={{ color: 'var(--navy-900)', fontWeight: 700 }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {card.desc}
                  </p>
                  <span
                    className="text-sm font-600 mt-3 inline-block"
                    style={{ color: 'var(--orange-600)', fontWeight: 600 }}
                  >
                    Learn more →
                  </span>
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <p
                className="text-sm font-600 w-full mb-1"
                style={{ color: 'var(--muted)', fontWeight: 600 }}
              >
                Related articles:
              </p>
              {[
                { label: 'Sump Pump Maintenance Checklist', href: '/blog/sump-pump-maintenance-checklist' },
                { label: 'Spring Thaw Flooding: Is Your Sump Pump Ready?', href: '/blog/spring-thaw-flooding-sump-pump-winnipeg' },
                { label: 'Spring Thaw Basement Flooding Prevention', href: '/blog/spring-thaw-basement-flooding-winnipeg' },
                { label: 'Backwater Valves in Winnipeg', href: '/blog/backwater-valve-winnipeg' },
                { label: 'Sewer Backup in Your Basement: What to Do', href: '/blog/sewer-backup-what-to-do' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm px-4 py-2 rounded-full border font-600 hover:bg-navy-900 hover:text-white transition-colors"
                  style={{ borderColor: 'var(--navy-700)', color: 'var(--navy-700)', fontWeight: 600 }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section
          id="sump-contact"
          className="section-padding"
          style={{ backgroundColor: 'var(--white)' }}
        >
          <div className="container-wide max-w-2xl mx-auto text-center">
            <h2 className="mb-3" style={{ color: 'var(--navy-900)' }}>
              Book Sump Pump Repair in Winnipeg
            </h2>
            <p className="text-lg mb-8" style={{ color: 'var(--muted)' }}>
              Same-day available. If it&apos;s urgent —{' '}
              <PhoneLink
                className="font-700 underline"
                style={{ color: 'var(--orange-600)', fontWeight: 700 }}
              >
                call +1 (204) 399-4413
              </PhoneLink>
              .
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PhoneLink className="btn-primary shimmer-btn">
                Call Now — +1 (204) 399-4413
              </PhoneLink>
              <Link
                href="https://wa.me/12043994413?text=Hi%2C%20my%20sump%20pump%20needs%20repair"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                WhatsApp Us
              </Link>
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
