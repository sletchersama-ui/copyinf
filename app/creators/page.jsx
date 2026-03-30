'use client'

import CreatorsHero from '../../src/features/creators/components/CreatorsHero'
import CreatorsStats from '../../src/features/creators/components/CreatorsStats'
import HowItWorks from '../../src/features/creators/components/HowItWorks'
import Navbar from '../../src/components/Navbar'
import Footer from '../../src/components/Footer'

export default function CreatorsPage() {
  return (
    <div className="creators-page">
      <Navbar />
      <main>
        <CreatorsHero />
        <CreatorsStats />
        <HowItWorks />
        {/* Further sections will be added here */}
      </main>
      <Footer />
    </div>
  )
}
