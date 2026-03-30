'use client'

import { useState } from 'react'

export default function LazyImage({ src, alt, className, style, priority = false }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <div className={`lazy-image-skeleton ${loaded ? 'loaded' : ''}`} />
      <img
        src={src}
        alt={alt || ''}
        className={`${className} ${loaded ? 'loaded' : ''}`}
        style={style}
        onLoad={() => setLoaded(true)}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </>
  )
}
