import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { offers } from '../../data/hotel'
import OfferCard from './OfferCard'

const EASE = [0.22, 1, 0.36, 1]

export default function OffersSection({ limit }) {
  const prefersReduced = useReducedMotion()
  const displayed = limit ? offers.slice(0, limit) : offers

  return (
    <section className="hotel-section hotel-offers" aria-label="Ajánlatok és csomagok">
      <div className="hotel-offers__inner">
        <motion.div
          className="hotel-offers__header"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2 className="hotel-offers__title">Tartózkodási lehetőségek.</h2>
          {limit && (
            <Link to="/elmenycsomagok" className="hotel-offers__see-all">
              Minden csomag →
            </Link>
          )}
        </motion.div>

        <motion.div
          className="hotel-offers__grid"
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.12 }}
        >
          {displayed.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
