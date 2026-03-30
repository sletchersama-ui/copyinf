import '../styles/app-banner.css'

export default function AppBanner() {
  return (
    <section className="app-banner">
      <div className="app-banner__bg-blur" />
      <div className="app-banner__inner">
        <div className="app-banner__text">
          <h2>It&apos;s better on mobile.</h2>
          <p>Discover, save, and shop from your favorite curators – all in one place.</p>
        </div>
        <a href="#" className="app-banner__store-btn" aria-label="Download on the App Store">
          <svg viewBox="0 0 24 24" fill="white">
            <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 21.99 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 21.99C7.79 22.03 6.8 20.68 5.96 19.47C4.25 16.56 2.93 11.3 4.7 7.72C5.57 5.94 7.36 4.86 9.28 4.84C10.56 4.82 11.78 5.71 12.56 5.71C13.34 5.71 14.85 4.63 16.39 4.8C17.03 4.83 18.83 5.06 19.97 6.73C19.88 6.79 17.43 8.19 17.46 11.12C17.5 14.57 20.46 15.69 20.5 15.7C20.47 15.79 20.01 17.36 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.97 6.61C11.82 5.46 12.37 4.26 13 3.5Z" />
          </svg>
          <div className="app-banner__store-label">
            <small>Download on the</small>
            <span>App Store</span>
          </div>
        </a>
      </div>
    </section>
  )
}
