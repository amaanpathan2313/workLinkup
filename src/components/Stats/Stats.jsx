import React, { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import './Stats.css'

const stats = [
  { id: 'brands', number: 40, suffix: '+', label: 'Brands Served', icon: '🏆', desc: 'Successful campaigns' },
  { id: 'videos', number: 4000, suffix: '+', label: 'Videos Delivered', icon: '📸', desc: 'Across all platforms' },
  { id: 'revenue', number: 340, suffix: '%', label: 'Avg Revenue Growth', icon: '📈', desc: 'For our clients' },
  {
    id: 'experience',
    number: 5,
    suffix: '+',
    label: (
      <span className="stats__label-experience">
        <span className="stats__label-line">Years</span>{' '}
        <span className="stats__label-line">Experience</span>
      </span>
    ),
    icon: '⚡',
    desc: 'In social media marketing',
  },
]

const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

const AnimatedStatNumber = ({ target, suffix, active }) => {
  const [value, setValue] = useState(isMobile ? target : 0)

  useEffect(() => {
    if (isMobile) {
      setValue(target)
      return
    }
    if (!active) return

    let frameId
    const duration = 900
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [active, target])

  return (
    <span>
      {value.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

const Stats = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const isReady = isMobile || inView

  return (
    <section className="stats section" id="stats">
      <div className="stats__orb" />
      <div className="container">
        <div
          ref={ref}
          className={`stats__grid ${isReady ? 'stats__grid--visible' : ''}`}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.id}
              className="stats__card glass-card"
              style={!isMobile ? { transitionDelay: `${i * 70}ms` } : undefined}
            >
              <div className="stats__icon">{stat.icon}</div>
              <div className="stats__number">
                <AnimatedStatNumber target={stat.number} suffix={stat.suffix} active={isReady} />
              </div>
              <div className="stats__label">{stat.label}</div>
              <div className="stats__desc">{stat.desc}</div>
              <div className="stats__bar">
                <div
                  className="stats__bar-fill"
                  style={{ width: isReady ? '100%' : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Marquee band */}
        <div className="stats__marquee">
          <div className="stats__marquee-track">
            {['Social Media Management', 'Instagram Reels', 'Facebook Ads', 'Content Strategy', 'Reel Production', 'Lead Generation', 'UGC Content'].map((item, i) => (
              <React.Fragment key={i}>
                <span className="stats__marquee-item">{item}</span>
                <span className="stats__marquee-dot">✦</span>
              </React.Fragment>
            ))}
            {/* Duplicate for infinite loop */}
            {['Social Media Management', 'Instagram Reels', 'Facebook Ads', 'Content Strategy', 'Reel Production', 'Lead Generation', 'UGC Content'].map((item, i) => (
              <React.Fragment key={`dup-${i}`}>
                <span className="stats__marquee-item">{item}</span>
                <span className="stats__marquee-dot">✦</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats
