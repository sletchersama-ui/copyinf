'use client'

import { memo, useRef, useCallback } from 'react'
import useScrollAnimation from '../hooks/useScrollAnimation'
import ShopTile from './ShopTile'
import '../styles/features.css'

const FeaturesSection = memo(function FeaturesSection({
  shopBy,
  title,
  subtitle,
  actions = [],
  items = [],
  variant = 'curator',
  gridType = 'uniform',
  animateHeader = 'left',
  animateGrid = 'right',
  priority = false,
}) {
  const headerRef = useScrollAnimation({ threshold: 0.05 })
  const gridRef = useScrollAnimation({ threshold: 0.05 })
  const scrollContainerRef = useRef(null)

  const scroll = useCallback((direction) => {
    const container = scrollContainerRef.current
    if (!container) return
    const scrollAmount = container.clientWidth * 0.6
    container.scrollBy({ left: direction === 'next' ? scrollAmount : -scrollAmount, behavior: 'smooth' })
  }, [])

  const renderGrid = () => {
    if (gridType === 'editorial') {
      return (
        <div className="features__grid-scroll-wrap">
          <div className="features__grid features__grid--editorial" ref={scrollContainerRef}>
            {items.map((item, i) => (
              <ShopTile key={i} item={item} variant="editorial" index={i} priority={priority} />
            ))}
          </div>
          <div className="features__scroll-track" />
        </div>
      )
    }

    if (gridType === 'curator') {
      const large = items[0]
      const topRight = items.slice(1, 5)
      const bottomRow = items.slice(5, 9)

      return (
        <>
          <div className="features__grid features__grid--curator">
            {large && (
              <ShopTile item={large} variant={variant} className="tile--tall" index={0} priority={priority} />
            )}
            {topRight.map((item, i) => (
              <ShopTile key={i} item={item} variant={variant} index={i + 1} priority={priority} />
            ))}
          </div>
          {bottomRow.length > 0 && (
            <div className="features__grid features__grid--curator-extra">
              {bottomRow.map((item, i) => (
                <ShopTile key={i} item={item} variant={variant} index={i + 5} priority={priority} />
              ))}
            </div>
          )}
        </>
      )
    }

    return (
      <div className="features__grid features__grid--uniform">
        {items.map((item, i) => (
          <ShopTile key={i} item={item} variant={variant} index={i} priority={priority} />
        ))}
      </div>
    )
  }

  if (gridType === 'editorial') {
    return (
      <section className="features features--editorial">
        <div className={`features__editorial-header animate-on-scroll--${animateHeader}`} ref={headerRef}>
          <h2 className="features__editorial-title">Shop by Curator</h2>
          <p className="features__editorial-subtitle">{subtitle}</p>
        </div>

        <div className={`features__grid-wrap animate-on-scroll--${animateGrid}`} ref={gridRef}>
          {renderGrid()}
          <div className="features__nav-arrows">
            <button className="features__arrow" onClick={() => scroll('prev')} aria-label="Previous">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 12H5M5 12L11 6M5 12L11 18" />
              </svg>
            </button>
            <button className="features__arrow" onClick={() => scroll('next')} aria-label="Next">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12H19M19 12L13 6M19 12L13 18" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="features">
      <div className={`features__header animate-on-scroll--${animateHeader}`} ref={headerRef}>
        <div className="features__header-main">
          <div className="features__shop-by">{shopBy}</div>
          <h2 className="features__title">{title}</h2>
        </div>
        <div className="features__header-secondary">
          <p className="features__subtitle">{subtitle}</p>
          <div className="features__actions">
            {actions.map((action, i) => (
              <a
                key={i}
                href={action.href || '#'}
                className={`features__action ${
                  action.primary ? 'features__action--primary' : 'features__action--secondary'
                }`}
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className={`features__grid-wrap animate-on-scroll--${animateGrid}`} ref={gridRef}>
        {renderGrid()}
      </div>
    </section>
  )
})

export default FeaturesSection
