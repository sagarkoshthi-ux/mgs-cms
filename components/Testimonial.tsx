import { TestimonialData } from '../lib/types'

interface TestimonialProps {
  data: TestimonialData | null
}

function renderQuote(quote: string, highlightedWords: string[]): React.ReactNode {
  const words = quote.split(' ')
  const highlighted = new Set(highlightedWords.map(w => w.toLowerCase().replace(/[.,!?;:'"]/g, '')))

  return words.map((word, i) => {
    const stripped = word.toLowerCase().replace(/[.,!?;:'"]/g, '')
    const isHighlighted = highlighted.has(stripped)

    return (
      <span key={i}>
        {i > 0 && ' '}
        {isHighlighted ? <em>{word}</em> : word}
      </span>
    )
  })
}

const FALLBACK: TestimonialData = {
  quote: "Mountain Goat Studios didn't just design our brand — they understood what we were trying to build before we could fully articulate it ourselves. Six weeks from kick-off to launch, and we looked like we'd been in the market for years.",
  highlighted_words: ['understood'],
  name: 'Arjun Mehta',
  role: 'Founder, Terraware Collective — Bangalore',
  avatar_initial: 'A',
  background_word: 'Climb.',
}

export default function Testimonial({ data }: TestimonialProps) {
  const t = data ?? FALLBACK

  return (
    <section id="testimonial">
      <div className="test-bg-text">{t.background_word}</div>
      <div className="test-mark reveal">&ldquo;</div>
      <blockquote className="test-quote reveal reveal-delay-1">
        {renderQuote(t.quote, t.highlighted_words)}
      </blockquote>
      <div className="test-attribution reveal reveal-delay-2">
        <div className="test-avatar">{t.avatar_initial}</div>
        <div>
          <div className="test-name">{t.name}</div>
          <div className="test-role">{t.role}</div>
        </div>
      </div>
    </section>
  )
}
