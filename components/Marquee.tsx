import { MarqueeItem } from '../lib/types'

interface MarqueeProps {
  data: MarqueeItem[] | null
}

const FALLBACK_ITEMS: MarqueeItem[] = [
  { _id: '1', text: 'Brand Identity', order: 1 },
  { _id: '2', text: 'GTM Strategy', order: 2 },
  { _id: '3', text: 'Web & App Design', order: 3 },
  { _id: '4', text: 'Performance Marketing', order: 4 },
  { _id: '5', text: 'Content Creation', order: 5 },
  { _id: '6', text: 'Brand Guidelines', order: 6 },
  { _id: '7', text: 'Growth Marketing', order: 7 },
  { _id: '8', text: 'Business Modelling', order: 8 },
]

export default function Marquee({ data }: MarqueeProps) {
  const items = (data && data.length > 0) ? data : FALLBACK_ITEMS
  const doubled = [...items, ...items]

  return (
    <section id="marquee" className="marquee-section">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <div className="marquee-item" key={`${item._id}-${i}`}>
            {item.text} <div className="marquee-dot"></div>
          </div>
        ))}
      </div>
    </section>
  )
}
