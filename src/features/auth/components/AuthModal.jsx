'use client'

import { useEffect } from 'react'
import '../styles/auth-modal.css'

export default function AuthModal({ isOpen, onClose }) {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('auth-modal-overlay')) {
      onClose()
    }
  }

  return (
    <div className="auth-modal-overlay" onClick={handleOverlayClick}>
      <div className="auth-modal">
        <button className="auth-modal__close" onClick={onClose} aria-label="Close modal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="auth-modal__columns">
          {/* Shopper Column */}
          <div className="auth-column shopper">
            <div className="auth-column__bg" style={{ backgroundImage: 'url(/assets/auth/shopper.png)' }}></div>
            <div className="auth-column__content">
              <h2 className="auth-column__title">Shopper</h2>
              <p className="auth-column__description">
                A destination for shopping, not scrolling.
              </p>
              <button className="auth-column__btn">CREATE AN ACCOUNT</button>
            </div>
          </div>

          {/* Creator Column */}
          <div className="auth-column creator">
            <div className="auth-column__bg" style={{ backgroundImage: 'url(/assets/auth/creator.png)' }}></div>
            <div className="auth-column__content">
              <h2 className="auth-column__title">Creator</h2>
              <p className="auth-column__description">
                Where great taste leads to great opportunities.
              </p>
              <button className="auth-column__btn">APPLY</button>
            </div>
          </div>

          {/* Brand Column */}
          <div className="auth-column brand">
            <div className="auth-column__bg" style={{ backgroundImage: 'url(/assets/auth/brand.png)' }}></div>
            <div className="auth-column__content">
              <h2 className="auth-column__title">Brand</h2>
              <p className="auth-column__description">
                No one pushes your product like the people who love them.
              </p>
              <button className="auth-column__btn">APPLY</button>
            </div>
          </div>
        </div>

        <div className="auth-modal__footer">
          <p>
            Already have an account? <span className="auth-footer__link">Log in</span>
          </p>
          <p>
            Have an invitation code? <span className="auth-footer__link">Create Account</span>
          </p>
        </div>
      </div>
    </div>
  )
}
