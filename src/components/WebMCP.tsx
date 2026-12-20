'use client';

import { useEffect } from 'react';

/**
 * WebMCP: registers read-only tools with the browser's agent API (navigator.modelContext)
 * so a browsing AI agent can answer questions about Pro Drain Cleaning without scraping the page.
 * It renders nothing, adds no layout work, and does nothing in browsers without WebMCP.
 * Every value below is already published on this site.
 */

type Json = Record<string, unknown>;

const DATA = {
  "business": {
    "name": "Pro Drain Cleaning",
    "website": "https://prodraincleaning.ca",
    "summary": "24/7 drain cleaning, main sewer line unclogging, restaurant and commercial drain service and emergency plumbing in Winnipeg, Selkirk, St. Norbert and every community within 100 km of Winnipeg, Manitoba, Canada. A real technician answers the phone and WhatsApp around the clock.",
    "location": "671 Pasadena Ave, Winnipeg, MB R3T 2T2, Canada.",
    "serviceArea": "Winnipeg and every community within 100 km, including Selkirk, St. Norbert, Headingley, Oak Bluff, Lorette, Niverville, Steinbach, Stonewall, East and West St. Paul.",
    "hours": "Open 24 hours a day, 7 days a week.",
    "contact": {
      "primary": "Call or WhatsApp +1 (204) 399-4413, any hour.",
      "phone": "+1 (204) 399-4413",
      "email": "prodraincleaningcentre@gmail.com",
      "booking": "https://prodraincleaning.ca/book-online",
      "googleBusinessProfile": "https://share.google/w9mTdNzb99PsA3uMT"
    },
    "llmsTxt": "https://prodraincleaning.ca/llms.txt"
  },
  "services": [
    {
      "name": "Drain Cleaning",
      "summary": "Kitchen, bathroom, tub, shower, toilet, floor and laundry drains, plus main line clearing, using snaking, hydro jetting and camera inspection.",
      "url": "https://prodraincleaning.ca/drain-cleaning-winnipeg"
    },
    {
      "name": "Main Sewer Line Unclogging",
      "summary": "Tree root removal, hydro jetting for sewer lines, sewer camera inspection, sewer line locating and sewer backup cleanup.",
      "url": "https://prodraincleaning.ca/main-sewer-line-unclogging-winnipeg"
    },
    {
      "name": "Restaurant and Commercial Drain Cleaning",
      "summary": "Grease trap lines, floor drains, commercial kitchen and washroom drains, storm drains and preventive maintenance programs.",
      "url": "https://prodraincleaning.ca/restaurant-commercial-drain-cleaning-winnipeg"
    },
    {
      "name": "Plumbing Services",
      "summary": "Faucet and toilet repair, garbage disposal repair, leak detection, pipe and water line repair, drain installation.",
      "url": "https://prodraincleaning.ca/plumbing-services-winnipeg"
    },
    {
      "name": "Hydro Jetting",
      "summary": "High-pressure water jetting to scour drain and sewer pipe walls clean.",
      "url": "https://prodraincleaning.ca/hydro-jetting-winnipeg"
    },
    {
      "name": "Sewer Camera Inspection",
      "summary": "Live camera inspection that locates the cause and position of a blockage or damage.",
      "url": "https://prodraincleaning.ca/sewer-camera-inspection-winnipeg"
    },
    {
      "name": "Sump Pump Repair",
      "summary": "Sump pump repair and emergency service, 24/7.",
      "url": "https://prodraincleaning.ca/sump-pump-repair-winnipeg"
    },
    {
      "name": "Sump Pump Installation and Replacement",
      "summary": "New sump pits, pedestal and submersible pumps, battery backups and discharge lines.",
      "url": "https://prodraincleaning.ca/sump-pump-installation-winnipeg"
    },
    {
      "name": "Backwater Valve Installation",
      "summary": "In-line backwater valve on the main sewer line with an access cover; permit and City inspection required.",
      "url": "https://prodraincleaning.ca/backwater-valve-installation-winnipeg"
    },
    {
      "name": "Clogged Toilet Plumber",
      "summary": "Toilet augering, toilet pulled when needed, main line cleared when the toilet backs up into the tub.",
      "url": "https://prodraincleaning.ca/toilet-unclogging-winnipeg"
    },
    {
      "name": "Frozen Pipe Thawing",
      "summary": "Flame-free frozen pipe thawing, burst pipe and water line repair, frozen drains, 24/7.",
      "url": "https://prodraincleaning.ca/frozen-pipe-thawing-winnipeg"
    },
    {
      "name": "24/7 Emergency Drain and Plumbing",
      "summary": "Emergency drain cleaning, sewer backup, clogged toilet and flood response at any hour, every day of the year.",
      "url": "https://prodraincleaning.ca/emergency-drain-plumbing-winnipeg"
    }
  ],
  "contact": {
    "primary": "Call or WhatsApp +1 (204) 399-4413, any hour.",
    "phone": "+1 (204) 399-4413",
    "email": "prodraincleaningcentre@gmail.com",
    "booking": "https://prodraincleaning.ca/book-online",
    "googleBusinessProfile": "https://share.google/w9mTdNzb99PsA3uMT",
    "contactPage": "https://prodraincleaning.ca/contact",
    "hours": "Open 24 hours a day, 7 days a week."
  },
  "process": {
    "steps": [
      "Call or WhatsApp +1 (204) 399-4413 at any hour, or use the online booking page.",
      "You get an estimate range over the phone.",
      "On site, the technician gives a firm flat-rate quote in writing.",
      "You approve the price before any work starts.",
      "On main sewer line clearing, an HD camera inspection verifies the result and the footage is sent to you."
    ],
    "note": "Estimate range by phone, firm flat-rate written quote on site, approved by the customer before work begins.",
    "contactPage": "https://prodraincleaning.ca/contact"
  },
  "pages": [
    {
      "path": "/",
      "label": "Home"
    },
    {
      "path": "/drain-cleaning-winnipeg",
      "label": "Drain cleaning"
    },
    {
      "path": "/main-sewer-line-unclogging-winnipeg",
      "label": "Main sewer line unclogging"
    },
    {
      "path": "/emergency-drain-plumbing-winnipeg",
      "label": "24/7 emergency service"
    },
    {
      "path": "/restaurant-commercial-drain-cleaning-winnipeg",
      "label": "Commercial drain cleaning"
    },
    {
      "path": "/areas",
      "label": "Areas served"
    },
    {
      "path": "/book-online",
      "label": "Book online"
    },
    {
      "path": "/contact",
      "label": "Contact"
    }
  ]
} as {
  business: Json;
  services: { name: string; summary: string; url: string }[];
  contact: Json;
  process: { steps: string[]; note: string };
  pages: { path: string; label: string }[];
  prices?: { note: string; items: { name: string; range: string; timeline?: string }[] };
};

const textResult = (data: unknown) => ({
  content: [{ type: 'text', text: typeof data === 'string' ? data : JSON.stringify(data, null, 2) }],
  structuredContent: typeof data === 'string' ? undefined : data,
});

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

const tools: any[] = [
  {
    name: 'get_business_info',
    title: 'About Pro Drain Cleaning',
    description:
      'Get a short factual summary of Pro Drain Cleaning: what it does, where it operates and how to reach it. Call this first when asked who the business is or whether it fits a need.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: READ_ONLY,
    execute: async () => textResult(DATA.business),
  },
  {
    name: 'list_services',
    title: 'List services',
    description:
      'List the services Pro Drain Cleaning offers, each with a one-line summary and the page that describes it. Optionally filter by a keyword such as a service or topic name.',
    inputSchema: {
      type: 'object',
      properties: { query: { type: 'string', description: 'Optional keyword to filter services, for example "seo" or "drone".' } },
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    execute: async (args: { query?: string } = {}) => {
      const q = (args.query || '').toLowerCase().trim();
      const items = DATA.services.filter((s) => !q || `${s.name} ${s.summary}`.toLowerCase().includes(q));
      return textResult({ count: items.length, services: items });
    },
  },
  {
    name: 'get_contact_options',
    title: 'Contact options',
    description:
      'Get the ways to contact Pro Drain Cleaning (phone, messaging, email, contact page) and the hours it can be reached. Use this when a user wants to book, ask a question or request a quote.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: READ_ONLY,
    execute: async () => textResult(DATA.contact),
  },
  {
    name: 'get_quote_process',
    title: 'How to get a quote',
    description:
      'Explain how an enquiry works at Pro Drain Cleaning: the steps from first contact to a confirmed price. Use this for "how do I get started" or "how does pricing work" questions.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: READ_ONLY,
    execute: async () => textResult(DATA.process),
  },
  ...(DATA.prices
    ? [
        {
          name: 'get_published_prices',
          title: 'Published prices',
          description:
            'Get the price ranges Pro Drain Cleaning publishes on its website, by project type. These are indicative ranges; the final price is a fixed quote confirmed before work starts.',
          inputSchema: { type: 'object', properties: {}, additionalProperties: false },
          annotations: READ_ONLY,
          execute: async () => textResult(DATA.prices),
        },
      ]
    : []),
  {
    name: 'open_page',
    title: 'Open a page on this site',
    description:
      'Navigate the current browser tab to a page of this website, for example the contact page. This changes the page the user is looking at but does not submit or change any data.',
    inputSchema: {
      type: 'object',
      properties: {
        page: { type: 'string', enum: DATA.pages.map((p) => p.path), description: 'Site path to open.' },
      },
      required: ['page'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    execute: async (args: { page?: string } = {}) => {
      const page = DATA.pages.find((p) => p.path === args.page);
      if (!page) {
        return { isError: true, content: [{ type: 'text', text: `Unknown page. Allowed values: ${DATA.pages.map((p) => p.path).join(', ')}` }] };
      }
      window.location.assign(page.path);
      return textResult(`Opening ${page.label} (${page.path}).`);
    },
  },
];

export default function WebMCP() {
  useEffect(() => {
    const mc: any = (navigator as any).modelContext || (document as any).modelContext;
    if (!mc) return;
    const registered: string[] = [];
    try {
      if (typeof mc.registerTool === 'function') {
        for (const tool of tools) {
          try {
            mc.registerTool(tool);
            registered.push(tool.name);
          } catch {
            /* a tool may already be registered (fast refresh); ignore */
          }
        }
      } else if (typeof mc.provideContext === 'function') {
        mc.provideContext({ tools });
      }
    } catch {
      /* WebMCP is optional; never break the page */
    }
    return () => {
      try {
        if (typeof mc.unregisterTool === 'function') registered.forEach((n) => mc.unregisterTool(n));
      } catch {
        /* ignore */
      }
    };
  }, []);

  return null;
}
