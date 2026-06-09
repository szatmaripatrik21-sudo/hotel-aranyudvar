import './components/hotel/sections.css'
import Header          from './components/hotel/Header'
import HotelHero       from './HotelHero'
import HotelNameBlank  from './HotelNameBlank'
import BookingBar      from './components/hotel/BookingBar'
import TrustStrip      from './components/hotel/TrustStrip'
import IntroSection    from './components/hotel/IntroSection'
import RoomsSection    from './components/hotel/RoomsSection'
import ExperiencesSection from './components/hotel/ExperiencesSection'
import DiningSection   from './components/hotel/DiningSection'
import WellnessSection from './components/hotel/WellnessSection'
import GallerySection  from './components/hotel/GallerySection'
import LocationSection from './components/hotel/LocationSection'
import OffersSection   from './components/hotel/OffersSection'
import ClosingSection  from './components/hotel/ClosingSection'
import Footer          from './components/hotel/Footer'
import StickyMobileBookingBar from './components/hotel/StickyMobileBookingBar'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <HotelHero />
        {/* Sentinel: header turns solid only after this element enters the viewport,
            meaning the hero expansion is fully complete and content has begun.
            1px height prevents zero-height IntersectionObserver edge cases. */}
        <div id="after-hero-sentinel" aria-hidden="true" style={{ position: 'relative', height: '1px', pointerEvents: 'none', overflow: 'hidden' }} />
        <HotelNameBlank />

        {/* Konverziós mag: foglalás → direkt előnyök → szobák */}
        <BookingBar />
        <TrustStrip />
        <RoomsSection />

        {/* Hangulati szakaszok */}
        <IntroSection />
        <DiningSection />
        <ExperiencesSection />
        <WellnessSection />
        <GallerySection />
        <LocationSection />
        <OffersSection />
        <ClosingSection />
      </main>
      <Footer />
      <StickyMobileBookingBar />
    </>
  )
}
