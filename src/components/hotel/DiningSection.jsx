import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { hotel } from '../../data/hotel'

const DETAILS = [
  { label: 'Reggeli', value: hotel.breakfast },
  { label: 'Vacsora', value: '18:00–22:00' },
  { label: 'Vegetáriánus', value: 'Elérhető' },
]

export default function DiningSection({ teaser = false }) {
  const prefersReduced = useReducedMotion()

  return (
    <section id="dining" className="hotel-section hotel-dining" aria-label="Étterem">
      <div className="hotel-dining__inner">
        <motion.div
          className="hotel-dining__content"
          initial={prefersReduced ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hotel-dining__kicker">Étterem</span>
          <h2 className="hotel-dining__title">
            Udvarház<br />Bistro.
          </h2>
          <p className="hotel-dining__body">
            {teaser
              ? `Reggeli ${hotel.breakfast} · Vacsora 18:00–22:00. Szezonális magyar és mediterrán fogások, nyugodt légkörben.`
              : 'Reggel frissen sült péksüteményekkel, este szezonális magyar és mediterrán fogásokkal várunk. A hangsúly a nyugodt hangulaton, a jó alapanyagokon és a figyelmes kiszolgáláson van.'
            }
          </p>

          {!teaser && (
            <dl className="hotel-dining__details">
              {DETAILS.map(d => (
                <div key={d.label} className="hotel-dining__detail">
                  <dt className="hotel-dining__detail-label">{d.label}</dt>
                  <dd className="hotel-dining__detail-value">{d.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {teaser ? (
            <Link to="/etterem" className="hotel-dining__cta">
              Étterem megtekintése
              <span className="hotel-dining__cta-arrow" aria-hidden="true" />
            </Link>
          ) : (
            <a href="#booking" className="hotel-dining__cta">
              Étkezési lehetőségek
              <span className="hotel-dining__cta-arrow" aria-hidden="true" />
            </a>
          )}
        </motion.div>

        <motion.div
          className="hotel-dining__media"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <picture>
            <source srcSet="/images/bistro-sm.webp" media="(max-width: 767px)" type="image/webp" />
            <source srcSet="/images/bistro-lg.webp" type="image/webp" />
            <img
              src="/images/bistro-lg.webp"
              alt="Udvarház Bistro"
              className="hotel-dining__video"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div className="hotel-dining__media-overlay" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  )
}
