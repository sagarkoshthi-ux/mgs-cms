import { sanityFetch } from '../lib/sanity'
import {
  heroQuery,
  marqueeQuery,
  aboutQuery,
  servicesQuery,
  processQuery,
  projectsQuery,
  testimonialQuery,
  siteSettingsQuery,
} from '../lib/queries'
import {
  HeroData,
  MarqueeItem,
  AboutData,
  ServiceData,
  ProcessStep,
  ProjectData,
  TestimonialData,
  SiteSettingsData,
} from '../lib/types'

import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import About from '../components/About'
import Services from '../components/Services'
import Process from '../components/Process'
import Work from '../components/Work'
import Testimonial from '../components/Testimonial'
import Footer from '../components/Footer'

const FALLBACK_HERO: HeroData = {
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
    { number: '40', label: 'Brands Built' },
    { number: '8', label: 'Avg. Weeks to Launch' },
    { number: '6', label: 'Core Services' },
    { number: 'Zero', label: 'Specialisation' },
  ],
  background_mode: 'dark',
  topo_enabled: true,
  mountain_svg_url: '',
}

const FALLBACK_MARQUEE: MarqueeItem[] = [
  { _id: 'm1', text: 'Brand Identity', order: 1 },
  { _id: 'm2', text: 'GTM Strategy', order: 2 },
  { _id: 'm3', text: 'Web & App Design', order: 3 },
  { _id: 'm4', text: 'Performance Marketing', order: 4 },
  { _id: 'm5', text: 'Content Creation', order: 5 },
  { _id: 'm6', text: 'Brand Guidelines', order: 6 },
  { _id: 'm7', text: 'Growth Marketing', order: 7 },
  { _id: 'm8', text: 'Business Modelling', order: 8 },
]

const FALLBACK_ABOUT: AboutData = {
  section_label: 'The Studio',
  heading: 'We build brands\nthat are built\nto last.',
  heading_emphasis_words: ['built'],
  sticky_visual_svg_url: '',
  blocks: [
    {
      _key: 'b1',
      number: 'Philosophy',
      title: "The mountain goat doesn't hesitate at the edge.",
      body: [],
    },
    {
      _key: 'b2',
      number: 'Approach',
      title: 'We hold the full arc.',
      body: [],
    },
    {
      _key: 'b3',
      number: 'Who we work with',
      title: 'Zero-to-one founders, only.',
      body: [],
    },
    {
      _key: 'b4',
      number: 'Our base',
      title: 'Headquartered in India. Built for everywhere.',
      body: [],
    },
  ],
}

const FALLBACK_SERVICES: ServiceData[] = [
  {
    _id: 's1', number: '01', icon_svg_url: '',
    title: 'Brand Identity',
    description: 'Logo systems, visual identity, brand books, and style guides. We build recognition from zero — the mark, the palette, the geometry, the language.',
    tags: ['Logo Design', 'Visual Identity', 'Brand Book', 'Style Guide'], order: 1,
  },
  {
    _id: 's2', number: '02', icon_svg_url: '',
    title: 'Brand Direction & Guidelines',
    description: 'Strategic direction, brand architecture, and comprehensive guidelines that keep every touchpoint coherent — at any scale, across any channel.',
    tags: ['Strategy', 'Architecture', 'Positioning', 'Voice'], order: 2,
  },
  {
    _id: 's3', number: '03', icon_svg_url: '',
    title: 'Business Modelling & GTM',
    description: "Go-to-market strategy, business model design, pricing frameworks, and launch playbooks. We make sure your brand enters the market with purpose.",
    tags: ['GTM', 'Pricing', 'Launch Plan', 'Business Model'], order: 3,
  },
  {
    _id: 's4', number: '04', icon_svg_url: '',
    title: 'Website & App Design',
    description: 'Product and marketing design — UX research through to pixel-perfect, conversion-ready interfaces. We design things people actually want to use.',
    tags: ['UX Research', 'UI Design', 'Prototyping', 'Development'], order: 4,
  },
  {
    _id: 's5', number: '05', icon_svg_url: '',
    title: 'Content Creation',
    description: 'Multi-channel content built around a coherent brand voice — social, editorial, video, newsletters. Content that sounds like you, but sharper.',
    tags: ['Social', 'Editorial', 'Video', 'Newsletters'], order: 5,
  },
  {
    _id: 's6', number: '06', icon_svg_url: '',
    title: 'Growth & Performance',
    description: 'Paid, organic, and product-led growth. We make your brand work as hard as it looks — measurable, iterative, and built to scale.',
    tags: ['Paid Ads', 'SEO', 'Analytics', 'Optimisation'], order: 6,
  },
]

const FALLBACK_PROCESS: ProcessStep[] = [
  { _id: 'p1', step_number: '01', label: 'Stage One', title: 'Discovery & Audit', body: [], deliverables: ['Market Research', 'Competitor Audit', 'Audience Mapping', 'Brand Audit'], order: 1 },
  { _id: 'p2', step_number: '02', label: 'Stage Two', title: 'Strategy & Positioning', body: [], deliverables: ['Brand Strategy', 'Positioning Statement', 'Value Proposition', 'Messaging Architecture'], order: 2 },
  { _id: 'p3', step_number: '03', label: 'Stage Three', title: 'Identity Design', body: [], deliverables: ['Logo System', 'Colour Palette', 'Type System', 'Brand Guidelines'], order: 3 },
  { _id: 'p4', step_number: '04', label: 'Stage Four', title: 'Launch & Activation', body: [], deliverables: ['Website', 'Launch Campaign', 'Social Setup', 'Press Kit'], order: 4 },
  { _id: 'p5', step_number: '05', label: 'Stage Five', title: 'Growth & Performance', body: [], deliverables: ['Paid Media', 'SEO', 'Content Engine', 'Analytics Setup'], order: 5 },
  { _id: 'p6', step_number: '06', label: 'Stage Six — The Summit', title: 'Brand Authority', body: [], deliverables: ['Category Leadership', 'PR & Earned Media', 'Community', 'Flywheel'], order: 6 },
]

const FALLBACK_PROJECTS: ProjectData[] = [
  {
    _id: 'w1', project_name: 'Terraware Collective', slug: { current: 'terraware-collective' },
    cover_image: { asset_url: '', alt_text: 'Terraware Collective', use_svg_background: true, bg_gradient: 'linear-gradient(135deg, #1A3329 0%, #2D4A3E 50%, #3D6B5A 100%)' },
    tags: ['Brand Identity', 'GTM'], description: '', case_study_url: '#', featured: true, grid_size: 'large', order: 1,
  },
  {
    _id: 'w2', project_name: 'Apex Studio', slug: { current: 'apex-studio' },
    cover_image: { asset_url: '', alt_text: 'Apex Studio', use_svg_background: true, bg_gradient: 'linear-gradient(135deg, #2A1F18 0%, #4A3020 100%)' },
    tags: ['Web Design'], description: '', case_study_url: '#', featured: false, grid_size: 'small', order: 2,
  },
  {
    _id: 'w3', project_name: 'Verdant Foods', slug: { current: 'verdant-foods' },
    cover_image: { asset_url: '', alt_text: 'Verdant Foods', use_svg_background: true, bg_gradient: 'linear-gradient(135deg, #0E1A16 0%, #1D3328 100%)' },
    tags: ['Brand', 'Content'], description: '', case_study_url: '#', featured: false, grid_size: 'small', order: 3,
  },
]

const FALLBACK_TESTIMONIAL: TestimonialData = {
  quote: "Mountain Goat Studios didn't just design our brand — they understood what we were trying to build before we could fully articulate it ourselves. Six weeks from kick-off to launch, and we looked like we'd been in the market for years.",
  highlighted_words: ['understood'],
  name: 'Arjun Mehta',
  role: 'Founder, Terraware Collective — Bangalore',
  avatar_initial: 'A',
  background_word: 'Climb.',
}

const FALLBACK_SITE_SETTINGS: SiteSettingsData = {
  site_title: 'Mountain Goat Studios',
  site_tagline: 'Built to climb.',
  email: 'hello@mountaingoatstudios.in',
  website_url: 'https://mountaingoatstudios.in',
  instagram_url: '#',
  linkedin_url: '#',
  behance_url: '#',
}

export default async function HomePage() {
  const [hero, marquee, about, services, process, projects, testimonial, siteSettings] =
    await Promise.all([
      sanityFetch<HeroData>(heroQuery),
      sanityFetch<MarqueeItem[]>(marqueeQuery),
      sanityFetch<AboutData>(aboutQuery),
      sanityFetch<ServiceData[]>(servicesQuery),
      sanityFetch<ProcessStep[]>(processQuery),
      sanityFetch<ProjectData[]>(projectsQuery),
      sanityFetch<TestimonialData>(testimonialQuery),
      sanityFetch<SiteSettingsData>(siteSettingsQuery),
    ])

  return (
    <>
      <Nav />
      <Hero data={hero ?? FALLBACK_HERO} />
      <Marquee data={marquee ?? FALLBACK_MARQUEE} />
      <About data={about ?? FALLBACK_ABOUT} />
      <Services data={services ?? FALLBACK_SERVICES} />
      <Process data={process ?? FALLBACK_PROCESS} />
      <Work data={projects ?? FALLBACK_PROJECTS} />
      <Testimonial data={testimonial ?? FALLBACK_TESTIMONIAL} />

      {/* CTA — static section */}
      <section id="cta">
        <svg className="cta-geo" viewBox="0 0 1200 700" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="600" cy="350" r="300" stroke="#2D4A3E" strokeWidth="1"/>
          <circle cx="600" cy="350" r="220" stroke="#2D4A3E" strokeWidth="0.5"/>
          <circle cx="600" cy="350" r="140" stroke="#B8A48C" strokeWidth="0.5"/>
          <circle cx="600" cy="350" r="60"  stroke="#B8A48C" strokeWidth="0.5"/>
          <line x1="600" y1="50" x2="600" y2="650" stroke="#2D4A3E" strokeWidth="0.5"/>
          <line x1="300" y1="350" x2="900" y2="350" stroke="#2D4A3E" strokeWidth="0.5"/>
          <path d="M380 580 L600 180 L820 580" stroke="#2D4A3E" strokeWidth="1" fill="none"/>
          <circle cx="600" cy="180" r="5" fill="#C05A38" opacity="0.6"/>
        </svg>

        <div className="cta-label reveal">Ready to ascend?</div>
        <h2 className="cta-heading reveal reveal-delay-1">
          Let&apos;s <em>build</em><br />something<br />worth climbing.
        </h2>
        <p className="cta-sub reveal reveal-delay-2">
          Tell us where you are. We&apos;ll chart the path to where you need to be.
        </p>
        <div className="cta-btn-group reveal reveal-delay-3">
          <a href="mailto:hello@mountaingoatstudios.in" className="btn-large">
            <span>Start a project</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 13 L13 3 M13 3 H7 M13 3 V9" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
            </svg>
          </a>
          <a
            href="mailto:hello@mountaingoatstudios.in"
            className="btn-ghost"
            style={{ borderColor: 'rgba(45,74,62,0.25)', color: 'var(--ink-mid)' }}
          >
            hello@mountaingoatstudios.in
          </a>
        </div>
      </section>

      <Footer data={siteSettings ?? FALLBACK_SITE_SETTINGS} />
    </>
  )
}
