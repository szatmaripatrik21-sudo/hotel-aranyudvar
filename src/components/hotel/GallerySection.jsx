import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const GALLERY_ITEMS = [
  { id: 'arrival',   label: 'Érkezés',    img: '/images/hotel-frame-arrival.jpg',   w: 800, h: 900, feature: true },
  { id: 'lobby',     label: 'Előcsarnok', img: '/images/hotel-frame-lobby.jpg',     w: 600, h: 400 },
  { id: 'rooms',     label: 'Szobák',     img: '/images/hotel-frame-room.jpg',      w: 600, h: 400 },
  { id: 'details',   label: 'Részletek',  img: '/images/hotel-frame-detail.jpg',    w: 600, h: 350 },
  { id: 'bathroom',  label: 'Fürdő',      img: '/images/hotel-frame-bathroom.jpg',  w: 600, h: 350 },
  { id: 'corridor',  label: 'Folyosó',    img: '/images/hotel-frame-corridor.jpg',  w: 600, h: 350 },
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
          {GALLERY_ITEMS.map(item => (
            <motion.div
              key={item.id}
              className={`hotel-gallery__item${item.feature ? ' hotel-gallery__item--feature' : ''}`}
              variants={itemVariants}
            >
              <img
                src={item.img}
                alt={item.label}
                className="hotel-gallery__img"
                loading="lazy"
                width={item.w}
                height={item.h}
              />
              <span className="hotel-gallery__label">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
