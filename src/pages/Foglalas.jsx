import PageHero   from '../components/hotel/PageHero'
import BookingBar from '../components/hotel/BookingBar'
import TrustStrip from '../components/hotel/TrustStrip'
import FinalCTA   from '../components/hotel/FinalCTA'

export default function Foglalas() {
  return (
    <>
      <PageHero
        eyebrow="Foglalás"
        title="Nézd meg a szabad szobákat."
        subtitle="Közvetlen foglalás — jutalék nélkül, a legjobb áron."
      />
      <BookingBar />
      <TrustStrip />
      <FinalCTA />
    </>
  )
}
