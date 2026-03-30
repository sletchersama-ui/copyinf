'use client'

import { useState, useEffect, useCallback } from 'react'
import AuthModal from '../features/auth/components/AuthModal'
import '../styles/navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50)
  }, [])

  useEffect(() => {
    setVisible(true)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  return (
    <>
      <header className={`navbar ${scrolled ? 'solid' : 'transparent'} ${visible ? 'visible' : ''}`}>
        <div className="navbar__inner">
          <a href="/" className="navbar__logo">shop my</a>

          <nav className="navbar__nav">
            <span className="navbar__link">
              For Shoppers <span className="navbar__chevron">&#8964;</span>
            </span>
            <a href="/creators" className="navbar__link">
              For Creators <span className="navbar__chevron">&#8964;</span>
            </a>
            <span className="navbar__link">
              For Brands <span className="navbar__chevron">&#8964;</span>
            </span>
          </nav>

          <div className="navbar__actions">
            <span className="navbar__login">Log In</span>
            <button 
              className="navbar__signup" 
              onClick={() => setIsAuthModalOpen(true)}
            >
              Sign Up
            </button>
            <button className="navbar__icon-btn" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <button className="navbar__icon-btn" aria-label="Menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </>
  )
}
