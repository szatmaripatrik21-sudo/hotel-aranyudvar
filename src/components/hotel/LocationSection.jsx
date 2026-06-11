import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { hotel } from '../../data/hotel'

const BENEFITS = [
  'A Nemzeti Park közvetlen közelében',
  'Könnyű megközelíthetőség a 33-as főútról',
  'Helyi túra- és programajánlások',
]

export default function LocationSection({ teaser = false }) {
  const prefersReduced = useReducedMotion()

  return (
    <section id="location" className="hotel-section hotel-location" aria-label="Elhelyezkedés">
      <div className="hotel-location__inner">
        <motion.div
          className="hotel-location__content"
          initial={prefersReduced ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="hotel-location__title">
            Közel a pusztához,<br />csendes, ha visszatérsz.
          </h2>
          <p className="hotel-location__body">
            Kényelmes kiindulópont felfedezéshez, találkozásokhoz, étkezéshez és a nap végén a lelassuláshoz.
          </p>
          <div className="hotel-location__pills" role="list">
            {BENEFITS.map(b => (
              <div key={b} className="hotel-location__pill" role="listitem">
                <span className="hotel-location__pill-line" aria-hidden="true" />
                {b}
              </div>
            ))}
          </div>
          {teaser && (
            <Link to="/kapcsolat" className="hotel-location__cta">
              Útvonal és kapcsolat →
            </Link>
          )}
          {!teaser && (
            <address className="hotel-location__address">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(hotel.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hotel-location__cta"
              >
                {hotel.address} — Útvonaltervezés →
              </a>
            </address>
          )}
        </motion.div>

        <motion.div
          className="hotel-location__map"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Szálloda elhelyezkedése"
        >
          <iframe
            title="Hotel Aranyudvar térképen — Hortobágy, Magyarország"
            className="hotel-location__map-frame"
            src="https://www.google.com/maps?q=Pet%C5%91fi%20t%C3%A9r%2C%20Hortob%C3%A1gy%2C%20Magyarorsz%C3%A1g&z=15&output=embed"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  )
}
