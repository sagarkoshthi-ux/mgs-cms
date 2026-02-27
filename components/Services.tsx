'use client'
import { useEffect, useRef } from 'react'
import { ServiceData } from '../lib/types'

interface ServicesProps {
  data: ServiceData[] | null
}

const FALLBACK_SERVICES: ServiceData[] = [
  {
    _id: 's1',
    number: '01',
    icon_svg_url: '',
    title: 'Brand Identity',
    description: 'Logo systems, visual identity, brand books, and style guides. We build recognition from zero — the mark, the palette, the geometry, the language.',
    tags: ['Logo Design', 'Visual Identity', 'Brand Book', 'Style Guide'],
    order: 1,
  },
  {
    _id: 's2',
    number: '02',
    icon_svg_url: '',
    title: 'Brand Direction & Guidelines',
    description: 'Strategic direction, brand architecture, and comprehensive guidelines that keep every touchpoint coherent — at any scale, across any channel.',
    tags: ['Strategy', 'Architecture', 'Positioning', 'Voice'],
    order: 2,
  },
  {
    _id: 's3',
    number: '03',
    icon_svg_url: '',
    title: 'Business Modelling & GTM',
    description: 'Go-to-market strategy, business model design, pricing frameworks, and launch playbooks. We make sure your brand enters the market with purpose.',
    tags: ['GTM', 'Pricing', 'Launch Plan', 'Business Model'],
    order: 3,
  },
  {
    _id: 's4',
    number: '04',
    icon_svg_url: '',
    title: 'Website & App Design',
    description: 'Product and marketing design — UX research through to pixel-perfect, conversion-ready interfaces. We design things people actually want to use.',
    tags: ['UX Research', 'UI Design', 'Prototyping', 'Development'],
    order: 4,
  },
  {
    _id: 's5',
    number: '05',
    icon_svg_url: '',
    title: 'Content Creation',
    description: 'Multi-channel content built around a coherent brand voice — social, editorial, video, newsletters. Content that sounds like you, but sharper.',
    tags: ['Social', 'Editorial', 'Video', 'Newsletters'],
    order: 5,
  },
  {
    _id: 's6',
    number: '06',
    icon_svg_url: '',
    title: 'Growth & Performance',
    description: 'Paid, organic, and product-led growth. We make your brand work as hard as it looks — measurable, iterative, and built to scale.',
    tags: ['Paid Ads', 'SEO', 'Analytics', 'Optimisation'],
    order: 6,
  },
]

const FALLBACK_ICONS: React.ReactNode[] = [
  <svg key="i1" className="sc-icon" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="20" stroke="#C8D9D3" strokeWidth="1" opacity="0.4"/>
    <path d="M10 36 L24 10 L38 36" stroke="#C8D9D3" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
    <circle cx="24" cy="10" r="3" fill="#C05A38"/>
    <line x1="10" y1="36" x2="38" y2="36" stroke="#C8D9D3" strokeWidth="1.5" opacity="0.6"/>
  </svg>,
  <svg key="i2" className="sc-icon" viewBox="0 0 48 48" fill="none">
    <rect x="4" y="8" width="40" height="32" stroke="#C8D9D3" strokeWidth="1" opacity="0.4" rx="1"/>
    <path d="M4 18 L44 18" stroke="#C8D9D3" strokeWidth="0.8" opacity="0.3"/>
    <circle cx="10" cy="13" r="2" fill="#C05A38"/>
    <circle cx="16" cy="13" r="2" fill="rgba(200,217,211,0.3)"/>
    <circle cx="22" cy="13" r="2" fill="rgba(200,217,211,0.2)"/>
    <path d="M12 26 L20 32 L36 22" stroke="#C8D9D3" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
  </svg>,
  <svg key="i3" className="sc-icon" viewBox="0 0 48 48" fill="none">
    <path d="M8 40 L8 28 L18 28 L18 40" stroke="#C8D9D3" strokeWidth="1.2" fill="none" opacity="0.6"/>
    <path d="M20 40 L20 18 L30 18 L30 40" stroke="#C8D9D3" strokeWidth="1.2" fill="none" opacity="0.4"/>
    <path d="M32 40 L32 8 L42 8 L42 40" stroke="#C05A38" strokeWidth="1.2" fill="none" opacity="0.8"/>
    <line x1="4" y1="40" x2="44" y2="40" stroke="#C8D9D3" strokeWidth="1" opacity="0.4"/>
    <path d="M10 26 L22 16 L32 22 L42 8" stroke="rgba(200,217,211,0.5)" strokeWidth="1" fill="none" strokeDasharray="2 2"/>
  </svg>,
  <svg key="i4" className="sc-icon" viewBox="0 0 48 48" fill="none">
    <rect x="4" y="6" width="40" height="28" stroke="#C8D9D3" strokeWidth="1" opacity="0.4" rx="2"/>
    <path d="M4 34 L44 34 L40 42 L8 42 Z" stroke="#C8D9D3" strokeWidth="1" opacity="0.3" fill="none"/>
    <rect x="14" y="12" width="20" height="16" stroke="#C05A38" strokeWidth="1" fill="none" opacity="0.6"/>
    <path d="M18 18 L22 22 L30 14" stroke="#C8D9D3" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
  </svg>,
  <svg key="i5" className="sc-icon" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="16" r="8" stroke="#C8D9D3" strokeWidth="1" opacity="0.5"/>
    <circle cx="10" cy="34" r="6" stroke="#C8D9D3" strokeWidth="1" opacity="0.4"/>
    <circle cx="38" cy="34" r="6" stroke="#C05A38" strokeWidth="1" opacity="0.7"/>
    <line x1="17" y1="22" x2="14" y2="29" stroke="#C8D9D3" strokeWidth="0.8" opacity="0.3"/>
    <line x1="31" y1="22" x2="34" y2="29" stroke="#C8D9D3" strokeWidth="0.8" opacity="0.3"/>
    <line x1="16" y1="34" x2="32" y2="34" stroke="#C8D9D3" strokeWidth="0.8" opacity="0.2" strokeDasharray="2 2"/>
  </svg>,
  <svg key="i6" className="sc-icon" viewBox="0 0 48 48" fill="none">
    <path d="M6 38 Q12 20 20 26 Q26 30 30 12 Q34 -2 42 10" stroke="#C05A38" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <circle cx="42" cy="10" r="3" fill="#C05A38"/>
    <circle cx="20" cy="26" r="2" fill="rgba(200,217,211,0.5)"/>
    <circle cx="30" cy="12" r="2" fill="rgba(200,217,211,0.5)"/>
    <line x1="4" y1="40" x2="44" y2="40" stroke="rgba(200,217,211,0.2)" strokeWidth="0.8"/>
  </svg>,
]

export default function Services({ data }: ServicesProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const progFillRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scroller = scrollerRef.current
    const progFill = progFillRef.current
    if (!scroller || !progFill) return

    let isDragging = false
    let startX = 0
    let scrollLeft = 0

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true
      scroller.classList.add('dragging')
      startX = e.pageX - scroller.offsetLeft
      scrollLeft = scroller.scrollLeft
    }
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      const x = e.pageX - scroller.offsetLeft
      const walk = (x - startX) * 1.5
      scroller.scrollLeft = scrollLeft - walk
    }
    const onMouseUp = () => {
      isDragging = false
      scroller.classList.remove('dragging')
    }
    const onScroll = () => {
      const max = scroller.scrollWidth - scroller.clientWidth
      const pct = max > 0 ? (scroller.scrollLeft / max) * 100 : 0
      progFill.style.width = pct + '%'
    }

    scroller.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    scroller.addEventListener('scroll', onScroll)

    return () => {
      scroller.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
      scroller.removeEventListener('scroll', onScroll)
    }
  }, [])

  const services = (data && data.length > 0) ? data : FALLBACK_SERVICES
  const total = services.length

  return (
    <section id="services">
      <div className="services-header">
        <div>
          <div className="section-label reveal" style={{ color: 'rgba(200,217,211,0.5)' }}>— What we do</div>
          <h2 className="services-heading reveal reveal-delay-1">What we <em>do</em><br />for you.</h2>
        </div>
        <p className="services-desc reveal reveal-delay-2">
          Drag to explore all six service pillars that make up the full Mountain Goat stack.
        </p>
      </div>

      <div className="services-scroller" id="services-scroll" ref={scrollerRef}>
        {services.map((service, i) => (
          <div className="service-card" key={service._id}>
            <div className="sc-num">
              {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              {' '}
              <div className="sc-arrow">
                <svg width="10" height="10" viewBox="0 0 10 10">
                  <path d="M2 8 L8 2 M8 2 H4 M8 2 V6" stroke="white" strokeWidth="1" fill="none"/>
                </svg>
              </div>
            </div>
            {service.icon_svg_url ? (
              <img className="sc-icon" src={service.icon_svg_url} alt={service.title} />
            ) : (
              FALLBACK_ICONS[i] ?? null
            )}
            <div className="sc-title">{service.title}</div>
            <p className="sc-body">{service.description}</p>
            <div className="sc-tags">
              {service.tags.map((tag, ti) => (
                <span className="sc-tag" key={ti}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="services-progress">
        <div className="progress-info">01</div>
        <div className="progress-track">
          <div className="progress-fill" id="prog-fill" ref={progFillRef}></div>
        </div>
        <div className="progress-info">{String(total).padStart(2, '0')}</div>
      </div>
    </section>
  )
}
