import { motion } from 'framer-motion'
import { handleAnchorClick } from '../../lib/scrollToId'

const EASE = [0.22, 1, 0.36, 1]

const cardVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export default function RoomCard({ room, img }) {
  return (
    <motion.article
      className={`hotel-room-card${room.featured ? ' hotel-room-card--featured' : ''}`}
      variants={cardVariants}
      aria-labelledby={`room-${room.id}-name`}
    >
      <div className="hotel-room-card__media">
        <img
          src={img}
          alt={`${room.name} — a szálloda szobája`}
          className="hotel-room-card__img"
          loading="lazy"
          decoding="async"
          width={room.featured ? 900 : 700}
          height={room.featured ? 700 : 500}
        />
        <div className="hotel-room-card__overlay" aria-hidden="true" />
      </div>

      <div className="hotel-room-card__body">
        <div className="hotel-room-card__head">
          <h3 id={`room-${room.id}-name`} className="hotel-room-card__name">{room.name}</h3>
          {/* Ár placeholder — NE találj ki valódi árat. Üres priceFrom → „—” */}
          <span className="hotel-room-card__price">
            <span className="hotel-room-card__price-label">Ár ettől</span>
            <span className="hotel-room-card__price-value">{room.priceFrom || '—'}</span>
          </span>
        </div>

        <p className="hotel-room-card__desc">{room.desc}</p>

        <dl className="hotel-room-card__facts">
          {room.specs.map((s) => (
            <div key={s.label} className="hotel-room-card__fact">
              <dt className="hotel-room-card__fact-label">{s.label}</dt>
              <dd className="hotel-room-card__fact-value">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="hotel-room-card__actions">
          <a
            href="#booking"
            className="hotel-room-card__btn hotel-room-card__btn--primary"
            onClick={(e) => handleAnchorClick(e, 'booking')}
          >
            Foglalás
          </a>
          {/* TODO: Kösd valódi szoba-aloldalra, ha elkészül. Addig a galériára görget. */}
          <a
            href="#gallery"
            className="hotel-room-card__btn hotel-room-card__btn--secondary"
            onClick={(e) => handleAnchorClick(e, 'gallery')}
          >
            Szoba megtekintése
          </a>
        </div>
      </div>
    </motion.article>
  )
}
