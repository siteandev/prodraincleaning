import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import GoogleReviews from '@/components/GoogleReviews';
import TrustStrip from '@/components/TrustStrip';
import ServiceAreaStrip from '@/components/ServiceAreaStrip';
import FinalCTABand from '@/components/FinalCTABand';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import EmergencyAccordion from '@/components/EmergencyAccordion';
import PhoneLink from '@/components/PhoneLink';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://prodraincleaning.ca';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: 'Emergency Plumber & Drain Cleaning Winnipeg | 24/7',
  description: '24/7 emergency plumber and drain cleaning in Winnipeg: sewer backups, flooded basements, burst pipes and blocked main lines. Real person answers. Upfront price.',
  alternates: { canonical: `${baseUrl}/emergency-drain-plumbing-winnipeg` },
  openGraph: {
    title:
      'Emergency Plumber & Drain Cleaning Winnipeg | 24/7',
    description: '24/7 emergency plumber and drain cleaning in Winnipeg: sewer backups, flooded basements, burst pipes and blocked main lines. Real person answers. Upfront price.',
    url: `${baseUrl}/emergency-drain-plumbing-winnipeg`,
    siteName: 'Pro Drain Cleaning',
    images: [
      {
        url: 'https://prodraincleaning.ca/assets/images/og/og-emergency-drain-plumbing.jpg',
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
      name: '24/7 Emergency Drain & Plumbing Winnipeg',
      item: `${baseUrl}/emergency-drain-plumbing-winnipeg`,
    },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Emergency Drain Cleaning & Plumbing',
  name: '24/7 Emergency Plumber and Drain Cleaning in Winnipeg',
  url: `${baseUrl}/emergency-drain-plumbing-winnipeg`,
  hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: '00:00', closes: '23:59' },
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
    name: 'Emergency Drain & Plumbing Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: '24/7 Emergency Drain Cleaning' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Emergency Sewer Backup Service' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Emergency Clogged Toilet Service' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Emergency Flood Response' },
      },
    ],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Are blocked drains an emergency?',
      acceptedAnswer: { '@type': 'Answer', text: 'They are when sewage is coming up a floor drain, tub or toilet, when water is rising and will not stop, or when every drain in the house is backing up. A single slow sink can usually wait for a daytime visit.' },
    },
    {
      '@type': 'Question',
      name: 'How much does it cost to call an emergency plumber in Winnipeg?',
      acceptedAnswer: { '@type': 'Answer', text: 'After-hours calls can cost more than a daytime visit. We tell you the price on the phone and confirm it before any work starts, even at 3 a.m.' },
    },
    {
      '@type': 'Question',
      name: 'How do I unclog a drain right now?',
      acceptedAnswer: { '@type': 'Answer', text: 'Stop running water to that drain. Try a plunger with a good seal, or pull the trap under a sink if you are comfortable doing it. Do not pour chemicals into standing water. If several drains back up together, it is the main line: stop using water and call.' },
    },
    {
      '@type': 'Question',
      name: 'What is the normal call-out charge for a plumber?',
      acceptedAnswer: { '@type': 'Answer', text: 'Call-out and after-hours charges vary by company, so ask before anyone drives out. We tell you on the phone what the visit will cost and confirm the full price on site before any work starts.' },
    },
    {
      '@type': 'Question',
      name: 'Do you charge more for emergency and after-hours calls?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We give you a flat price before starting work in all cases, even at 3 a.m. Emergency and after-hours calls are priced upfront — you approve the number before we start.',
      },
    },
    {
      '@type': 'Question',
      name: 'How fast can you get here?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Same-day for most Winnipeg calls, with priority dispatch when water is actively rising. We'll give you an honest arrival estimate on the phone based on your location and current demand. For communities within 100 km, arrival time depends on distance and time of day.",
      },
    },
    {
      '@type': 'Question',
      name: 'What should I do right now while I wait?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "For a sewer backup: stop using all water in the building immediately — every flush adds volume to a blocked line. Keep people and pets off the affected floor. For a burst pipe: shut off your main water valve if you can do it safely. For an overflowing toilet: turn the supply valve behind the toilet clockwise to stop the bowl filling. We'll walk you through it on the phone.",
      },
    },
    {
      '@type': 'Question',
      name: 'Do you cover Selkirk, Steinbach and outside Winnipeg at night?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Yes — we run 24/7 across Winnipeg and every community within 100 km, including Selkirk, Steinbach, Stonewall, Niverville, Portage la Prairie and everywhere in between. We'll tell you honestly on the phone if a very remote location affects our arrival time.",
      },
    },
    {
      '@type': 'Question',
      name: 'Will you help with my insurance claim documentation?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. For sewer backups and flood response we camera the line, take photos of the damage, and provide dated footage and a written report — exactly what insurers ask for. We can also coordinate with your restoration contractor.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is a clogged drain an emergency?',
      acceptedAnswer: { '@type': 'Answer', text: 'It is when water is coming up where it should not: a floor drain backing up, a toilet overflowing, water rising in the tub when you flush, or the only toilet in the house blocked. Those usually mean the main line, and every flush makes it worse. A single slow sink is not an emergency, but we still answer at any hour if you want it cleared.' },
    },
    {
      '@type': 'Question',
      name: 'Do you send an emergency plumber overnight, or just take a message?',
      acceptedAnswer: { '@type': 'Answer', text: 'A real person answers at any hour and dispatches. Nights, weekends and statutory holidays are handled the same way as a weekday, with a flat price you approve before work starts.' },
    },
    {
      '@type': 'Question',
      name: 'What does an emergency visit include?',
      acceptedAnswer: { '@type': 'Answer', text: 'We find where the blockage or failure is, clear it or stop the leak, and check the line on camera when a main sewer line is involved, so you know what caused it. If more work is needed later, we explain it and price it separately; nothing extra is done without your approval.' },
    },
    {
      '@type': 'Question',
      name: 'Do you answer on statutory holidays?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Yes. 24/7/365 means every day of the year — Christmas, New Year's, long weekends, all of them. Call +1 (204) 399-4413 and a real technician answers.",
      },
    },
  ],
};

const relatedServices = [
  {
    title: 'Clogged Drain Cleaning',
    desc: 'Every drain in your home or business cleared 24/7 — kitchen, bath, floor drains and main sewer lines.',
    href: '/drain-cleaning-winnipeg',
  },
  {
    title: 'Sewer Line Cleaning & Unclogging',
    desc: 'Roots cut, line cleared and cause proven on camera. 24/7 across Winnipeg and 100 km.',
    href: '/main-sewer-line-unclogging-winnipeg',
  },
  {
    title: 'Restaurant & Commercial Drains',
    desc: 'Grease lines, floor drains and kitchen drains cleaned overnight so you open on time.',
    href: '/restaurant-commercial-drain-cleaning-winnipeg',
  },
  {
    title: 'Plumbing Services Winnipeg',
    desc: 'Faucets, toilets, leak detection, sump pumps, backwater valves and frozen pipe thawing.',
    href: '/plumbing-services-winnipeg',
  },
];

const faqItems = [
  { q: 'Are blocked drains an emergency?', a: 'They are when sewage is coming up a floor drain, tub or toilet, when water is rising and will not stop, or when every drain in the house is backing up. A single slow sink can usually wait for a daytime visit.' },
  { q: 'How much does it cost to call an emergency plumber in Winnipeg?', a: 'After-hours calls can cost more than a daytime visit. We tell you the price on the phone and confirm it before any work starts, even at 3 a.m.' },
  { q: 'How do I unclog a drain right now?', a: 'Stop running water to that drain. Try a plunger with a good seal, or pull the trap under a sink if you are comfortable doing it. Do not pour chemicals into standing water. If several drains back up together, it is the main line: stop using water and call.' },
  { q: 'What is the normal call-out charge for a plumber?', a: 'Call-out and after-hours charges vary by company, so ask before anyone drives out. We tell you on the phone what the visit will cost and confirm the full price on site before any work starts.' },
  {
    q: 'Do you charge more for emergency and after-hours calls?',
    a: 'We give you a flat price before starting work in all cases, even at 3 a.m. Emergency and after-hours calls are priced upfront — you approve the number before we start.',
  },
  {
    q: 'How fast can you get here?',
    a: "Same-day for most Winnipeg calls, with priority dispatch when water is actively rising. We'll give you an honest arrival estimate on the phone based on your location and current demand.",
  },
  {
    q: 'What should I do right now while I wait?',
    a: "For a sewer backup: stop using all water in the building immediately — every flush adds volume to a blocked line. Keep people and pets off the affected floor. For a burst pipe: shut off your main water valve if you can do it safely. For an overflowing toilet: turn the supply valve behind the toilet clockwise. We'll walk you through it on the phone.",
  },
  {
    q: 'Do you cover Selkirk, Steinbach and outside Winnipeg at night?',
    a: "Yes — we run 24/7 across Winnipeg and every community within 100 km, including Selkirk, Steinbach, Stonewall, Niverville, Portage la Prairie and everywhere in between.",
  },
  {
    q: 'Will you help with my insurance claim documentation?',
    a: 'Yes. For sewer backups and flood response we camera the line, take photos of the damage, and provide dated footage and a written report — exactly what insurers ask for. We can also coordinate with your restoration contractor.',
  },
  {
    q: 'Is a clogged drain an emergency?',
    a: 'It is when water is coming up where it should not: a floor drain backing up, a toilet overflowing, water rising in the tub when you flush, or the only toilet in the house blocked. Those usually mean the main line, and every flush makes it worse. A single slow sink is not an emergency, but we still answer at any hour if you want it cleared.',
  },
  {
    q: 'Do you send an emergency plumber overnight, or just take a message?',
    a: 'A real person answers at any hour and dispatches. Nights, weekends and statutory holidays are handled the same way as a weekday, with a flat price you approve before work starts.',
  },
  {
    q: 'What does an emergency visit include?',
    a: 'We find where the blockage or failure is, clear it or stop the leak, and check the line on camera when a main sewer line is involved, so you know what caused it. If more work is needed later, we explain it and price it separately; nothing extra is done without your approval.',
  },
  {
    q: 'Do you answer on statutory holidays?',
    a: "Yes. 24/7/365 means every day of the year — Christmas, New Year's, long weekends, all of them. Call +1 (204) 399-4413 and a real technician answers.",
  },
];

export default function EmergencyDrainPlumbingWinnipegPage() {
  return (
    <>
      {/* LCP hero image preload — browser fetches it immediately before render */}
      <link
        rel="preload"
        as="image"
        href="/assets/images/jobs/job-toilet-flange-auger-bg-tiny.webp"
        imageSrcSet="/assets/images/jobs/job-toilet-flange-auger-bg-tiny.webp 96w"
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
            <li aria-current="page" style={{ color: 'var(--ink)' }}>
              24/7 Emergency Drain &amp; Plumbing Winnipeg
            </li>
          </ol>
        </nav>

        {/* RED EMERGENCY BANNER */}
        <div
          role="alert"
          aria-live="assertive"
          className="w-full py-4 px-4 text-center"
          style={{ backgroundColor: '#DC2626', color: '#FFFFFF' }}
        >
          <p className="font-700 text-base md:text-lg" style={{ fontWeight: 700 }}>
            WATER RISING RIGHT NOW? Stop reading.{' '}
            <PhoneLink
              className="underline font-800"
              style={{ color: '#FFFFFF', fontWeight: 800 }}
            >
              Call +1 (204) 399-4413.
            </PhoneLink>{' '}
            Shut off the water to the affected fixture, keep people and pets off the affected
            floor, and don&apos;t flush or run the washer.
          </p>
        </div>

        {/* Hero */}
        <section
          className="relative w-full flex items-center overflow-hidden"
          style={{
            minHeight: 'clamp(500px, 70vh, 760px)',
            background: 'linear-gradient(135deg, var(--brand-900) 0%, var(--brand-700) 100%)',
          }}
          aria-labelledby="emergency-hero-h1"
        >
          <picture
            className="absolute inset-0 z-0 opacity-20"
            aria-hidden="true"
          >
            <source
              type="image/webp"
              srcSet="/assets/images/jobs/job-toilet-flange-auger-bg-tiny.webp 96w"
              sizes="100vw"
            />
            <img
              src="/assets/images/jobs/job-toilet-flange-auger-bg-tiny.webp"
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
                WINNIPEG · SELKIRK · ST. NORBERT · 100 KM AROUND — OPEN 24/7/365
              </p>
              <h1
                id="emergency-hero-h1"
                className="text-white mb-5"
                style={{ fontWeight: 800 }}
              >
                24/7 Emergency Plumber &amp; Drain Cleaning in Winnipeg — We Answer, We Come,
                We Fix It
              </h1>
              <p
                className="text-xl leading-relaxed mb-8"
                style={{ color: 'rgba(255,255,255,0.88)' }}
              >
                Emergencies don&apos;t schedule themselves for Tuesday at 10 a.m. Pro Drain
                Cleaning runs genuine 24/7/365 emergency service across Winnipeg, Selkirk,
                St. Norbert and every community within 100 km — a real technician answers the
                phone, not an answering service, and we&apos;ll tell you what to do right now while
                we&apos;re on the way.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-5">
                <PhoneLink
                  className="btn-primary shimmer-btn text-base"
                >
                  Call Now — +1 (204) 399-4413
                </PhoneLink>
                <Link
                  href="https://wa.me/12043994413?text=Hi%2C%20I%20have%20a%20drain%20emergency"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp text-base"
                >
                  WhatsApp Us
                </Link>
                <Link href="#emergency-contact" className="btn-secondary-white text-base">
                  Get Help Now
                </Link>
              </div>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Open 24/7/365 · Winnipeg + 100 km · Real technician answers
              </p>
            </div>
          </div>
        </section>

        <TrustStrip />

        {/* Intro block */}
        <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="mb-5" style={{ color: 'var(--navy-900)' }}>
              Emergency Drain Cleaning in Winnipeg, 24/7 — Not a Callback Queue
            </h2>
            <p className="text-lg leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
              Emergencies don&apos;t schedule themselves for Tuesday at 10 a.m. They happen at 2
              a.m. on a long weekend, on Christmas morning, and during the first heavy rain of
              spring when half the city needs a plumber at once. Pro Drain Cleaning runs
              genuine 24/7/365 emergency service across Winnipeg, Selkirk, St. Norbert and every
              community within 100 km — a real technician answers the phone, not an answering
              service, and we&apos;ll tell you what to do right now while we&apos;re on the way.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--muted)' }}>
              Every truck carries full-size drain machines, a hydro jetter, an HD camera and a
              locator, so we clear it on the first visit. And even at 3 a.m., you get a flat price
              you approve before we start work.
            </p>
          </div>
        </section>

        {/* THE SERVICE ACCORDION — 4 items */}
        <EmergencyAccordion />


        {/* What counts as an emergency: commercial-intent hub for "emergency plumber winnipeg", "emergency drain cleaning", "24 hour plumber winnipeg" */}
        <section className="section-padding" style={{ backgroundColor: 'var(--navy-100)' }}>
          <div className="container-wide max-w-5xl mx-auto">
            <h2 className="mb-4" style={{ color: 'var(--navy-900)' }}>
              Emergency Plumber in Winnipeg: What Counts as an Emergency
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: 'var(--muted)' }}>
              If water is coming up where it should not, rising instead of draining, or you have no working toilet, it is an emergency. Call{' '}
              <PhoneLink className="font-700 hover:underline" style={{ color: 'var(--orange-600)', fontWeight: 700 }}>+1 (204) 399-4413</PhoneLink>
              {' '}any time. These are the calls we get most often, what to do before we arrive, and where to read more.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="card-base p-6">
                <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Sewer backup or a floor drain backing up</h3>
                <p className="text-base leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>Sewage or dirty water coming up through a basement floor drain almost always means the main sewer line is blocked. Stop using every fixture in the house, keep people and pets off the wet floor, and call.</p>
                <Link href="/main-sewer-line-unclogging-winnipeg" style={{ color: 'var(--orange-600)', fontWeight: 600 }} className="hover:underline">Main sewer line cleaning and unclogging &rarr;</Link>
              </div>
              <div className="card-base p-6">
                <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Toilet overflowing or water rising in the tub</h3>
                <p className="text-base leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>Turn the supply valve behind the toilet clockwise to stop it filling. If water comes up in the tub or shower when you flush, the blockage is past the toilet, in the main line.</p>
                <Link href="/blog/toilet-flush-backs-up-into-bathtub-winnipeg" style={{ color: 'var(--orange-600)', fontWeight: 600 }} className="hover:underline">Why the tub fills when you flush &rarr;</Link>
              </div>
              <div className="card-base p-6">
                <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Flooded basement or sump pump failure</h3>
                <p className="text-base leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>If the sump pit is full and the pump is silent, running non-stop or cycling, the pump has failed or cannot keep up. Unplug it only if you can do so without standing in water.</p>
                <Link href="/sump-pump-repair-winnipeg" style={{ color: 'var(--orange-600)', fontWeight: 600 }} className="hover:underline">Emergency sump pump repair &rarr;</Link>
              </div>
              <div className="card-base p-6">
                <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Burst or frozen pipe</h3>
                <p className="text-base leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>Shut off the main water valve first, then open a tap to drain the line. Never thaw a pipe with an open flame.</p>
                <Link href="/blog/frozen-pipes-winnipeg-how-to-thaw-safely" style={{ color: 'var(--orange-600)', fontWeight: 600 }} className="hover:underline">Frozen pipes and drains: how to thaw safely &rarr;</Link>
              </div>
              <div className="card-base p-6">
                <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Blocked basement floor drain</h3>
                <p className="text-base leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>Standing water around a floor drain, or water appearing when the washer drains, needs clearing before the next load or flush pushes more water up.</p>
                <Link href="/basement-floor-drain-cleaning-winnipeg" style={{ color: 'var(--orange-600)', fontWeight: 600 }} className="hover:underline">Basement floor drain cleaning &rarr;</Link>
              </div>
              <div className="card-base p-6">
                <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>Restaurant or commercial kitchen drain down</h3>
                <p className="text-base leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>A blocked grease line or floor drain in a kitchen can shut service down. We work overnight and around your hours so you open on time.</p>
                <Link href="/restaurant-commercial-drain-cleaning-winnipeg" style={{ color: 'var(--orange-600)', fontWeight: 600 }} className="hover:underline">Commercial and restaurant drain cleaning &rarr;</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 24-hour / after-hours section */}
        <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
          <div className="container-wide max-w-4xl mx-auto">
            <h2 className="mb-5" style={{ color: 'var(--navy-900)' }}>
              24 Hour Plumber in Winnipeg: Nights, Weekends and Holidays
            </h2>
            <p className="text-lg leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
              Most drain emergencies happen outside office hours: late at night after a full day of laundry and dishes, on long weekends when the house is full, and during the first heavy rain or rapid spring melt. Our phone is answered around the clock, every day of the year, and nights and holidays are priced the same way as any other call: a flat price you approve before we start.
            </p>
            <h3 className="font-700 text-lg mb-2" style={{ color: 'var(--navy-900)', fontWeight: 700 }}>What happens when you call</h3>
            <ol className="flex flex-col gap-3 mb-6 list-decimal pl-6 text-base leading-relaxed" style={{ color: 'var(--ink)' }}>
              <li>A real person answers and asks what is happening, so we know whether it is the main line, a single fixture, a pump or a pipe.</li>
              <li>We tell you what to do right now to limit the damage while a technician is on the way.</li>
              <li>We give you an honest arrival estimate for your address, in Winnipeg or anywhere within about 100 km.</li>
              <li>On site, we find the cause, give you a flat price, and clear it once you approve. Main line jobs are checked on camera.</li>
            </ol>
            <p className="text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
              Need the step-by-step version for a specific problem? Read the{' '}
              <Link href="/blog/emergency-drain-cleaning-winnipeg-24-7-complete-guide" style={{ color: 'var(--orange-600)', fontWeight: 600 }} className="hover:underline">emergency drain cleaning guide</Link>
              {' '}or what to do{' '}
              <Link href="/blog/sewer-backup-what-to-do" style={{ color: 'var(--orange-600)', fontWeight: 600 }} className="hover:underline">when sewage backs up into your basement</Link>.
            </p>
          </div>
        </section>

        <ServiceAreaStrip />

        {/* FAQ */}
        <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="text-center mb-10" style={{ color: 'var(--navy-900)' }}>
              Emergency Service Questions, Answered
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
                { label: 'Sewer Backup — What to Do', href: '/blog/sewer-backup-what-to-do' },
                { label: 'Sewer Backup: Who to Call First', href: '/blog/sewer-backup-who-to-call-first-winnipeg' },
                { label: 'Floor Drain Backing Up After Heavy Rain', href: '/blog/floor-drain-backing-up-after-heavy-rain-winnipeg' },
                { label: 'Emergency Plumber Winnipeg — When to Call', href: '/blog/emergency-plumber-winnipeg-24-7-guide' },
                { label: 'Spring Thaw Basement Flooding Winnipeg', href: '/blog/spring-thaw-basement-flooding-winnipeg' },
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
          id="emergency-contact"
          className="section-padding"
          style={{ backgroundColor: 'var(--white)' }}
        >
          <div className="container-wide max-w-2xl mx-auto text-center">
            <h2 className="mb-3" style={{ color: 'var(--navy-900)' }}>
              Need Emergency Help Right Now?
            </h2>
            <p className="text-lg mb-8" style={{ color: 'var(--muted)' }}>
              Don&apos;t type —{' '}
              <PhoneLink
                className="font-700 underline"
                style={{ color: 'var(--orange-600)', fontWeight: 700 }}
              >
                call +1 (204) 399-4413
              </PhoneLink>
              . A real technician answers 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PhoneLink className="btn-primary shimmer-btn">
                Call Now — +1 (204) 399-4413
              </PhoneLink>
              <Link
                href="https://wa.me/12043994413?text=Hi%2C%20I%20have%20a%20drain%20emergency"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                WhatsApp Us
              </Link>
            </div>
          </div>
        </section>

        <GoogleReviews set="emergency" heading="Emergency Call Reviews From Winnipeg Customers" />
        <FinalCTABand />
      </main>

      <Footer />
      <MobileActionBar />
    </>
  );
}
