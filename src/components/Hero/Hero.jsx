import React from 'react'
import { TypeAnimation } from 'react-type-animation'
import logoImg from '../../assets/logo-transparent.webp'
import clientLogo1 from '../../assets/client-logo/1.webp'
import clientLogo4 from '../../assets/client-logo/4.webp'
import clientLogo5 from '../../assets/client-logo/5.webp'
import clientLogo6 from '../../assets/client-logo/6.webp'
import './Hero.css'

const trustLogos = [
  { id: 5, src: clientLogo5, alt: 'Client 5' },
  { id: 1, src: clientLogo1, alt: 'Client 1' },
  { id: 6, src: clientLogo6, alt: 'Client 6' },
  { id: 4, src: clientLogo4, alt: 'Client 4' },
]

const whatsappUrl = `https://wa.me/919082574300?text=${encodeURIComponent('Hi, I want to book your consultation ')}`

const Hero = () => {
  return (
    <section className="hero" id="hero">
      {/* Glow orbs */}
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      {/* Grid overlay */}
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero__container">
        {/* Left Content */}
        <div className="hero__content">
          <div className="hero__badge">
            <div className="hero__badge-icon-box">
              <svg
                className="hero__badge-calendar-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="3" ry="3" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" strokeWidth="2.5" />
              </svg>
            </div>
            <span className="hero__badge-text">
              <span className="hero__badge-accent">5+ Years</span> of Excellence
            </span>
            <span className="hero__badge-divider">•</span>
            <span className="hero__badge-sub">Business Growth Agency</span>
          </div>

          <h1 className="hero__heading">
            <span className="hero__heading-line hero__heading-line--1">
              We Don't Just
            </span>
            <span className="hero__heading-line hero__heading-line--2">
              Create{' '}
              <TypeAnimation
                sequence={[
                  'Videos',
                  2000,
                  'Content',
                  2000,
                  'Ads',
                  2000,
                  'Graphics',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="hero__heading-typed"
              />
            </span>
            <span className="hero__heading-line hero__heading-line--accent hero__heading-line--3">
              We{' '}
              <span className="gradient-text">Grow Your Revenue</span>
            </span>
          </h1>

          <p className="hero__desc">
            We turn your business potential into powerful brands, loyal customers, and measurable growth.
          </p>

          <div className="hero__actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hero__btn-main"
              id="hero-cta-primary"
            >
              <span>Book a Free Strategy Call</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#portfolio" className="btn-outline hero__btn-secondary" id="hero-cta-secondary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              <span>See Our Work</span>
            </a>
          </div>

          {/* Trust badges */}
          <div className="hero__trust">
            <div className="hero__trust-avatars">
              {trustLogos.map((logo, index) => (
                <div
                  key={logo.id}
                  className="hero__trust-avatar"
                  style={{ zIndex: trustLogos.length - index }}
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    width="68"
                    height="68"
                    className="hero__trust-avatar-img"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
            <div className="hero__trust-text">
              <div className="hero__trust-stars">★★★★★</div>
              <span>Trusted by 40+ brands worldwide</span>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="hero__visual">
          {/* 3D Video mockup */}
          <div className="hero__video-card">
            <div className="hero__video-card-inner">
              <div className="hero__video-screen">
                <div className="hero__video-play">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <div className="hero__video-bar">
                  <div className="hero__video-bar-fill" />
                </div>
                <div className="hero__video-overlay-text">
                  <img src={logoImg} alt="ReelX Media Logo" className="hero__video-logo-img" decoding="async" />
                </div>
              </div>

              {/* Stat cards (floating animation turned off) */}
              <div className="hero__float-card hero__float-card--1">
                <div className="hero__float-icon">📈</div>
                <div>
                  <div className="hero__float-num">+340%</div>
                  <div className="hero__float-label">Quarterly
                    Revenue Growth</div>
                </div>
              </div>

              <div className="hero__float-card hero__float-card--2">
                <div className="hero__float-icon">🎯</div>
                <div>
                  <div className="hero__float-num">40+</div>
                  <div className="hero__float-label">Brands Served</div>
                </div>
              </div>

              <div className="hero__float-card hero__float-card--3">
                <div className="hero__float-icon">📸</div>
                <div>
                  <div className="hero__float-num">4000+</div>
                  <div className="hero__float-label">Reels Delivered</div>
                </div>
              </div>
            </div>

            {/* Card glow */}
            <div className="hero__video-glow" />
          </div>

          {/* Decorative rings */}
          <div className="hero__ring hero__ring--1" />
          <div className="hero__ring hero__ring--2" />
        </div>
      </div>


    </section>
  )
}

export default Hero
