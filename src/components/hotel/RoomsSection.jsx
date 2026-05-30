import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

// TODO: Cseréld le a picsum képeket valódi szállodai fényképekre
const ROOMS = [
  {
    id: 'classic',
    name: 'Klasszikus szoba',
    desc: 'Gondosan megtervezett tér meleg természetes fénnyel, minőségi ágyneművel és mindennel, ami egy kényelmes, letisztult tartózkodáshoz szükséges.',
    specs: ['2 fő részére', 'Queen ágy', '22 m²-től'],
    img: 'https://picsum.photos/seed/hotel-room-1/900/700',
    featured: true,
  },
  {
    id: 'courtyard',
    name: 'Udvari szoba',
    desc: 'A csendes belső udvarra néz, lágyabb fénnyel és nyugodtabb légkörrel.',
    specs: ['2 fő részére', 'King ágy', '26 m²-től'],
    img: 'https://picsum.photos/seed/hotel-courtyard-2/700/500',
  },
  {
    id: 'suite',
    name: 'Signature Lakosztály',
    desc: 'Nagyobb alapterület különálló ülőrésszel, átgondolt részletekkel és kivételes kényelemmel.',
    specs: ['2 fő részére', 'King ágy', '44 m²-től'],
    img: 'https://picsum.photos/seed/hotel-suite-luxury/700/500',
  },
]

const cardVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function RoomsSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="rooms" className="hotel-section hotel-rooms" aria-label="Szobák és lakosztályok">
      <div className="hotel-rooms__inner">
        <motion.div
          className="hotel-rooms__header"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hotel-rooms__tag">Szobák és Lakosztályok</span>
          <h2 className="hotel-rooms__title">Szoba, amely az<br />igényeidhez igazodik.</h2>
        </motion.div>

        <motion.div
          className="hotel-rooms__grid"
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.12 }}
        >
          {ROOMS.map(room => (
            <motion.div
              key={room.id}
              className={`hotel-room-card${room.featured ? ' hotel-room-card--featured' : ''}`}
              variants={cardVariants}
            >
              <img
                src={room.img}
                alt={room.name}
                className="hotel-room-card__img"
                loading="lazy"
                width={room.featured ? 900 : 700}
                height={room.featured ? 700 : 500}
              />
              <div className="hotel-room-card__overlay" aria-hidden="true" />
              <div className="hotel-room-card__body">
                <h3 className="hotel-room-card__name">{room.name}</h3>
                <p className="hotel-room-card__desc">{room.desc}</p>
                <div className="hotel-room-card__meta" aria-label={`Szoba adatai: ${room.specs.join(', ')}`}>
                  {room.specs.map((s, i) => (
                    <span key={i} className="hotel-room-card__spec">{s}</span>
                  ))}
                </div>
                <a href="#booking" className="hotel-room-card__link">Szoba megtekintése</a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
