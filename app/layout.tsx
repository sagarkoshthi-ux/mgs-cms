import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Mountain Goat Studios — Built to Climb',
  description: 'Full-Stack Brand & Marketing Studio — India',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,200;0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,200;1,9..144,300;1,9..144,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=DM+Mono:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div id="grain"></div>
        <div id="cursor"></div>
        <div id="cursor-ring"></div>
        <div id="loader">
          <div className="loader-logo">
            <svg className="loader-mark" width="64" height="64" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="29" stroke="#C8D9D3" strokeWidth="1.2" fill="none"/>
              <path d="M13 48 L32 16 L51 48" stroke="#C8D9D3" strokeWidth="2" fill="none" strokeLinejoin="round"/>
              <path d="M32 16 L44 27" stroke="#C8D9D3" strokeWidth="1.5" fill="none"/>
              <line x1="13" y1="48" x2="51" y2="48" stroke="#C8D9D3" strokeWidth="1.5"/>
              <circle cx="32" cy="16" r="3" fill="#C05A38"/>
            </svg>
            <div className="loader-wordmark">Mountain Goat Studios</div>
            <div className="loader-bar-wrap">
              <div className="loader-bar"></div>
            </div>
            <div className="loader-num" id="loader-num" suppressHydrationWarning>0%</div>
          </div>
        </div>
        {children}
        <script dangerouslySetInnerHTML={{ __html: `
/* ── LOADER ── */
(function(){
  var loader = document.getElementById('loader');
  var loaderNum = document.getElementById('loader-num');
  var count = 0;
  document.body.style.overflow = 'hidden';
  var countInterval = setInterval(function() {
    count = Math.min(count + Math.random() * 8 + 2, 100);
    if (loaderNum) loaderNum.textContent = Math.floor(count) + '%';
    if (count >= 100) {
      clearInterval(countInterval);
      if (loaderNum) loaderNum.textContent = '100%';
      setTimeout(function() {
        if (loader) loader.classList.add('hide');
        document.body.style.overflow = '';
        animateCounters();
      }, 400);
    }
  }, 60);

  /* ── CURSOR ── */
  var cursor = document.getElementById('cursor');
  var ring = document.getElementById('cursor-ring');
  var cx = 0, cy = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', function(e) {
    cx = e.clientX; cy = e.clientY;
    if (cursor) { cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px'; }
  });
  function lerpRing() {
    rx += (cx - rx) * 0.12;
    ry += (cy - ry) * 0.12;
    if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; }
    requestAnimationFrame(lerpRing);
  }
  lerpRing();
  document.querySelectorAll('a, button, .service-card, .work-card, .btn-primary, .btn-large, .btn-ghost').forEach(function(el) {
    el.addEventListener('mouseenter', function() { document.body.classList.add('cursor-hover'); });
    el.addEventListener('mouseleave', function() { document.body.classList.remove('cursor-hover'); });
  });
  var darkSections = document.querySelectorAll('#hero, #services, #testimonial, footer');
  var observer_cursor = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) document.body.classList.add('cursor-dark');
      else {
        var anyDark = false;
        darkSections.forEach(function(s) {
          var r = s.getBoundingClientRect();
          if (r.top < window.innerHeight / 2 && r.bottom > window.innerHeight / 2) anyDark = true;
        });
        if (!anyDark) document.body.classList.remove('cursor-dark');
      }
    });
  }, { threshold: 0.5 });
  darkSections.forEach(function(s) { observer_cursor.observe(s); });

  /* ── SCROLL ANIMATIONS ── */
  var revealObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal, .about-block, .process-step').forEach(function(el) { revealObs.observe(el); });

  /* ── COUNTER ANIMATION ── */
  function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(function(el) {
      var target = parseInt(el.dataset.count);
      var current = 0;
      var step = target / 50;
      var t = setInterval(function() {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current) + (el.dataset.count == '8' ? '' : '+');
        if (current >= target) clearInterval(t);
      }, 30);
    });
  }

  /* ── SVG PATH DRAWING ── */
  var geoDrawObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.geo-draw').forEach(function(path) {
          path.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(0.16,1,0.3,1)';
          path.style.strokeDashoffset = '0';
        });
        e.target.querySelectorAll('.geo-draw-2').forEach(function(path) {
          path.style.transition = 'stroke-dashoffset 0.8s 1.4s cubic-bezier(0.16,1,0.3,1)';
          path.style.strokeDashoffset = '0';
        });
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.about-geo').forEach(function(el) { geoDrawObs.observe(el); });

  /* ── MAGNETIC BUTTONS ── */
  document.querySelectorAll('.btn-primary, .btn-large, .btn-ghost').forEach(function(btn) {
    btn.addEventListener('mousemove', function(e) {
      var rect = btn.getBoundingClientRect();
      var bx = rect.left + rect.width / 2;
      var by = rect.top + rect.height / 2;
      var dx = (e.clientX - bx) * 0.2;
      var dy = (e.clientY - by) * 0.2;
      btn.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
    });
    btn.addEventListener('mouseleave', function() { btn.style.transform = ''; });
  });

  /* ── WORK CARD TILT ── */
  document.querySelectorAll('.work-card').forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = 'perspective(800px) rotateY(' + (x * 5) + 'deg) rotateX(' + (-y * 5) + 'deg)';
    });
    card.addEventListener('mouseleave', function() {
      card.style.transform = '';
      card.style.transition = 'transform 0.6s var(--ease-out)';
      setTimeout(function() { card.style.transition = ''; }, 600);
    });
  });

  /* ── CURSOR TEXT on work cards ── */
  document.querySelectorAll('.work-card').forEach(function(card) {
    card.addEventListener('mouseenter', function() {
      if (!cursor) return;
      cursor.innerHTML = '<span style="font-family:\\'DM Mono\\',monospace;font-size:9px;letter-spacing:0.1em;color:white;white-space:nowrap;text-align:center;display:block;line-height:1;padding-top:2px;">VIEW</span>';
      cursor.style.display = 'flex';
      cursor.style.alignItems = 'center';
      cursor.style.justifyContent = 'center';
    });
    card.addEventListener('mouseleave', function() { if (cursor) cursor.innerHTML = ''; });
  });

  /* ── PARALLAX HERO ── */
  window.addEventListener('scroll', function() {
    var s = window.scrollY;
    var heroMtn = document.querySelector('.hero-mountain');
    if (heroMtn && s < window.innerHeight) {
      heroMtn.style.transform = 'translateY(' + (s * 0.25) + 'px)';
    }
  }, { passive: true });

  /* ── SMOOTH NAV SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      var id = a.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
        `}} />
      </body>
    </html>
  )
}
