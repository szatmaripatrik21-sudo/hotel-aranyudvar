import { motion } from 'framer-motion'
import { handleAnchorClick } from '../../lib/scrollToId'

const EASE = [0.22, 1, 0.36, 1]

const cardVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
}

export default function OfferCard({ offer }) {
  return (
    <motion.article
      className={`hotel-offer-card${offer.featured ? ' hotel-offer-card--featured' : ''}`}
      variants={cardVariants}
    >
      <span className="hotel-offer-card__kicker">{offer.kicker}</span>
      <h3 className="hotel-offer-card__name">{offer.name}</h3>
      <p className="hotel-offer-card__desc">{offer.desc}</p>

      {offer.price && (
        <p className="hotel-offer-card__price">
          <span className="hotel-offer-card__price-amount">{offer.price}</span>
          {offer.priceUnit && (
            <span className="hotel-offer-card__price-unit">{offer.priceUnit}</span>
          )}
        </p>
      )}

      <ul className="hotel-offer-card__bullets">
        {offer.bullets.map((b) => (
          <li key={b} className="hotel-offer-card__bullet">
            <span className="hotel-offer-card__bullet-mark" aria-hidden="true" />
            {b}
          </li>
        ))}
      </ul>

      <a
        href="#booking"
        className="hotel-offer-card__btn"
        onClick={(e) => handleAnchorClick(e, 'booking')}
      >
        {offer.cta || 'Ajánlat megtekintése'}
      </a>
    </motion.article>
  )
}
