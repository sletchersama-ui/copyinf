'use client'

import { useRef, useEffect, useState } from 'react'
import useParallax from '../hooks/useParallax'
import '../styles/hero.css'

const HERO_VIDEO = 'https://static.shopmy.us/Home/Home_Shop2026_No_Audio.mp4'
const HERO_POSTER = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1000&fit=crop'

export default function Hero() {
  const videoRef = useRef(null)
  const parallaxRef = useParallax(0.25)
  const [videoLoaded, setVideoLoaded] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleCanPlay = () => setVideoLoaded(true)
    video.addEventListener('canplay', handleCanPlay)

    // Lazy load video - only start loading when page is ready
    video.src = HERO_VIDEO
    video.load()

    return () => video.removeEventListener('canplay', handleCanPlay)
  }, [])

  const scrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="hero__media" ref={parallaxRef}>
        <video
          ref={videoRef}
          className="hero__video"
          data-loaded={videoLoaded}
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_POSTER}
        />
        {!videoLoaded && (
          <img
            className="hero__fallback-img"
            src={HERO_POSTER}
            alt=""
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
      </div>

      <div className="hero__overlay">
        <div className="hero__content">
          <h1 className="hero__title">
            Curated by the <em>obsessed</em>,<br />
            not the algorithm.
          </h1>
          <p className="hero__subtitle">
            Shop the recommendations of the world&apos;s<br />
            most trusted curators.
          </p>
          <button className="hero__scroll-btn" onClick={scrollDown} aria-label="Scroll down">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <polyline points="19 12 12 19 5 12" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
