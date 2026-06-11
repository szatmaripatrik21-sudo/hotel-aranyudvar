import PageHero           from '../components/hotel/PageHero'
import ExperiencesSection from '../components/hotel/ExperiencesSection'
import OffersSection      from '../components/hotel/OffersSection'
import FinalCTA           from '../components/hotel/FinalCTA'

export default function Elmenycsomagok() {
  return (
    <>
      <PageHero
        eyebrow="Élménycsomagok"
        title="Egy nap az Aranyudvarban."
        subtitle="Reggeli a pusztán, séta a hídhoz, este az Udvarháznál."
      />
      <ExperiencesSection />
      <OffersSection />
      <FinalCTA />
    </>
  )
}
