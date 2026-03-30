'use client'

import '../styles/creators-stats.css'

export default function CreatorsStats() {
  const stats = [
    { label: 'Creator Reach', value: '$1.5B+' },
    { label: 'Monthly Orders', value: '1M+' },
    { label: 'Brand Partners', value: '50,000+' }
  ]

  return (
    <section className="creators-stats">
      <div className="creators-stats__grid">
        {stats.map((stat, index) => (
          <div key={index} className="creators-stats__item">
            <span className="creators-stats__value">{stat.value}</span>
            <span className="creators-stats__label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
