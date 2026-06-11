import PageHero      from '../components/hotel/PageHero'
import RoomsSection  from '../components/hotel/RoomsSection'
import BookingBar    from '../components/hotel/BookingBar'
import FinalCTA      from '../components/hotel/FinalCTA'

export default function Szobak() {
  return (
    <>
      <PageHero
        eyebrow="Szobák és Lakosztályok"
        title="Szoba, amely az igényeidhez igazodik."
        subtitle="Három szobatípus — egyszerű kényelemtől a tágasabb élményig."
      />
      <RoomsSection />
      <BookingBar />
      <FinalCTA />
    </>
  )
}
