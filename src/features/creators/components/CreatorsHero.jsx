'use client'

import '../styles/creators-hero.css'

export default function CreatorsHero() {
  return (
    <section className="creators-hero">
      <div className="creators-hero__bg-placeholder">
        {/* Placeholder for the luxury lifestyle background image */}
      </div>
      <div className="creators-hero__content">
        <h1 className="creators-hero__title">
          Where great taste leads to great opportunities.
        </h1>
        <p className="creators-hero__subtitle">
          Turn your taste into lasting revenue through the infrastructure that connects you with premium brands—no algorithms, just authentic partnerships.
        </p>
        <button className="creators-hero__cta">APPLY TO BE A CREATOR</button>
      </div>
    </section>
  )
}
