import { bookingUrl, diningVenues, experiences, faqs, site, villas, weddings } from './data/site'
import { SITE_URL } from './seo'

type ToolResult = { content: { type: 'text'; text: string }[] }

type WebMcpTool = {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  annotations?: { readOnlyHint?: boolean }
  execute: (input: Record<string, unknown>) => Promise<ToolResult> | ToolResult
}

type ModelContext = {
  registerTool?: (tool: WebMcpTool) => unknown
  provideContext?: (ctx: { tools: WebMcpTool[] }) => unknown
}

const text = (value: unknown): ToolResult => ({
  content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }],
})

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
    execute: () =>
      text({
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
    execute: () => text(villas.map(villaSummary)),
  },
  {
    name: 'list_dining_and_experiences',
    description:
      'List the restaurants and bars (with opening hours), guest experiences (tours, kayaking, massage) and wedding packages offered by Casa De Lipe.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: () =>
      text({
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
    execute: () => text(faqs),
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
    execute: (input) => {
      const url = bookingUrl({
        checkIn: String(input.check_in ?? ''),
        checkOut: String(input.check_out ?? ''),
        adults: Number(input.adults ?? 2),
        children: Number(input.children ?? 0),
        rooms: Number(input.rooms ?? 1),
      })
      if (input.open === true) window.location.href = url
      return text({ booking_url: url })
    },
  },
]

export function registerWebMcpTools() {
  const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext
  if (!mc) return
  if (typeof mc.registerTool === 'function') {
    for (const tool of tools) {
      try {
        mc.registerTool(tool)
      } catch {
        /* already registered */
      }
    }
  } else if (typeof mc.provideContext === 'function') {
    mc.provideContext({ tools })
  }
}
