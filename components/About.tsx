import { AboutData, PortableTextBlock } from '../lib/types'

interface AboutProps {
  data: AboutData | null
}

function renderHeading(text: string, emphasisWords: string[]): React.ReactNode {
  const lines = text.split('\n')
  return lines.map((line, lineIdx) => {
    const words = line.split(' ')
    const renderedWords = words.map((word, wordIdx) => {
      const isEm = emphasisWords.includes(word)
      return (
        <span key={wordIdx}>
          {wordIdx > 0 && ' '}
          {isEm ? <em>{word}</em> : word}
        </span>
      )
    })
    return (
      <span key={lineIdx}>
        {lineIdx > 0 && <br />}
        {renderedWords}
      </span>
    )
  })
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
    return <p key={block._key} className="about-block-body">{content}</p>
  })
}

const FALLBACK_DATA: AboutData = {
  section_label: 'The Studio',
  heading: 'We build brands\nthat are built\nto last.',
  heading_emphasis_words: ['built'],
  sticky_visual_svg_url: '',
  blocks: [
    {
      _key: 'b1',
      number: 'Philosophy',
      title: 'The mountain goat doesn\'t hesitate at the edge.',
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

const FALLBACK_BODY_TEXT: Record<string, string> = {
  'Philosophy': 'It finds the next step. That\'s what we do for brands. We partner with founders at the earliest, most uncertain stage — zero to one — and we find the footing. Not the trendy path. The right one.',
  'Approach': 'Identity. Strategy. Execution. Growth. We don\'t silo. We don\'t hand off. Because disjointed brand efforts create disjointed brands. One studio, one vision, one ascent — from conception to market dominance.',
  'Who we work with': 'We work with founders who need to prove something exists, then make it matter. If you\'re building something that didn\'t exist before — we want to work on it. The steeper the climb, the better the view.',
  'Our base': 'mountaingoatstudios.in — working with founders across India, Southeast Asia, and beyond. Full-stack. Remote-first. Ruthlessly results-oriented.',
}

export default function About({ data }: AboutProps) {
  if (!data) {
    data = FALLBACK_DATA
  }

  const emphasisWords = data.heading_emphasis_words ?? []

  return (
    <section id="about">
      <div className="about-grid">
        <div className="about-left">
          <div className="section-label reveal">{data.section_label}</div>
          <h2 className="about-heading reveal reveal-delay-1">
            {renderHeading(data.heading, emphasisWords)}
          </h2>

          {data.sticky_visual_svg_url ? (
            <img className="about-geo reveal reveal-delay-2" src={data.sticky_visual_svg_url} alt="Mountain geometry" />
          ) : (
            <svg className="about-geo reveal reveal-delay-2" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="130" cy="130" r="124" stroke="#2D4A3E" strokeWidth="0.8" opacity="0.2"/>
              <circle cx="130" cy="130" r="96" stroke="#2D4A3E" strokeWidth="0.8" opacity="0.15"/>
              <circle cx="130" cy="130" r="68" stroke="#B8A48C" strokeWidth="0.8" opacity="0.2"/>
              <circle cx="130" cy="130" r="40" stroke="#B8A48C" strokeWidth="0.8" opacity="0.15"/>
              <line x1="130" y1="6" x2="130" y2="254" stroke="#2D4A3E" strokeWidth="0.5" opacity="0.12"/>
              <line x1="6" y1="130" x2="254" y2="130" stroke="#2D4A3E" strokeWidth="0.5" opacity="0.12"/>
              <line x1="42.8" y1="42.8" x2="217.2" y2="217.2" stroke="#2D4A3E" strokeWidth="0.3" opacity="0.08"/>
              <line x1="217.2" y1="42.8" x2="42.8" y2="217.2" stroke="#2D4A3E" strokeWidth="0.3" opacity="0.08"/>
              <path className="geo-draw" d="M60 195 L130 80 L200 195" stroke="#2D4A3E" strokeWidth="2.5" fill="none" strokeLinejoin="round" strokeDasharray="300" strokeDashoffset="300"/>
              <path className="geo-draw-2" d="M130 80 L168 118" stroke="#2D4A3E" strokeWidth="1.5" fill="none" strokeDasharray="60" strokeDashoffset="60"/>
              <line x1="60" y1="195" x2="200" y2="195" stroke="#2D4A3E" strokeWidth="2" opacity="0.8"/>
              <circle cx="130" cy="80" r="5" fill="#C05A38"/>
              <circle cx="60" cy="195" r="3" fill="none" stroke="#2D4A3E" strokeWidth="1.5" opacity="0.6"/>
              <circle cx="200" cy="195" r="3" fill="none" stroke="#2D4A3E" strokeWidth="1.5" opacity="0.6"/>
              <circle cx="168" cy="118" r="3" fill="none" stroke="#2D4A3E" strokeWidth="1" opacity="0.5"/>
            </svg>
          )}
        </div>

        <div className="about-right">
          {data.blocks.map((block, i) => (
            <div
              key={block._key}
              className="about-block"
              style={i === data!.blocks.length - 1 ? { borderBottom: '1px solid var(--border)' } : undefined}
            >
              <div className="about-block-num">{block.number}</div>
              <div className="about-block-title">{block.title}</div>
              {block.body && block.body.length > 0
                ? renderPortableText(block.body)
                : (
                  <p className="about-block-body">
                    {FALLBACK_BODY_TEXT[block.number] ?? ''}
                  </p>
                )
              }
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
