import PageHero       from '../components/hotel/PageHero'
import GallerySection from '../components/hotel/GallerySection'
import FinalCTA       from '../components/hotel/FinalCTA'

export default function Galeria() {
  return (
    <>
      <PageHero
        eyebrow="Galéria"
        title="A hangulat."
        subtitle="Szobák, terek, reggeli fény — bepillantás az Aranyudvarba."
      />
      <GallerySection />
      <FinalCTA />
    </>
  )
}
