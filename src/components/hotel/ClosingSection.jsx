import { motion, useReducedMotion } from 'framer-motion'
import { hotel, guestProof } from '../../data/hotel'
import { handleAnchorClick } from '../../lib/scrollToId'

const EASE = [0.22, 1, 0.36, 1]

const MEMORIES = [
  'Zökkenőmentesebb érkezés — gyors bejelentkezés, sietség nélkül.',
  'Figyelmesebb tartózkodás — apró részletek, amelyek bejelentés nélkül történnek.',
]

const featuredQuote = guestProof.quotes[2]

export default function ClosingSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="hotel-section hotel-closing" aria-label="Vendégvélemények és foglalás">
      <div className="hotel-closing__inner">

        {/* Left: social proof */}
        <motion.div
          className="hotel-closing__proof"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2 className="hotel-closing__proof-title">Vendégeink<br />ezért térnek vissza.</h2>

          {guestProof.score && guestProof.score !== '—' && (
            <div className="hotel-closing__score" aria-label={`Átlagos értékelés: ${guestProof.score} / ${guestProof.scoreMax}`}>
              <span className="hotel-closing__score-value">{guestProof.score}</span>
              <span className="hotel-closing__score-meta">/ {guestProof.scoreMax} · {guestProof.reviewCount} vélemény</span>
            </div>
          )}

          <blockquote className="hotel-closing__quote">
            <p>"{featuredQuote.quote}"</p>
            <footer className="hotel-closing__quote-attr">
              <span>{featuredQuote.author}</span>
              <span aria-hidden="true"> · </span>
              <span>{featuredQuote.source}</span>
            </footer>
          </blockquote>

          <ul className="hotel-closing__memories" aria-label="Amire a vendégek emlékeznek">
            {MEMORIES.map((m, i) => (
              <li key={i} className="hotel-closing__memory">{m}</li>
            ))}
          </ul>
        </motion.div>

        {/* Right: booking CTA */}
        <motion.div
          className="hotel-closing__cta"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE, delay: prefersReduced ? 0 : 0.12 }}
        >
          <p className="hotel-closing__cta-eyebrow">Közvetlen foglalás</p>
          <h3 className="hotel-closing__cta-heading">
            A tartózkodásod már<br />az érkezés előtt elkezdődik.
          </h3>
          <p className="hotel-closing__cta-body">
            Válassz dátumot, nézd meg a szabad szobákat, és foglalj közvetlenül — jutalék nélkül.
          </p>
          <div className="hotel-closing__cta-btns" role="group" aria-label="Foglalási lehetőségek">
            <a
              href="#booking"
              className="hotel-closing__btn hotel-closing__btn--primary"
              onClick={(e) => handleAnchorClick(e, 'booking')}
            >
              Szabad szobák keresése
            </a>
            <a
              href="#rooms"
              className="hotel-closing__btn hotel-closing__btn--secondary"
              onClick={(e) => handleAnchorClick(e, 'rooms')}
            >
              Szobák megtekintése
            </a>
          </div>

          {(hotel.phone || hotel.email) && (
            <p className="hotel-closing__contact">
              Inkább személyesen?{' '}
              {hotel.phone && (
                <a className="hotel-closing__contact-link" href={`tel:${hotel.phoneHref}`}>{hotel.phone}</a>
              )}
              {hotel.phone && hotel.email && <span aria-hidden="true"> · </span>}
              {hotel.email && (
                <a className="hotel-closing__contact-link" href={`mailto:${hotel.email}`}>{hotel.email}</a>
              )}
            </p>
          )}
        </motion.div>

      </div>
    </section>
  )
}
