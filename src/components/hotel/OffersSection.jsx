import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const OFFERS = [
  {
    id: 'weekend',
    kicker: 'Rövid pihenő',
    name: 'Hétvégi szállás',
    desc: 'Két éjszaka egy igazi kikapcsolódáshoz. Bőséges reggeli mindkét reggel.',
    featured: false,
  },
  {
    id: 'escape',
    kicker: 'Hosszabb tartózkodás',
    name: 'Hosszabb menedék',
    desc: 'Öt éjszaka vagy több, rugalmas bejelentkezéssel, üdvözlő itallal és szobafejlesztéssel, ha elérhető.',
    featured: true,
  },
  {
    id: 'early',
    kicker: 'Tervezz előre',
    name: 'Korai foglalás',
    desc: 'Foglalj előre kedvezményes áron és garantált szobakiválasztással.',
    featured: false,
  },
]

const cardVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export default function OffersSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="hotel-section hotel-offers" aria-label="Ajánlatok és csomagok">
      <div className="hotel-offers__inner">
        <motion.div
          className="hotel-offers__header"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="hotel-offers__title">Tartózkodási lehetőségek.</h2>
        </motion.div>

        <motion.div
          className="hotel-offers__grid"
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.12 }}
        >
          {OFFERS.map(offer => (
            <motion.div
              key={offer.id}
              className={`hotel-offer-card${offer.featured ? ' hotel-offer-card--featured' : ''}`}
              variants={cardVariants}
            >
              <span className="hotel-offer-card__kicker">{offer.kicker}</span>
              <h3 className="hotel-offer-card__name">{offer.name}</h3>
              <p className="hotel-offer-card__desc">{offer.desc}</p>
              <a href="#booking" className="hotel-offer-card__link">Ajánlat megtekintése</a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
