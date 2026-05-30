import './components/hotel/sections.css'
import Header          from './components/hotel/Header'
import HotelHero       from './HotelHero'
import HotelNameBlank  from './HotelNameBlank'
import BookingBar      from './components/hotel/BookingBar'
import IntroSection    from './components/hotel/IntroSection'
import RoomsSection    from './components/hotel/RoomsSection'
import ExperiencesSection from './components/hotel/ExperiencesSection'
import DiningSection   from './components/hotel/DiningSection'
import WellnessSection from './components/hotel/WellnessSection'
import GallerySection  from './components/hotel/GallerySection'
import LocationSection from './components/hotel/LocationSection'
import OffersSection   from './components/hotel/OffersSection'
import TrustSection    from './components/hotel/TrustSection'
import FinalCTA        from './components/hotel/FinalCTA'
import Footer          from './components/hotel/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <HotelHero />
        {/* Sentinel: header turns solid only after this element enters the viewport,
            meaning the hero expansion is fully complete and content has begun. */}
        {/* Sentinel: 1px height prevents zero-height IntersectionObserver edge cases */}
        <div id="after-hero-sentinel" aria-hidden="true" style={{ position: 'relative', height: '1px', pointerEvents: 'none', overflow: 'hidden' }} />
        <HotelNameBlank />
        <BookingBar />
        <IntroSection />
        <RoomsSection />
        <ExperiencesSection />
        <DiningSection />
        <WellnessSection />
        <GallerySection />
        <LocationSection />
        <OffersSection />
        <TrustSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
