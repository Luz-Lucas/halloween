import Header from './components/Header'
import HeroShowcase from './components/HeroShowcase'
import HalloweenSpotlight from './components/HalloweenSpotlight'
import CollectionsSection from './components/CollectionsSection'
import SecondaryHero from './components/SecondaryHero'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-void overflow-hidden">
      {/* Fixed header */}
      <Header />

      {/* Main content */}
      <main className="relative">
        {/* Hero Showcase */}
        <HeroShowcase />

        {/* Halloween Spotlight */}
        <HalloweenSpotlight />

        {/* Curated Collections */}
        <CollectionsSection />

        {/* Secondary Hero */}
        <SecondaryHero />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  )
}
