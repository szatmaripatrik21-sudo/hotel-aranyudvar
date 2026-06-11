import PageHero        from '../components/hotel/PageHero'
import WellnessSection from '../components/hotel/WellnessSection'
import FinalCTA        from '../components/hotel/FinalCTA'

export default function WellnessPage() {
  return (
    <>
      <PageHero
        eyebrow="Wellness"
        title="Tér a megújuláshoz."
        subtitle="Szauna, pihenőtér és masszázs — 16:00–21:00."
      />
      <WellnessSection />
      <FinalCTA />
    </>
  )
}
