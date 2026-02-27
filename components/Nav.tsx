'use client'
import { useEffect } from 'react'

export default function Nav() {
  useEffect(() => {
    const nav = document.getElementById('nav') as HTMLElement
    const heroEl = document.getElementById('hero') as HTMLElement
    const handleScroll = () => {
      const s = window.scrollY
      nav.classList.toggle('scrolled', s > 60)
      if (heroEl) {
        nav.classList.toggle('dark-nav', s < heroEl.offsetHeight - 80)
      }
    }
    nav.classList.add('dark-nav')
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav id="nav" className="dark-nav">
      <a href="#" className="nav-logo">MGS — Mountain Goat Studios</a>
      <ul className="nav-links">
        <li><a href="#about" className="nav-link">Studio</a></li>
        <li><a href="#services" className="nav-link">Services</a></li>
        <li><a href="#process" className="nav-link">Process</a></li>
        <li><a href="#work" className="nav-link">Work</a></li>
        <li><a href="#cta" className="nav-cta">Let&apos;s climb →</a></li>
      </ul>
      <div className="nav-hamburger">
        <span></span><span></span>
      </div>
    </nav>
  )
}
