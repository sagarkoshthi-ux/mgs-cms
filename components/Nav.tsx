'use client'
import { useEffect, useRef } from 'react'

export default function Nav() {
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const nav = navRef.current
    const heroEl = document.getElementById('hero') as HTMLElement
    if (!nav) return

    const handleScroll = () => {
      const s = window.scrollY
      nav.classList.toggle('scrolled', s > 60)
      if (heroEl) {
        nav.classList.toggle('dark-nav', s < heroEl.offsetHeight - 80)
      }
    }
    nav.classList.add('dark-nav')
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Hamburger toggle
    const hamburger = nav.querySelector('.nav-hamburger')
    const toggleMenu = () => nav.classList.toggle('nav-menu-open')
    hamburger?.addEventListener('click', toggleMenu)

    // Close menu on nav link click
    const links = nav.querySelectorAll('.nav-link, .nav-cta')
    const closeMenu = () => nav.classList.remove('nav-menu-open')
    links.forEach(link => link.addEventListener('click', closeMenu))

    return () => {
      window.removeEventListener('scroll', handleScroll)
      hamburger?.removeEventListener('click', toggleMenu)
      links.forEach(link => link.removeEventListener('click', closeMenu))
    }
  }, [])

  return (
    <nav id="nav" className="dark-nav" ref={navRef}>
      <a href="#" className="nav-logo">MGS — Mountain Goat Studios</a>
      <ul className="nav-links">
        <li><a href="#about" className="nav-link">Studio</a></li>
        <li><a href="#services" className="nav-link">Services</a></li>
        <li><a href="#process" className="nav-link">Process</a></li>
        <li><a href="#work" className="nav-link">Work</a></li>
        <li><a href="#cta" className="nav-cta">Let&apos;s climb →</a></li>
      </ul>
      <div className="nav-hamburger" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </div>
    </nav>
  )
}

