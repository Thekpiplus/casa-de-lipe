import { diningVenues, experiences, faqs, villas, weddings } from './data/catalog'
import { bookingUrl, site } from './data/site'
const SITE_URL = 'https://casadelipe.com'

type ToolResult = { content: { type: 'text'; text: string }[] }

type WebMcpTool = {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  annotations?: { readOnlyHint?: boolean }
  execute: (input: Record<string, unknown>) => unknown
}

type ModelContext = {
  registerTool?: (tool: WebMcpTool) => unknown
  provideContext?: (ctx: { tools: WebMcpTool[] }) => unknown
}

type WithModelContext = { modelContext?: ModelContext }

/** navigator.modelContext (before Chrome 150) expects MCP-style content blocks. */
const legacyResult = (value: unknown): ToolResult => ({
  content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }],
})

const isDate = (value: unknown): value is string =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))

const count = (value: unknown, fallback: number, min: number, max: number) => {
  const n = Math.trunc(Number(value ?? fallback))
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback
}

const villaSummary = (v: (typeof villas)[number]) => ({
  slug: v.slug,
  name: v.name,
  size: v.size,
  guests: v.guests,
  bed: v.bed,
  summary: v.summary,
  amenities: v.amenities,
  features: v.features,
  url: `${SITE_URL}/villas/${v.slug}`,
})

const tools: WebMcpTool[] = [
  {
    name: 'get_resort_info',
    description:
      'Get Casa De Lipe Pool Villa contact details (phone, email, address, social profiles), location and a short description of the resort on Koh Lipe, Thailand.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => ({
      name: 'Casa De Lipe Pool Villa',
      description: site.tagline,
      telephone: site.phone,
      email: site.email,
      address: site.address,
      map: site.maps,
      social: site.social,
      website: SITE_URL,
    }),
  },
  {
    name: 'list_villas',
    description: 'List the pool villa types at Casa De Lipe with size, occupancy, bed type and amenities.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => villas.map(villaSummary),
  },
  {
    name: 'list_dining_and_experiences',
    description:
      'List the restaurants and bars (with opening hours), guest experiences (tours, kayaking, massage) and wedding packages offered by Casa De Lipe.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => ({
      dining: diningVenues.map((d) => ({ name: d.name, kind: d.kicker, summary: d.summary, hours: d.hours })),
      experiences: experiences.map((e) => ({ name: e.name, duration: e.kicker, summary: e.summary, details: e.details })),
      weddings: weddings.map((w) => ({ name: w.name, capacity: w.capacity, summary: w.summary })),
    }),
  },
  {
    name: 'get_faqs',
    description: 'Answers to frequently asked questions about Casa De Lipe: getting there, meal times, tours, weddings.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => faqs,
  },
  {
    name: 'check_availability',
    description:
      'Open the Casa De Lipe booking engine to check villa availability and live rates for the given dates. Returns the booking URL; set open to true to navigate this tab to it.',
    inputSchema: {
      type: 'object',
      properties: {
        check_in: { type: 'string', format: 'date', description: 'Check-in date, YYYY-MM-DD' },
        check_out: { type: 'string', format: 'date', description: 'Check-out date, YYYY-MM-DD' },
        adults: { type: 'integer', minimum: 1, maximum: 12, default: 2 },
        children: { type: 'integer', minimum: 0, maximum: 8, default: 0 },
        rooms: { type: 'integer', minimum: 1, maximum: 10, default: 1 },
        open: { type: 'boolean', default: false, description: 'Navigate the page to the booking engine' },
      },
      required: ['check_in', 'check_out'],
    },
    execute: (input = {}) => {
      const { check_in: checkIn, check_out: checkOut } = input
      if (!isDate(checkIn) || !isDate(checkOut) || checkOut <= checkIn) {
        return { error: 'check_in and check_out must be YYYY-MM-DD dates, with check_out after check_in.' }
      }
      const url = bookingUrl({
        checkIn,
        checkOut,
        adults: count(input.adults, 2, 1, 12),
        children: count(input.children, 0, 0, 8),
        rooms: count(input.rooms, 1, 1, 10),
      })
      if (input.open === true) window.location.href = url
      return { booking_url: url }
    },
  },
]

export function registerWebMcpTools() {
  const current = (document as Document & WithModelContext).modelContext
  const mc = current || (navigator as Navigator & WithModelContext).modelContext
  if (!mc) return
  const exposed = current
    ? tools
    : tools.map((tool) => ({ ...tool, execute: (input: Record<string, unknown>) => legacyResult(tool.execute(input)) }))
  // A duplicate or rejected tool must never stop the page from loading.
  const ignore = () => {}
  if (typeof mc.registerTool === 'function') {
    for (const tool of exposed) {
      try {
        Promise.resolve(mc.registerTool(tool)).catch(ignore)
      } catch {
        ignore()
      }
    }
  } else if (typeof mc.provideContext === 'function') {
    try {
      mc.provideContext({ tools: exposed })
    } catch {
      ignore()
    }
  }
}
