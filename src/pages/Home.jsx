import HotelHero       from '../HotelHero'
import BookingBar      from '../components/hotel/BookingBar'
import TrustStrip      from '../components/hotel/TrustStrip'
import RoomsSection    from '../components/hotel/RoomsSection'
import IntroSection    from '../components/hotel/IntroSection'
import DiningSection   from '../components/hotel/DiningSection'
import WellnessSection from '../components/hotel/WellnessSection'
import OffersSection   from '../components/hotel/OffersSection'
import LocationSection from '../components/hotel/LocationSection'
import ClosingSection  from '../components/hotel/ClosingSection'

export default function Home() {
  return (
    <>
      <HotelHero />
      {/* Sentinel: header turns solid + sticky bar appears after this point */}
      <div id="after-hero-sentinel" aria-hidden="true" style={{ height: '1px', pointerEvents: 'none', overflow: 'hidden' }} />

      <BookingBar />
      <TrustStrip />
      <RoomsSection />
      <IntroSection />
      <DiningSection teaser />
      <WellnessSection teaser />
      <OffersSection limit={2} />
      <LocationSection teaser />
      <ClosingSection />
    </>
  )
}
