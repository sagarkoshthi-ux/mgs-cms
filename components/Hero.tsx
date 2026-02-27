'use client'
import { useEffect, useRef } from 'react'
import { HeroData } from '../lib/types'

interface HeroProps {
  data: HeroData | null
}

function renderTitleLine(text: string, italicWords: string[]): React.ReactNode {
  const words = text.split(' ')
  return words.map((word, i) => {
    const isItalic = italicWords.includes(word)
    return (
      <span key={i}>
        {i > 0 && ' '}
        {isItalic ? <em className="title-italic">{word}</em> : word}
      </span>
    )
  })
}

export default function Hero({ data }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let W = 0, H = 0, time = 0
    let animId: number

    function resizeCanvas() {
      if (!canvas) return
      W = canvas.width = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    function drawTopo() {
      if (!ctx) return
      ctx.clearRect(0, 0, W, H)
      ctx.strokeStyle = 'rgba(200, 217, 211, 1)'
      ctx.lineWidth = 0.6

      const lines = 18
      for (let i = 0; i < lines; i++) {
        const baseY = (H / (lines - 1)) * i
        ctx.beginPath()
        ctx.moveTo(0, baseY)

        for (let x = 0; x <= W; x += 6) {
          const freq1 = 0.0035, freq2 = 0.007, freq3 = 0.0018
          const amp1 = 28 + i * 2.5
          const amp2 = 14 + i * 1.2
          const amp3 = 8
          const t = time * 0.0004

          const y = baseY
            + Math.sin(x * freq1 + t + i * 0.6) * amp1
            + Math.sin(x * freq2 + t * 1.3 + i * 0.3) * amp2
            + Math.sin(x * freq3 + t * 0.7 + i * 1.1) * amp3

          ctx.lineTo(x, y)
        }
        ctx.stroke()
      }

      ctx.strokeStyle = 'rgba(192, 90, 56, 0.15)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(W * 0.25, H)
      ctx.lineTo(W * 0.62, H * 0.12)
      ctx.lineTo(W * 0.85, H * 0.6)
      ctx.stroke()

      time++
      animId = requestAnimationFrame(drawTopo)
    }
    drawTopo()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animId)
    }
  }, [])

  const label = data?.label ?? 'Full-Stack Brand & Marketing Studio — India'
  const titleLine1 = data?.title_line_1 ?? 'Mountain'
  const titleLine2 = data?.title_line_2 ?? 'Goat'
  const titleLine3 = data?.title_line_3 ?? 'Studios.'
  const italicWords = data?.italic_words ?? ['Goat']
  const description = data?.description ?? 'We take zero-to-one brands from concept to market — sure-footed on every terrain.'
  const primaryCtaLabel = data?.primary_cta_label ?? 'Our Services'
  const primaryCtaUrl = data?.primary_cta_url ?? '#services'
  const secondaryCtaLabel = data?.secondary_cta_label ?? 'See Work'
  const secondaryCtaUrl = data?.secondary_cta_url ?? '#work'
  const stats = data?.stats ?? [
    { number: '40', label: 'Brands Built' },
    { number: '8', label: 'Avg. Weeks to Launch' },
    { number: '6', label: 'Core Services' },
    { number: 'Zero', label: 'Specialisation' },
  ]
  const mountainSvgUrl = data?.mountain_svg_url ?? null

  return (
    <section id="hero">
      <canvas id="topo-canvas" ref={canvasRef}></canvas>

      {mountainSvgUrl ? (
        <img className="hero-mountain" src={mountainSvgUrl} alt="Mountain illustration" />
      ) : (
        <svg className="hero-mountain" viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="600" cy="450" r="380" stroke="white" strokeWidth="0.5" opacity="0.08"/>
          <circle cx="600" cy="450" r="300" stroke="white" strokeWidth="0.5" opacity="0.06"/>
          <circle cx="600" cy="450" r="220" stroke="white" strokeWidth="0.5" opacity="0.04"/>
          <path d="M100 800 L420 200 L540 380 L640 160 L900 700" stroke="rgba(200,217,211,0.25)" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
          <path d="M0 750 L280 380 L380 520 L500 280 L600 400 L900 600" stroke="rgba(200,217,211,0.1)" strokeWidth="1" fill="none" strokeLinejoin="round"/>
          <path d="M100 800 L420 200 L540 380 L640 160 L900 700 L900 900 L0 900 Z" fill="rgba(45,74,62,0.3)"/>
          <circle cx="640" cy="160" r="8" fill="#C05A38"/>
          <circle cx="640" cy="160" r="20" stroke="#C05A38" strokeWidth="0.5" fill="none" opacity="0.4"/>
          <circle cx="640" cy="160" r="36" stroke="#C05A38" strokeWidth="0.3" fill="none" opacity="0.2"/>
          <path d="M200 800 Q450 650 640 400 Q750 280 900 320" stroke="rgba(184,164,140,0.1)" strokeWidth="1" fill="none"/>
          <path d="M0 820 Q350 700 580 500 Q700 400 900 430" stroke="rgba(184,164,140,0.08)" strokeWidth="1" fill="none"/>
          <circle cx="640" cy="160" r="2" fill="rgba(200,217,211,0.3)"/>
          <circle cx="420" cy="200" r="2" fill="rgba(200,217,211,0.2)"/>
        </svg>
      )}

      <div className="hero-scroll-hint">
        <div className="scroll-line"></div>
        <span>Scroll</span>
      </div>

      <div className="hero-label">{label}</div>
      <h1 className="hero-title">
        <span className="hero-title-line l1">
          <span className="hero-title-inner">{renderTitleLine(titleLine1, italicWords)}</span>
        </span>
        <span className="hero-title-line l2">
          <span className="hero-title-inner">{renderTitleLine(titleLine2, italicWords)}</span>
        </span>
        <span className="hero-title-line l3">
          <span className="hero-title-inner">{renderTitleLine(titleLine3, italicWords)}</span>
        </span>
      </h1>

      <div className="hero-sub-row">
        <p className="hero-desc">{description}</p>
        <div className="hero-cta-group">
          <a href={primaryCtaUrl} className="btn-primary">
            <span>{primaryCtaLabel}</span><span>→</span>
          </a>
          <a href={secondaryCtaUrl} className="btn-ghost">{secondaryCtaLabel}</a>
        </div>
      </div>

      <div className="hero-stats">
        {stats.map((stat, i) => (
          <div className="hero-stat" key={i}>
            {i === 3 ? (
              <div className="stat-num" style={{ fontSize: '28px' }}>
                Zero<em style={{ color: 'var(--stone)' }}>-to-one</em>
              </div>
            ) : (
              <div className="stat-num" data-count={stat.number}>0</div>
            )}
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
