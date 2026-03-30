'use client'

import '../styles/how-it-works.css'

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Apply to join.',
      description: 'Our community is built on quality, not quantity. Apply to join our network of 50,000+ elite creators.'
    },
    {
      number: '02',
      title: 'Build your shop.',
      description: 'Create a digital storefront that feels uniquely yours. Share shoppable posts, gift guides, and curated collections.'
    },
    {
      number: '03',
      title: 'Monetize recommendations.',
      description: 'Choose from 50,000+ brand partners and earn industry-leading commissions on every sale.'
    }
  ]

  return (
    <section className="how-it-works">
      <div className="how-it-works__container">
        <div className="how-it-works__image-side">
          <div className="how-it-works__placeholder-image">
            {/* Sticky image placeholder */}
          </div>
        </div>
        <div className="how-it-works__content-side">
          {steps.map((step, index) => (
            <div key={index} className="how-it-works__step">
              <span className="how-it-works__number">{step.number}</span>
              <h3 className="how-it-works__step-title">{step.title}</h3>
              <p className="how-it-works__step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
