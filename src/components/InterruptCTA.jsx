'use client'

import useScrollAnimation from '../hooks/useScrollAnimation'
import useParallax from '../hooks/useParallax'
import '../styles/interrupt.css'

const BG_IMAGE = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&h=600&fit=crop'

export default function InterruptCTA() {
  const ref = useScrollAnimation({ threshold: 0.2 })
  const parallaxRef = useParallax(0.15)

  return (
    <section
      className="interrupt animate-on-scroll"
      ref={ref}
      style={{ '--interrupt-bg': `url(${BG_IMAGE})` }}
    >
      <div className="interrupt__bg" ref={parallaxRef} />
      <div className="interrupt__overlay" />
      <div className="interrupt__content">
        <h2 className="interrupt__title">
          The <em>best</em> things in life<br />
          are worth sharing.
        </h2>
        <div className="interrupt__actions">
          <button className="interrupt__action">Sign Up</button>
          <button className="interrupt__action">Create a Circle</button>
        </div>
      </div>
    </section>
  )
}
