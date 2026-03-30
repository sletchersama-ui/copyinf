import { memo } from 'react'
import LazyImage from './LazyImage'

const ShopTile = memo(function ShopTile({ item, variant, className = '', index = 0, priority = false }) {
  const delay = variant === 'editorial' ? index * 0.12 : index * 0.08
  const staggerStyle = { transitionDelay: `${delay}s` }

  if (variant === 'category') {
    return (
      <div className={`tile tile--category tile--square tile--stagger ${className}`} style={staggerStyle}>
        <a href="#" className="tile__link">
          <div className="tile__image-wrap">
            <LazyImage src={item.image} alt={item.name} className="tile__image" priority={priority} />
          </div>
          <div className="tile__cat-label">
            <div className="tile__cat-label-prefix">Shop</div>
            <div className="tile__cat-label-name">{item.name}</div>
          </div>
        </a>
      </div>
    )
  }

  if (variant === 'brand') {
    return (
      <div className={`tile tile--overlay tile--brand tile--portrait tile--stagger ${className}`} style={staggerStyle}>
        <a href="#" className="tile__link">
          <div className="tile__image-wrap">
            <LazyImage src={item.image} alt={item.name} className="tile__image" priority={priority} />
          </div>
          <div className="tile__label">
            <div className="tile__label-name">{item.name}</div>
          </div>
        </a>
      </div>
    )
  }

  if (variant === 'circle') {
    return (
      <div className={`tile tile--overlay tile--circle tile--portrait tile--stagger ${className}`} style={staggerStyle}>
        <a href="#" className="tile__link">
          <div className="tile__image-wrap">
            <LazyImage src={item.image} alt={item.name} className="tile__image" priority={priority} />
          </div>
          <div className="tile__circle-border" />
          <div className="tile__label">
            <div className="tile__label-name">{item.name}</div>
            {item.tag && <div className="tile__tag">{item.tag}</div>}
          </div>
        </a>
      </div>
    )
  }

  if (variant === 'editorial') {
    return (
      <div className={`tile tile--editorial tile--stagger ${className}`} style={staggerStyle}>
        <a href="#" className="tile__link">
          <div className="tile__image-wrap">
            <LazyImage src={item.image} alt={item.name} className="tile__image" priority={priority} />
            <div className="tile__label">
              <div className="tile__label-name" dangerouslySetInnerHTML={{ __html: item.name.replace(' ', '<br/>') }} />
            </div>
          </div>
          <div className="tile__cta">Explore Edit</div>
        </a>
      </div>
    )
  }

  // Default: curator
  return (
    <div className={`tile tile--overlay tile--portrait tile--stagger ${className}`} style={staggerStyle}>
      <a href="#" className="tile__link">
        <div className="tile__image-wrap">
          <LazyImage src={item.image} alt={item.name} className="tile__image" priority={priority} />
        </div>
        <div className="tile__label">
          <div className="tile__label-prefix">Curated by</div>
          <div className="tile__label-name">{item.name}</div>
        </div>
      </a>
    </div>
  )
})

export default ShopTile
