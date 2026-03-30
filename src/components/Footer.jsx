import { memo } from 'react'
import { footerColumns } from '../data/footerLinks'
import '../styles/footer.css'

const Footer = memo(function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__columns">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <div className="footer__column-title">{col.title}</div>
              <div className="footer__column-links">
                {col.links.map((link) => (
                  <a key={link.label} href={link.href} className="footer__link">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          <a href="/" className="footer__logo">shop my</a>
          <div className="footer__copyright">
            &copy; Copyright 2026 Shop My Shelf, Inc. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  )
})

export default Footer
