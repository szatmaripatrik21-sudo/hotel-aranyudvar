import { motion, useReducedMotion } from 'framer-motion'
import { hotel } from '../../data/hotel'
import { handleAnchorClick } from '../../lib/scrollToId'

const EASE = [0.22, 1, 0.36, 1]

export default function FinalCTA() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="hotel-section hotel-cta" aria-label="Szobafoglalás">
      <motion.div
        className="hotel-cta__inner"
        initial={prefersReduced ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <h2 className="hotel-cta__heading">
          A tartózkodásod már az érkezés előtt elkezdődik.
        </h2>
        <p className="hotel-cta__body">
          Válassz dátumot, nézd meg a szabad szobákat, és foglalj közvetlenül.
        </p>
        <div className="hotel-cta__btns" role="group" aria-label="Foglalási lehetőségek">
          <a
            href="#booking"
            className="hotel-cta__btn hotel-cta__btn--primary"
            onClick={(e) => handleAnchorClick(e, 'booking')}
          >
            Szabad szobák keresése
          </a>
          <a
            href="#rooms"
            className="hotel-cta__btn hotel-cta__btn--secondary"
            onClick={(e) => handleAnchorClick(e, 'rooms')}
          >
            Szobák megtekintése
          </a>
        </div>

        {/* Kapcsolati fallback — csak ha van valódi adat. TODO: erősítsd meg az adatokat. */}
        {(hotel.phone || hotel.email) && (
          <p className="hotel-cta__contact">
            Inkább személyesen egyeztetnél?{' '}
            {hotel.phone && (
              <a className="hotel-cta__contact-link" href={`tel:${hotel.phoneHref}`}>{hotel.phone}</a>
            )}
            {hotel.phone && hotel.email && <span aria-hidden="true"> · </span>}
            {hotel.email && (
              <a className="hotel-cta__contact-link" href={`mailto:${hotel.email}`}>{hotel.email}</a>
            )}
          </p>
        )}
      </motion.div>
    </section>
  )
}
