// Run with: sanity exec sanity/seed.ts --with-user-token
import { createClient } from '@sanity/client'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'bgh8a722',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
  apiVersion: '2024-03-20',
})

async function seed() {
  console.log('🌱 Starting seed process...')

  // --- Hero Section ---
  console.log('Seeding Hero...')
  await client.createOrReplace({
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
      { _key: 's1', number: '40', label: 'Brands Built' },
      { _key: 's2', number: '8', label: 'Avg. Weeks to Launch' },
      { _key: 's3', number: '6', label: 'Core Services' },
      { _key: 's4', number: 'Zero', label: 'Specialisation' },
    ],
    background_mode: 'sage',
    topo_enabled: true
  })

  // --- Marquee Items ---
  console.log('Seeding Marquee...')
  const marqueeItems = [
    { text: 'Brand Identity', order: 1 },
    { text: 'Web Design', order: 2 },
    { text: 'Go-to-Market', order: 3 },
    { text: 'Positioning', order: 4 },
  ]
  for (const m of marqueeItems) {
    await client.createOrReplace({
      _id: `marquee-${m.order}`,
      _type: 'marquee',
      text: m.text,
      order: m.order,
    })
  }

  // --- About Section ---
  console.log('Seeding About...')
  await client.createOrReplace({
    _id: 'about',
    _type: 'about',
    section_label: 'The Studio',
    heading: 'We build brands\nthat are built\nto last.',
    heading_emphasis_words: ['built'],
    blocks: [
      {
        _key: 'b1',
        number: 'Philosophy',
        title: "The mountain goat doesn't hesitate at the edge.",
        body: [{ _key: 'bb1', _type: 'block', children: [{ _key: 'c1', _type: 'span', text: "It finds the next step. That's what we do for brands. We partner with founders at the earliest, most uncertain stage — zero to one — and we find the footing. Not the trendy path. The right one.", marks: [] }], style: 'normal' }],
      },
      {
        _key: 'b2',
        number: 'Approach',
        title: 'We hold the full arc.',
        body: [{ _key: 'bb2', _type: 'block', children: [{ _key: 'c2', _type: 'span', text: "Identity. Strategy. Execution. Growth. We don't silo. We don't hand off. Because disjointed brand efforts create disjointed brands. One studio, one vision, one ascent — from conception to market dominance.", marks: [] }], style: 'normal' }],
      },
      {
        _key: 'b3',
        number: 'Who we work with',
        title: 'Zero-to-one founders, only.',
        body: [{ _key: 'bb3', _type: 'block', children: [{ _key: 'c3', _type: 'span', text: "We work with founders who need to prove something exists, then make it matter. If you're building something that didn't exist before — we want to work on it. The steeper the climb, the better the view.", marks: [] }], style: 'normal' }],
      },
      {
        _key: 'b4',
        number: 'Our base',
        title: 'Headquartered in India. Built for everywhere.',
        body: [{ _key: 'bb4', _type: 'block', children: [{ _key: 'c4', _type: 'span', text: "mountaingoatstudios.in — working with founders across India, Southeast Asia, and beyond. Full-stack. Remote-first. Ruthlessly results-oriented.", marks: [] }], style: 'normal' }],
      },
    ]
  })

  // --- Services Section ---
  console.log('Seeding Services...')
  const services = [
    { id: 's1', number: '01', title: 'Brand Identity', desc: 'Logo systems, visual identity, brand books, and style guides. We build recognition from zero — the mark, the palette, the geometry, the language.', tags: ['Logo Design', 'Visual Identity', 'Brand Book', 'Style Guide'], order: 1 },
    { id: 's2', number: '02', title: 'Brand Direction & Guidelines', desc: 'Strategic direction, brand architecture, and comprehensive guidelines that keep every touchpoint coherent — at any scale, across any channel.', tags: ['Strategy', 'Architecture', 'Positioning', 'Voice'], order: 2 },
    { id: 's3', number: '03', title: 'Business Modelling & GTM', desc: 'Go-to-market strategy, business model design, pricing frameworks, and launch playbooks. We make sure your brand enters the market with purpose.', tags: ['GTM', 'Pricing', 'Launch Plan', 'Business Model'], order: 3 },
    { id: 's4', number: '04', title: 'Website & App Design', desc: 'Product and marketing design — UX research through to pixel-perfect, conversion-ready interfaces. We design things people actually want to use.', tags: ['UX Research', 'UI Design', 'Prototyping', 'Development'], order: 4 },
    { id: 's5', number: '05', title: 'Content Creation', desc: 'Multi-channel content built around a coherent brand voice — social, editorial, video, newsletters. Content that sounds like you, but sharper.', tags: ['Social', 'Editorial', 'Video', 'Newsletters'], order: 5 },
    { id: 's6', number: '06', title: 'Growth & Performance', desc: 'Paid, organic, and product-led growth. We make your brand work as hard as it looks — measurable, iterative, and built to scale.', tags: ['Paid Ads', 'SEO', 'Analytics', 'Optimisation'], order: 6 },
  ]
  for (let s of services) {
    await client.createOrReplace({
      _id: `service-${s.id}`,
      _type: 'service',
      number: s.number,
      title: s.title,
      description: s.desc,
      tags: s.tags,
      order: s.order,
    })
  }

  // --- Process Section ---
  console.log('Seeding Process...')
  const processes = [
    { id: 'p1', num: '01', label: 'Stage One', title: 'Discovery & Audit', d: ['Market Research', 'Competitor Audit', 'Audience Mapping', 'Brand Audit'], order: 1, text: "We map the terrain before we take a single step. Competitive landscape, audience psychology, market positioning gaps — we find the altitude others have missed." },
    { id: 'p2', num: '02', label: 'Stage Two', title: 'Strategy & Positioning', d: ['Brand Strategy', 'Positioning Statement', 'Value Proposition', 'Messaging Architecture'], order: 2, text: "Where do you live in the market? What do you uniquely own? We craft a positioning framework that makes you the only logical choice — not just a good one." },
    { id: 'p3', num: '03', label: 'Stage Three', title: 'Identity Design', d: ['Logo System', 'Colour Palette', 'Type System', 'Brand Guidelines'], order: 3, text: "Logo. Colour. Typography. Geometry. Tone of voice. We build a complete identity system that works at 16px and 16 metres — one that will age like stone, not trend." },
    { id: 'p4', num: '04', label: 'Stage Four', title: 'Launch & Activation', d: ['Website', 'Launch Campaign', 'Social Setup', 'Press Kit'], order: 4, text: "GTM strategy, website, social presence, and launch content — all timed and sequenced for maximum initial impact. You don't get a second first impression." },
    { id: 'p5', num: '05', label: 'Stage Five', title: 'Growth & Performance', d: ['Paid Media', 'SEO', 'Content Engine', 'Analytics Setup'], order: 5, text: "Paid, organic, and referral channels — all calibrated to your brand's specific economics. We track every rupee and iterate until we find the equation that scales." },
    { id: 'p6', num: '06', label: 'Stage Six — The Summit', title: 'Brand Authority', d: ['Category Leadership', 'PR & Earned Media', 'Community', 'Flywheel'], order: 6, text: "When people in your market think of what you do, they think of you first. That's brand authority. That's the peak. We don't stop until you're there." },
  ]
  for (let p of processes) {
    await client.createOrReplace({
      _id: `processStep-${p.id}`,
      _type: 'processStep',
      step_number: p.num,
      label: p.label,
      title: p.title,
      deliverables: p.d,
      order: p.order,
      body: [{ _key: `pb${p.id}`, _type: 'block', children: [{ _key: `pc${p.id}`, _type: 'span', text: p.text, marks: [] }], style: 'normal' }]
    })
  }

  // --- Projects Section ---
  console.log('Seeding Projects...')
  const projects = [
    { id: 'w1', name: 'Terraware Collective', tags: ['Brand Identity', 'GTM'], featured: true, size: 'large', order: 1, grad: 'linear-gradient(135deg, #1A3329 0%, #2D4A3E 50%, #3D6B5A 100%)' },
    { id: 'w2', name: 'Apex Studio', tags: ['Web Design'], featured: false, size: 'small', order: 2, grad: 'linear-gradient(135deg, #2A1F18 0%, #4A3020 100%)' },
    { id: 'w3', name: 'Verdant Foods', tags: ['Brand', 'Content'], featured: false, size: 'small', order: 3, grad: 'linear-gradient(135deg, #0E1A16 0%, #1D3328 100%)' },
  ]
  for (let pr of projects) {
    await client.createOrReplace({
      _id: `project-${pr.id}`,
      _type: 'project',
      project_name: pr.name,
      slug: { _type: 'slug', current: pr.name.toLowerCase().replace(/ /g, '-') },
      tags: pr.tags,
      featured: pr.featured,
      grid_size: pr.size,
      order: pr.order,
      case_study_url: '#',
      cover_image: {
        _type: 'object',
        use_svg_background: true,
        bg_gradient: pr.grad,
        alt_text: pr.name
      }
    })
  }

  // --- Testimonial Section ---
  console.log('Seeding Testimonial...')
  await client.createOrReplace({
    _id: 'testimonial',
    _type: 'testimonial',
    quote: "Mountain Goat Studios didn't just design our brand — they understood what we were trying to build before we could fully articulate it ourselves. Six weeks from kick-off to launch, and we looked like we'd been in the market for years.",
    highlighted_words: ['understood'],
    name: 'Arjun Mehta',
    role: 'Founder, Terraware Collective — Bangalore',
    avatar_initial: 'A',
    background_word: 'Climb.',
  })

  // --- Site Settings ---
  console.log('Seeding Site Settings...')
  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    title: 'Mountain Goat Studios',
    description: 'We build brands that are built to last.',
  })

  console.log('✅ Seed complete')
}

seed().catch(console.error)
