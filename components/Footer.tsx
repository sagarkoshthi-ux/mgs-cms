import { SiteSettingsData } from '../lib/types'

interface FooterProps {
  data: SiteSettingsData | null
}

export default function Footer({ data }: FooterProps) {
  const email = data?.email ?? 'hello@mountaingoatstudios.in'
  const websiteUrl = data?.website_url ?? 'https://mountaingoatstudios.in'
  const instagramUrl = data?.instagram_url ?? '#'
  const linkedinUrl = data?.linkedin_url ?? '#'
  const behanceUrl = data?.behance_url ?? '#'

  return (
    <footer>
      <div className="footer-top">
        <div>
          <div className="footer-brand-name">Mountain <em>Goat</em><br />Studios.</div>
          <p className="footer-tagline">Full-stack brand &amp; marketing studio for zero-to-one companies. Built to climb.</p>
          <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="29" stroke="rgba(247,243,238,0.2)" strokeWidth="1"/>
            <path d="M13 48 L32 16 L51 48" stroke="rgba(247,243,238,0.4)" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
            <line x1="13" y1="48" x2="51" y2="48" stroke="rgba(247,243,238,0.3)" strokeWidth="1.5"/>
            <circle cx="32" cy="16" r="3" fill="#C05A38"/>
          </svg>
        </div>
        <div>
          <div className="footer-col-title">Services</div>
          <ul className="footer-links">
            <li><a href="#">Brand Identity</a></li>
            <li><a href="#">Brand Direction</a></li>
            <li><a href="#">Business &amp; GTM</a></li>
            <li><a href="#">Web &amp; App Design</a></li>
            <li><a href="#">Content Creation</a></li>
            <li><a href="#">Growth Marketing</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Studio</div>
          <ul className="footer-links">
            <li><a href="#">About</a></li>
            <li><a href="#">Our Process</a></li>
            <li><a href="#">Selected Work</a></li>
            <li><a href="#">Brand Guidelines</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Contact</div>
          <ul className="footer-links">
            <li><a href={`mailto:${email}`}>{email}</a></li>
            <li><a href={websiteUrl}>{websiteUrl.replace('https://', '')}</a></li>
            <li style={{ marginTop: '20px' }}>
              <a href={instagramUrl} style={{ color: 'rgba(247,243,238,0.4)' }}>Instagram</a>
            </li>
            <li><a href={linkedinUrl} style={{ color: 'rgba(247,243,238,0.4)' }}>LinkedIn</a></li>
            <li><a href={behanceUrl} style={{ color: 'rgba(247,243,238,0.4)' }}>Behance</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-copy">© 2025 Mountain Goat Studios. All rights reserved. — Bangalore, India.</div>
        <div className="footer-socials">
          <a href="#" className="footer-social">Privacy</a>
          <a href="#" className="footer-social">Terms</a>
          <a href="#" className="footer-social">Built to climb ↑</a>
        </div>
      </div>
    </footer>
  )
}
