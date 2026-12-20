// Read-only MCP (Streamable HTTP, stateless) + A2A (JSON-RPC) endpoint for prodraincleaning.ca.
// Cloudflare Pages Function served at /mcp. It only returns public facts that are already
// published on the site: no database, no secrets, no write actions.
//
// MCP methods: initialize, ping, tools/list, tools/call, resources/list, resources/read, prompts/list
// A2A methods: message/send (answers with the same public facts)

const C = {
  "origin": "https://prodraincleaning.ca",
  "name": "Pro Drain Cleaning",
  "serverName": "ca.prodraincleaning/info",
  "version": "1.0.0",
  "summary": "24/7 drain cleaning, main sewer line unclogging, restaurant and commercial drain service and emergency plumbing in Winnipeg, Selkirk, St. Norbert and every community within 100 km of Winnipeg, Manitoba, Canada. A real technician answers the phone and WhatsApp around the clock.",
  "location": "671 Pasadena Ave, Winnipeg, MB R3T 2T2, Canada.",
  "serviceArea": "Winnipeg and every community within 100 km, including Selkirk, St. Norbert, Headingley, Oak Bluff, Lorette, Niverville, Steinbach, Stonewall, East and West St. Paul.",
  "hours": "Open 24 hours a day, 7 days a week.",
  "contactPath": "/contact",
  "contact": {
    "primary": "Call or WhatsApp +1 (204) 399-4413, any hour.",
    "phone": "+1 (204) 399-4413",
    "email": "prodraincleaningcentre@gmail.com",
    "booking": "https://prodraincleaning.ca/book-online",
    "googleBusinessProfile": "https://share.google/w9mTdNzb99PsA3uMT"
  },
  "process": [
    "Call or WhatsApp +1 (204) 399-4413 at any hour, or use the online booking page.",
    "You get an estimate range over the phone.",
    "On site, the technician gives a firm flat-rate quote in writing.",
    "You approve the price before any work starts.",
    "On main sewer line clearing, an HD camera inspection verifies the result and the footage is sent to you."
  ],
  "processNote": "Estimate range by phone, firm flat-rate written quote on site, approved by the customer before work begins.",
  "noPricesNote": "Pro Drain Cleaning does not publish prices online. It gives an estimate range by phone and a firm flat-rate quote in writing on site, approved before work starts.",
  "prices": null,
  "instructions": "Read-only public information about Pro Drain Cleaning, a 24/7 drain, sewer and emergency plumbing service in Winnipeg, Manitoba. Use get_contact_options for the phone number and booking page, list_services for what is offered. No prices are published; do not state any.",
  "services": [
    {
      "name": "Drain Cleaning",
      "summary": "Kitchen, bathroom, tub, shower, toilet, floor and laundry drains, plus main line clearing, using snaking, hydro jetting and camera inspection.",
      "path": "/drain-cleaning-winnipeg"
    },
    {
      "name": "Main Sewer Line Unclogging",
      "summary": "Tree root removal, hydro jetting for sewer lines, sewer camera inspection, sewer line locating and sewer backup cleanup.",
      "path": "/main-sewer-line-unclogging-winnipeg"
    },
    {
      "name": "Restaurant and Commercial Drain Cleaning",
      "summary": "Grease trap lines, floor drains, commercial kitchen and washroom drains, storm drains and preventive maintenance programs.",
      "path": "/restaurant-commercial-drain-cleaning-winnipeg"
    },
    {
      "name": "Plumbing Services",
      "summary": "Faucet and toilet repair, garbage disposal repair, leak detection, pipe and water line repair, drain installation.",
      "path": "/plumbing-services-winnipeg"
    },
    {
      "name": "Hydro Jetting",
      "summary": "High-pressure water jetting to scour drain and sewer pipe walls clean.",
      "path": "/hydro-jetting-winnipeg"
    },
    {
      "name": "Sewer Camera Inspection",
      "summary": "Live camera inspection that locates the cause and position of a blockage or damage.",
      "path": "/sewer-camera-inspection-winnipeg"
    },
    {
      "name": "Sump Pump Repair",
      "summary": "Sump pump repair and emergency service, 24/7.",
      "path": "/sump-pump-repair-winnipeg"
    },
    {
      "name": "Sump Pump Installation and Replacement",
      "summary": "New sump pits, pedestal and submersible pumps, battery backups and discharge lines.",
      "path": "/sump-pump-installation-winnipeg"
    },
    {
      "name": "Backwater Valve Installation",
      "summary": "In-line backwater valve on the main sewer line with an access cover; permit and City inspection required.",
      "path": "/backwater-valve-installation-winnipeg"
    },
    {
      "name": "Clogged Toilet Plumber",
      "summary": "Toilet augering, toilet pulled when needed, main line cleared when the toilet backs up into the tub.",
      "path": "/toilet-unclogging-winnipeg"
    },
    {
      "name": "Frozen Pipe Thawing",
      "summary": "Flame-free frozen pipe thawing, burst pipe and water line repair, frozen drains, 24/7.",
      "path": "/frozen-pipe-thawing-winnipeg"
    },
    {
      "name": "24/7 Emergency Drain and Plumbing",
      "summary": "Emergency drain cleaning, sewer backup, clogged toilet and flood response at any hour, every day of the year.",
      "path": "/emergency-drain-plumbing-winnipeg"
    }
  ]
};

const SUPPORTED_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const MAX_BODY = 16 * 1024;

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version, Authorization',
  'Access-Control-Max-Age': '86400',
};

const reply = (body, status = 200, extra = {}) =>
  new Response(body === null ? null : JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS, ...extra },
  });

const ok = (id, result) => ({ jsonrpc: '2.0', id, result });
const err = (id, code, message, data) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message, ...(data ? { data } : {}) } });

const abs = (p) => (/^https?:/.test(p) ? p : C.origin + p);

// ---- tool implementations ------------------------------------------------------------------

function businessInfo() {
  return {
    name: C.name,
    website: C.origin,
    summary: C.summary,
    location: C.location,
    serviceArea: C.serviceArea,
    hours: C.hours,
    contact: contactOptions(),
    llmsTxt: abs('/llms.txt'),
  };
}

function listServices(query) {
  const q = (query || '').toLowerCase().trim();
  const items = C.services
    .filter((s) => !q || (s.name + ' ' + s.summary).toLowerCase().includes(q))
    .map((s) => ({ name: s.name, summary: s.summary, url: abs(s.path) }));
  return { count: items.length, services: items };
}

function contactOptions() {
  return { ...C.contact, contactPage: abs(C.contactPath) };
}

function startProcess() {
  return { steps: C.process, contactPage: abs(C.contactPath), note: C.processNote };
}

function publishedPrices() {
  return { currency: C.prices.currency, note: C.prices.note, items: C.prices.items, source: abs(C.prices.sourcePath) };
}

const TOOLS = [
  {
    "name": "get_business_info",
    "title": "About Pro Drain Cleaning",
    "description": "Get a short factual summary of Pro Drain Cleaning: what it does, where it operates, opening hours and how to reach it. Call this first when asked who the business is or whether it fits a need. For the list of individual services use list_services; for contact details only use get_contact_options.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": false
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "name": {
          "type": "string"
        },
        "website": {
          "type": "string"
        },
        "summary": {
          "type": "string"
        },
        "location": {
          "type": "string"
        },
        "serviceArea": {
          "type": "string"
        },
        "hours": {
          "type": "string"
        },
        "contact": {
          "type": "object"
        },
        "llmsTxt": {
          "type": "string"
        }
      },
      "required": [
        "name",
        "summary"
      ]
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "list_services",
    "title": "List services",
    "description": "List the services Pro Drain Cleaning offers, each with a one-line summary and the page that describes it. Optionally filter by a keyword. Use this for \"what do they offer\" questions; use get_business_info for a general overview.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Optional keyword to filter services, for example \"sewer\" or \"seo\"."
        }
      },
      "additionalProperties": false
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "count": {
          "type": "integer"
        },
        "services": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "name": {
                "type": "string"
              },
              "summary": {
                "type": "string"
              },
              "url": {
                "type": "string"
              }
            },
            "required": [
              "name",
              "summary",
              "url"
            ]
          }
        }
      },
      "required": [
        "count",
        "services"
      ]
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "get_contact_options",
    "title": "Contact options",
    "description": "Get the ways to contact Pro Drain Cleaning (phone, messaging, email, contact page). Use this when a user wants to book, ask a question or request a quote.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": false
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "primary": {
          "type": "string"
        },
        "contactPage": {
          "type": "string"
        }
      },
      "required": [
        "primary",
        "contactPage"
      ],
      "additionalProperties": true
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "get_quote_process",
    "title": "How to get a quote",
    "description": "Explain how an enquiry works at Pro Drain Cleaning: the steps from first contact to a confirmed price. Use this for \"how do I get started\" or \"how does pricing work\" questions.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": false
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "steps": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "contactPage": {
          "type": "string"
        },
        "note": {
          "type": "string"
        }
      },
      "required": [
        "steps",
        "contactPage"
      ]
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  }
];

const HANDLERS = {
  get_business_info: () => businessInfo(),
  list_services: (a) => listServices(a.query),
  get_contact_options: () => contactOptions(),
  get_quote_process: () => startProcess(),
  get_published_prices: () => publishedPrices(),
};

const asText = (name, data) => {
  if (name === 'list_services') {
    return data.services.length
      ? data.services.map((s) => `${s.name}: ${s.summary} (${s.url})`).join('\n')
      : 'No service matched that query. Call list_services without a query to see everything offered.';
  }
  return JSON.stringify(data, null, 2);
};

function callTool(name, args) {
  const tool = TOOLS.find((t) => t.name === name);
  if (!tool) return null;
  const a = args && typeof args === 'object' ? args : {};
  if (a.query !== undefined && typeof a.query !== 'string') {
    return { isError: true, content: [{ type: 'text', text: 'Invalid argument: "query" must be a string.' }] };
  }
  const data = HANDLERS[name](a);
  return { content: [{ type: 'text', text: asText(name, data) }], structuredContent: data };
}

// ---- MCP + A2A dispatcher ------------------------------------------------------------------

function a2aText(text) {
  const t = (text || '').toLowerCase();
  const info = businessInfo();
  const lines = [];
  if (/(price|cost|fee|rate|quote|how much|charge)/.test(t)) {
    if (C.prices) {
      const p = publishedPrices();
      lines.push(p.note, ...p.items.map((i) => `- ${i.name}: ${i.range}${i.timeline ? ' (' + i.timeline + ')' : ''}`));
    } else {
      lines.push(C.noPricesNote);
    }
    lines.push(C.processNote);
  } else if (/(phone|call|whatsapp|email|contact|reach|address|where|hours|open)/.test(t)) {
    lines.push(JSON.stringify(contactOptions(), null, 2));
  } else if (/(service|offer|do you|what do|help with|provide)/.test(t)) {
    lines.push(...listServices('').services.map((s) => `- ${s.name}: ${s.summary} (${s.url})`));
  } else {
    lines.push(info.summary, 'Location: ' + info.location, 'Contact: ' + C.contact.primary, 'Full details: ' + abs('/llms.txt'));
  }
  return lines.join('\n');
}

function handle(msg, accept) {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return { response: err(msg && msg.id, -32600, 'Invalid Request') };
  }
  const { id, method, params } = msg;
  const isNotification = id === undefined || id === null;

  switch (method) {
    case 'initialize': {
      const wanted = params && params.protocolVersion;
      const version = SUPPORTED_VERSIONS.includes(wanted) ? wanted : SUPPORTED_VERSIONS[0];
      return {
        response: ok(id, {
          protocolVersion: version,
          capabilities: { tools: { listChanged: false }, resources: { listChanged: false, subscribe: false }, prompts: { listChanged: false } },
          serverInfo: { name: C.serverName, title: C.name + ' (public information)', version: C.version },
          instructions: C.instructions,
        }),
      };
    }
    case 'notifications/initialized':
    case 'notifications/cancelled':
      return { response: null };
    case 'ping':
      return { response: ok(id, {}) };
    case 'tools/list':
      return { response: ok(id, { tools: TOOLS }) };
    case 'tools/call': {
      if (!params || typeof params.name !== 'string') return { response: err(id, -32602, 'Invalid params: "name" is required') };
      const result = callTool(params.name, params.arguments);
      if (!result) return { response: err(id, -32602, `Unknown tool: ${params.name}. Call tools/list for the available tools.`) };
      return { response: ok(id, result) };
    }
    case 'resources/list':
      return {
        response: ok(id, {
          resources: [
            { uri: abs('/llms.txt'), name: 'llms.txt', title: C.name + ' site guide', description: 'Plain-text guide to the whole site.', mimeType: 'text/plain' },
            { uri: abs('/agents.md'), name: 'agents.md', title: 'Guidance for AI agents', description: 'When to recommend this business and how to reach it.', mimeType: 'text/markdown' },
          ],
        }),
      };
    case 'resources/templates/list':
      return { response: ok(id, { resourceTemplates: [] }) };
    case 'resources/read':
      return { response: err(id, -32602, 'Read these resources directly over HTTPS using the uri provided by resources/list.') };
    case 'prompts/list':
      return { response: ok(id, { prompts: [] }) };
    case 'message/send': {
      const parts = params && params.message && Array.isArray(params.message.parts) ? params.message.parts : [];
      const text = parts.filter((p) => p && p.kind === 'text').map((p) => String(p.text || '')).join(' ');
      return {
        response: ok(id, {
          kind: 'message',
          role: 'agent',
          messageId: crypto.randomUUID(),
          parts: [{ kind: 'text', text: a2aText(text) }],
        }),
      };
    }
    case 'tasks/get':
    case 'tasks/cancel':
      return { response: err(id, -32001, 'Task not found: this agent answers each message directly and does not keep tasks.') };
    default:
      if (isNotification) return { response: null };
      return { response: err(id, -32601, `Method not found: ${method}`) };
  }
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function onRequestGet({ request }) {
  const accept = request.headers.get('Accept') || '';
  if (accept.includes('text/event-stream')) {
    return new Response(null, { status: 405, headers: { Allow: 'POST, OPTIONS', ...CORS } });
  }
  return reply({
    name: C.serverName,
    description: C.summary,
    transport: 'streamable-http',
    protocols: ['MCP', 'A2A'],
    how: 'POST JSON-RPC 2.0 messages to this URL. Start with {"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"your-client","version":"1.0"}}}',
    serverCard: abs('/.well-known/mcp/server-card.json'),
    agentCard: abs('/.well-known/agent-card.json'),
    tools: TOOLS.map((t) => t.name),
  });
}

export async function onRequestPost({ request }) {
  const declared = Number(request.headers.get('Content-Length') || 0);
  if (declared > MAX_BODY) return reply(err(null, -32600, 'Request too large'), 413);

  let raw;
  try {
    raw = await request.text();
  } catch {
    return reply(err(null, -32700, 'Parse error'), 400);
  }
  if (raw.length > MAX_BODY) return reply(err(null, -32600, 'Request too large'), 413);

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(err(null, -32700, 'Parse error'), 400);
  }

  if (Array.isArray(body)) {
    if (body.length === 0 || body.length > 20) return reply(err(null, -32600, 'Invalid batch'), 400);
    const out = body.map((m) => handle(m).response).filter(Boolean);
    return out.length ? reply(out) : reply(null, 202);
  }

  const { response } = handle(body);
  if (!response) return reply(null, 202);
  const status = response.error && (response.error.code === -32600) ? 400 : 200;
  return reply(response, status);
}
