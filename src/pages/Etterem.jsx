import PageHero      from '../components/hotel/PageHero'
import DiningSection from '../components/hotel/DiningSection'
import FinalCTA      from '../components/hotel/FinalCTA'

export default function Etterem() {
  return (
    <>
      <PageHero
        eyebrow="Étterem"
        title="Udvarház Bistro."
        subtitle="Reggeli és vacsora, szezonális alapanyagokkal."
      />
      <DiningSection />
      <FinalCTA />
    </>
  )
}
