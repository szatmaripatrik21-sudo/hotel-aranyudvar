import PageHero        from '../components/hotel/PageHero'
import LocationSection from '../components/hotel/LocationSection'
import ClosingSection  from '../components/hotel/ClosingSection'

export default function Kapcsolat() {
  return (
    <>
      <PageHero
        eyebrow="Kapcsolat"
        title="Közel a pusztához, csendes, ha visszatérsz."
        subtitle="Hortobágy, Petőfi tér 14. · +36 52 792 186"
      />
      <LocationSection />
      <ClosingSection />
    </>
  )
}
