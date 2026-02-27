/**
 * MGS Content Seed Script
 * Populates Sanity with all fallback content so the CMS is pre-filled.
 *
 * Usage:
 *   1. Add SANITY_TOKEN=<your-write-token> to .env.local
 *      (Create one at https://manage.sanity.io → your project → API → Tokens → Add API token → choose "Editor")
 *   2. node seed.mjs
 */

import { createClient } from '@sanity/client'
import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

// Load .env.local manually
function loadEnv() {
  try {
    const env = readFileSync(resolve(__dirname, '.env.local'), 'utf8')
    for (const line of env.split('\n')) {
      const [key, ...rest] = line.split('=')
      if (key && rest.length) process.env[key.trim()] = rest.join('=').trim()
    }
  } catch {}
}
loadEnv()

const token = process.env.SANITY_TOKEN
if (!token) {
  console.error('\n❌  No SANITY_TOKEN found.')
  console.error('   Add SANITY_TOKEN=<your-editor-token> to .env.local')
  console.error('   Get one at: https://manage.sanity.io → API → Tokens\n')
  process.exit(1)
}

const client = createClient({
  projectId: 'w9wckhro',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
})

// ─── Helper ────────────────────────────────────────────────────────────────
function block(text) {
  return [{
    _type: 'block',
    _key: Math.random().toString(36).slice(2),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: Math.random().toString(36).slice(2), text, marks: [] }],
  }]
}

async function upsert(doc) {
  const result = await client.createOrReplace(doc)
  console.log(`  ✓ ${doc._type}: ${doc._id}`)
  return result
}

// ─── Documents ─────────────────────────────────────────────────────────────
async function seed() {
  console.log('\n🐐  Mountain Goat Studios — Seeding Sanity...\n')

  // ── Site Settings ──────────────────────────────────────────────────────
  console.log('Site Settings')
  await upsert({
    _id: 'siteSettings',
    _type: 'siteSettings',
    site_title: 'Mountain Goat Studios',
    site_tagline: 'Built to climb.',
    email: 'hello@mountaingoatstudios.in',
    website_url: 'https://mountaingoatstudios.in',
    instagram_url: 'https://instagram.com/mountaingoatstudios',
    linkedin_url: 'https://linkedin.com/company/mountaingoatstudios',
    behance_url: 'https://behance.net/mountaingoatstudios',
  })

  // ── Hero ───────────────────────────────────────────────────────────────
  console.log('\nHero Section')
  await upsert({
    _id: 'hero',
    _type: 'hero',
    label: 'Full-Stack Brand & Marketing Studio — India',
    title_line_1: 'Mountain',
    title_line_2: 'Goat',
    title_line_3: 'Studios.',
    italic_words: ['Goat'],
    description: 'We take zero-to-one brands from concept to market — sure-footed on every terrain.',
    primary_cta_label: 'Our Services',
    primary_cta_url: '#services',
    secondary_cta_label: 'See Work',
    secondary_cta_url: '#work',
    stats: [
      { _key: 'stat1', number: '40', label: 'Brands Built' },
      { _key: 'stat2', number: '8', label: 'Avg. Weeks to Launch' },
      { _key: 'stat3', number: '6', label: 'Core Services' },
      { _key: 'stat4', number: 'Zero', label: 'Specialisation' },
    ],
    background_mode: 'dark',
    topo_enabled: true,
  })

  // ── Marquee Items ──────────────────────────────────────────────────────
  console.log('\nMarquee Items')
  const marqueeItems = [
    { text: 'Brand Identity', order: 1 },
    { text: 'GTM Strategy', order: 2 },
    { text: 'Web & App Design', order: 3 },
    { text: 'Performance Marketing', order: 4 },
    { text: 'Content Creation', order: 5 },
    { text: 'Brand Guidelines', order: 6 },
    { text: 'Growth Marketing', order: 7 },
    { text: 'Business Modelling', order: 8 },
  ]
  for (const [i, item] of marqueeItems.entries()) {
    await upsert({ _id: `marquee-${i + 1}`, _type: 'marquee', ...item })
  }

  // ── About ──────────────────────────────────────────────────────────────
  console.log('\nAbout Section')
  await upsert({
    _id: 'about',
    _type: 'about',
    section_label: 'The Studio',
    heading: 'We build brands\nthat are built\nto last.',
    heading_emphasis_words: ['built'],
    blocks: [
      {
        _key: 'block1',
        number: 'Philosophy',
        title: "The mountain goat doesn't hesitate at the edge.",
        body: block("We move with confidence through ambiguity. Where others see risk, we see terrain — and we've learned every handhold. That's the philosophy behind every brand we build."),
      },
      {
        _key: 'block2',
        number: 'Approach',
        title: 'We hold the full arc.',
        body: block("Most agencies hand off at the logo. We stay for the climb — from the first strategy session to the day your growth metrics start compounding. Brand, marketing, and product, joined up."),
      },
      {
        _key: 'block3',
        number: 'Who we work with',
        title: 'Zero-to-one founders, only.',
        body: block("We work exclusively with founders building something from scratch. No legacy brands, no rebrands for the sake of it. If you're creating a new category — or carving out a position in an existing one — that's our terrain."),
      },
      {
        _key: 'block4',
        number: 'Our base',
        title: 'Headquartered in India. Built for everywhere.',
        body: block("Based in Bangalore, we work with founders across India, Southeast Asia, and the Middle East. Same quality, same rigour, regardless of time zone."),
      },
    ],
  })

  // ── Services ───────────────────────────────────────────────────────────
  console.log('\nServices')
  const services = [
    {
      _id: 'service-01', number: '01', title: 'Brand Identity', order: 1,
      description: 'Logo systems, visual identity, brand books, and style guides. We build recognition from zero — the mark, the palette, the geometry, the language.',
      tags: ['Logo Design', 'Visual Identity', 'Brand Book', 'Style Guide'],
    },
    {
      _id: 'service-02', number: '02', title: 'Brand Direction & Guidelines', order: 2,
      description: 'Strategic direction, brand architecture, and comprehensive guidelines that keep every touchpoint coherent — at any scale, across any channel.',
      tags: ['Strategy', 'Architecture', 'Positioning', 'Voice'],
    },
    {
      _id: 'service-03', number: '03', title: 'Business Modelling & GTM', order: 3,
      description: "Go-to-market strategy, business model design, pricing frameworks, and launch playbooks. We make sure your brand enters the market with purpose.",
      tags: ['GTM', 'Pricing', 'Launch Plan', 'Business Model'],
    },
    {
      _id: 'service-04', number: '04', title: 'Website & App Design', order: 4,
      description: 'Product and marketing design — UX research through to pixel-perfect, conversion-ready interfaces. We design things people actually want to use.',
      tags: ['UX Research', 'UI Design', 'Prototyping', 'Development'],
    },
    {
      _id: 'service-05', number: '05', title: 'Content Creation', order: 5,
      description: 'Multi-channel content built around a coherent brand voice — social, editorial, video, newsletters. Content that sounds like you, but sharper.',
      tags: ['Social', 'Editorial', 'Video', 'Newsletters'],
    },
    {
      _id: 'service-06', number: '06', title: 'Growth & Performance', order: 6,
      description: 'Paid, organic, and product-led growth. We make your brand work as hard as it looks — measurable, iterative, and built to scale.',
      tags: ['Paid Ads', 'SEO', 'Analytics', 'Optimisation'],
    },
  ]
  for (const svc of services) {
    await upsert({ _type: 'service', ...svc })
  }

  // ── Process Steps ──────────────────────────────────────────────────────
  console.log('\nProcess Steps')
  const steps = [
    {
      _id: 'process-01', step_number: '01', label: 'Stage One', title: 'Discovery & Audit', order: 1,
      deliverables: ['Market Research', 'Competitor Audit', 'Audience Mapping', 'Brand Audit'],
      body: block("We start by understanding where you are. Deep dives into your market, your competitors, and your audience. Nothing is assumed — everything is mapped."),
    },
    {
      _id: 'process-02', step_number: '02', label: 'Stage Two', title: 'Strategy & Positioning', order: 2,
      deliverables: ['Brand Strategy', 'Positioning Statement', 'Value Proposition', 'Messaging Architecture'],
      body: block("With the landscape mapped, we define your place in it. Positioning statement, value proposition, messaging architecture — the strategic foundation everything else is built on."),
    },
    {
      _id: 'process-03', step_number: '03', label: 'Stage Three', title: 'Identity Design', order: 3,
      deliverables: ['Logo System', 'Colour Palette', 'Type System', 'Brand Guidelines'],
      body: block("Strategy becomes visual. We design a brand identity system that's distinctive, flexible, and built for the long haul — not just the launch."),
    },
    {
      _id: 'process-04', step_number: '04', label: 'Stage Four', title: 'Launch & Activation', order: 4,
      deliverables: ['Website', 'Launch Campaign', 'Social Setup', 'Press Kit'],
      body: block("We take the brand to market. Website, launch campaign, social presence, press kit. Coordinated, considered, and built to make noise."),
    },
    {
      _id: 'process-05', step_number: '05', label: 'Stage Five', title: 'Growth & Performance', order: 5,
      deliverables: ['Paid Media', 'SEO', 'Content Engine', 'Analytics Setup'],
      body: block("Post-launch is where most brands stall. We keep climbing — paid media, SEO, content engine, analytics. Growth that compounds."),
    },
    {
      _id: 'process-06', step_number: '06', label: 'Stage Six — The Summit', title: 'Brand Authority', order: 6,
      deliverables: ['Category Leadership', 'PR & Earned Media', 'Community', 'Flywheel'],
      body: block("The summit isn't the end — it's the base camp for the next climb. Category leadership, earned media, and community flywheels that keep the brand growing without you pushing."),
    },
  ]
  for (const step of steps) {
    await upsert({ _type: 'processStep', ...step })
  }

  // ── Projects ───────────────────────────────────────────────────────────
  console.log('\nProjects')
  const projects = [
    {
      _id: 'project-terraware', _type: 'project',
      project_name: 'Terraware Collective',
      slug: { _type: 'slug', current: 'terraware-collective' },
      cover_image: {
        alt_text: 'Terraware Collective',
        use_svg_background: true,
        bg_gradient: 'linear-gradient(135deg, #1A3329 0%, #2D4A3E 50%, #3D6B5A 100%)',
      },
      tags: ['Brand Identity', 'GTM'],
      description: 'Full brand identity and go-to-market strategy for a regenerative agriculture collective. From naming to launch in six weeks.',
      case_study_url: '#',
      featured: true,
      grid_size: 'large',
      order: 1,
    },
    {
      _id: 'project-apex', _type: 'project',
      project_name: 'Apex Studio',
      slug: { _type: 'slug', current: 'apex-studio' },
      cover_image: {
        alt_text: 'Apex Studio',
        use_svg_background: true,
        bg_gradient: 'linear-gradient(135deg, #2A1F18 0%, #4A3020 100%)',
      },
      tags: ['Web Design'],
      description: 'Portfolio website and brand identity for a Bangalore-based architecture studio.',
      case_study_url: '#',
      featured: false,
      grid_size: 'small',
      order: 2,
    },
    {
      _id: 'project-verdant', _type: 'project',
      project_name: 'Verdant Foods',
      slug: { _type: 'slug', current: 'verdant-foods' },
      cover_image: {
        alt_text: 'Verdant Foods',
        use_svg_background: true,
        bg_gradient: 'linear-gradient(135deg, #0E1A16 0%, #1D3328 100%)',
      },
      tags: ['Brand', 'Content'],
      description: 'Brand identity and content strategy for a direct-to-consumer organic food brand.',
      case_study_url: '#',
      featured: false,
      grid_size: 'small',
      order: 3,
    },
  ]
  for (const proj of projects) {
    await upsert(proj)
  }

  // ── Testimonial ────────────────────────────────────────────────────────
  console.log('\nTestimonial')
  await upsert({
    _id: 'testimonial',
    _type: 'testimonial',
    quote: "Mountain Goat Studios didn't just design our brand — they understood what we were trying to build before we could fully articulate it ourselves. Six weeks from kick-off to launch, and we looked like we'd been in the market for years.",
    highlighted_words: ['understood'],
    name: 'Arjun Mehta',
    role: 'Founder, Terraware Collective — Bangalore',
    avatar_initial: 'A',
    background_word: 'Climb.',
  })

  console.log('\n✅  All content seeded successfully!')
  console.log('   Open http://localhost:3333 to review and publish.\n')
}

seed().catch(err => {
  console.error('\n❌  Seed failed:', err.message)
  process.exit(1)
})
