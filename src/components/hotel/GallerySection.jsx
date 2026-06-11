import { motion, useReducedMotion } from 'framer-motion'

/* Valódi fotók a /public/images mappából (hotel-frame-*.jpg).
   A sorrend a vizuális ritmust követi: a nagy „feature” az érkezés. */
const GALLERY_ITEMS = [
  { id: 'arrival',  label: 'Érkezés',    src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=70',  alt: 'A szálloda bejárata és fogadótere meleg esti fényben', feature: true },
  { id: 'lobby',    label: 'Előcsarnok', src: '/images/hotel-frame-lobby.jpg',     alt: 'Nyugodt, fával burkolt előcsarnok puha ülőgarnitúrával' },
  { id: 'room',     label: 'Szobák',     src: '/images/hotel-frame-room.jpg',      alt: 'Világos boutique szoba minőségi ágyneművel' },
  { id: 'detail',   label: 'Részletek',  src: '/images/hotel-frame-detail.jpg',    alt: 'Gondosan megválasztott tárgyak és textúrák a szobában' },
  { id: 'bathroom', label: 'Fürdő',      src: '/images/hotel-frame-bathroom.jpg',  alt: 'Letisztult fürdőszoba prémium burkolattal' },
  { id: 'corridor', label: 'Folyosó',    src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=70',  alt: 'Csendes folyosó lágy, irányított világítással' },
  { id: 'pool',     label: 'Wellness',   src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=70',  alt: 'Hotel wellness és pihenőtér' },
  { id: 'terrace',  label: 'Terasz',     src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=70',  alt: 'Hotel terasz és külső tér' },
]

const itemVariants = {
  hidden:  { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function GallerySection() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="gallery" className="hotel-section hotel-gallery" aria-label="Galéria">
      <div className="hotel-gallery__inner">
        <motion.div
          className="hotel-gallery__header"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="hotel-gallery__title">A hangulat.</h2>
        </motion.div>

        <motion.div
          className="hotel-gallery__grid"
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.08 }}
        >
          {GALLERY_ITEMS.map((item) => (
            <motion.figure
              key={item.id}
              className={`hotel-gallery__item${item.feature ? ' hotel-gallery__item--feature' : ''}`}
              variants={itemVariants}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="hotel-gallery__img"
                loading="lazy"
                decoding="async"
                /* Helyőrző: valódi fotó, de elmosva, hogy ne legyen teljesen tiszta */
                style={{ filter: 'blur(14px)', transform: 'scale(1.08)' }}
              />
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
