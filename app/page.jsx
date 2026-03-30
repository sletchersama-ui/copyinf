import Navbar from '../src/components/Navbar'
import Hero from '../src/components/Hero'
import AppBanner from '../src/components/AppBanner'
import Marquee from '../src/components/Marquee'
import FeaturesSection from '../src/components/FeaturesSection'
import InterruptCTA from '../src/components/InterruptCTA'
import Footer from '../src/components/Footer'
import ScrollProgress from '../src/components/ScrollProgress'

import { curators } from '../src/data/curators'
import { circles } from '../src/data/circles'
import { categories } from '../src/data/categories'
import { brands } from '../src/data/brands'

export default function Home() {
  return (
    <div className="app">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <AppBanner />
      <Marquee />

      <FeaturesSection
        shopBy="Shop by"
        title="Curator"
        subtitle="Discover exclusive edits curated by global style icons."
        actions={[{ label: 'Shop All Curators', primary: true, href: '/shop/discover/curators' }]}
        items={curators}
        variant="editorial"
        gridType="editorial"
        animateHeader="left"
        animateGrid="right"
        priority
      />

      <FeaturesSection
        shopBy="Shop by"
        title="Circle"
        subtitle="Create groups of curators who share your style and shop their top recommendations."
        actions={[
          { label: 'Create Circle', primary: false },
          { label: 'Shop All Circles', primary: true, href: '/shop/discover/circles' },
        ]}
        items={circles}
        variant="circle"
        gridType="uniform"
        animateHeader="right"
        animateGrid="left"
        priority
      />

      <InterruptCTA />

      <FeaturesSection
        shopBy="Shop by"
        title="Category"
        subtitle="Confidently shop the best of every category."
        actions={[{ label: 'Shop All Categories', primary: true, href: '/shop/discover/categories' }]}
        items={categories}
        variant="category"
        gridType="uniform"
        animateHeader="left"
        animateGrid="scale"
      />

      <FeaturesSection
        shopBy="Shop by"
        title="Brand"
        subtitle="Explore top-tier products from brands you know and discover new brands you'll love."
        actions={[{ label: 'Shop All Brands', primary: true, href: '/shop/discover/brands' }]}
        items={brands}
        variant="brand"
        gridType="uniform"
        animateHeader="right"
        animateGrid="left"
      />

      <Footer />
    </div>
  )
}
