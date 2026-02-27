'use client'
import { useEffect, useRef } from 'react'
import { ProcessStep, PortableTextBlock } from '../lib/types'

interface ProcessProps {
  data: ProcessStep[] | null
}

function renderPortableText(blocks: PortableTextBlock[]): React.ReactNode {
  return blocks.map((block) => {
    if (block._type !== 'block') return null
    const content = block.children.map((span) => {
      let node: React.ReactNode = span.text
      if (span.marks.includes('strong')) node = <strong key={span._key}>{node}</strong>
      if (span.marks.includes('em')) node = <em key={span._key}>{node}</em>
      return <span key={span._key}>{node}</span>
    })
    return <span key={block._key}>{content}</span>
  })
}

const FALLBACK_STEPS: ProcessStep[] = [
  {
    _id: 'p1',
    step_number: '01',
    label: 'Stage One',
    title: 'Discovery & Audit',
    body: [],
    deliverables: ['Market Research', 'Competitor Audit', 'Audience Mapping', 'Brand Audit'],
    order: 1,
  },
  {
    _id: 'p2',
    step_number: '02',
    label: 'Stage Two',
    title: 'Strategy & Positioning',
    body: [],
    deliverables: ['Brand Strategy', 'Positioning Statement', 'Value Proposition', 'Messaging Architecture'],
    order: 2,
  },
  {
    _id: 'p3',
    step_number: '03',
    label: 'Stage Three',
    title: 'Identity Design',
    body: [],
    deliverables: ['Logo System', 'Colour Palette', 'Type System', 'Brand Guidelines'],
    order: 3,
  },
  {
    _id: 'p4',
    step_number: '04',
    label: 'Stage Four',
    title: 'Launch & Activation',
    body: [],
    deliverables: ['Website', 'Launch Campaign', 'Social Setup', 'Press Kit'],
    order: 4,
  },
  {
    _id: 'p5',
    step_number: '05',
    label: 'Stage Five',
    title: 'Growth & Performance',
    body: [],
    deliverables: ['Paid Media', 'SEO', 'Content Engine', 'Analytics Setup'],
    order: 5,
  },
  {
    _id: 'p6',
    step_number: '06',
    label: 'Stage Six — The Summit',
    title: 'Brand Authority',
    body: [],
    deliverables: ['Category Leadership', 'PR & Earned Media', 'Community', 'Flywheel'],
    order: 6,
  },
]

const FALLBACK_BODY: Record<string, string> = {
  'p1': 'We map the terrain before we take a single step. Competitive landscape, audience psychology, market positioning gaps — we find the altitude others have missed.',
  'p2': 'Where do you live in the market? What do you uniquely own? We craft a positioning framework that makes you the only logical choice — not just a good one.',
  'p3': 'Logo. Colour. Typography. Geometry. Tone of voice. We build a complete identity system that works at 16px and 16 metres — one that will age like stone, not trend.',
  'p4': 'GTM strategy, website, social presence, and launch content — all timed and sequenced for maximum initial impact. You don\'t get a second first impression.',
  'p5': 'Paid, organic, and referral channels — all calibrated to your brand\'s specific economics. We track every rupee and iterate until we find the equation that scales.',
  'p6': 'When people in your market think of what you do, they think of you first. That\'s brand authority. That\'s the peak. We don\'t stop until you\'re there.',
}

export default function Process({ data }: ProcessProps) {
  const processFillRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const processFill = processFillRef.current
    const processSection = sectionRef.current
    if (!processFill || !processSection) return

    const onScroll = () => {
      const rect = processSection.getBoundingClientRect()
      const total = processSection.offsetHeight - window.innerHeight
      const progress = Math.max(0, Math.min(1, -rect.top / total))
      processFill.style.height = (progress * 100) + '%'
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const steps = (data && data.length > 0) ? data : FALLBACK_STEPS

  return (
    <section id="process" ref={sectionRef}>
      <div className="process-header">
        <div>
          <div className="section-label reveal">How we climb</div>
          <h2 className="process-heading reveal reveal-delay-1">The <em>Ascent</em><br />Process.</h2>
        </div>
        <p className="reveal reveal-delay-2" style={{ maxWidth: '300px', fontSize: '14px', color: 'var(--ink-mid)', lineHeight: '1.7' }}>
          Six stages from discovery to brand authority. Every step deliberate. None optional.
        </p>
      </div>

      <div className="process-steps">
        <div className="process-line">
          <div className="process-line-fill" id="process-fill" ref={processFillRef}></div>
        </div>

        {steps.map((step, i) => {
          const isLast = i === steps.length - 1
          const bodyText = FALLBACK_BODY[step._id] ?? ''

          return (
            <div
              key={step._id}
              className={`process-step${isLast ? ' process-step--last' : ''}`}
              style={isLast ? { borderBottom: 'none' } : undefined}
            >
              <div className="step-indicator">
                <div className="step-num">{step.step_number}</div>
              </div>
              <div className="step-content">
                <div className="step-label">{step.label}</div>
                <div className="step-title">{step.title}</div>
                <p className="step-body">
                  {step.body && step.body.length > 0
                    ? renderPortableText(step.body)
                    : bodyText
                  }
                </p>
                <div className="step-deliverables">
                  {step.deliverables.map((d, di) => (
                    <span className="deliverable" key={di}>{d}</span>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
