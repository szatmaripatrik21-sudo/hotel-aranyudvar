import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const BENEFITS = [
  'Gyalogos távolságon belül minden',
  'Egyszerű megközelíthetőség',
  'Helyi ajánlások',
]

export default function LocationSection() {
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
            Közel a városhoz,<br />csendes, ha visszatérsz.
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
        </motion.div>

        <motion.div
          className="hotel-location__map"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Szálloda elhelyezkedése"
        >
          <img
            src="/images/hotel-frame-lobby.jpg"
            alt="A szálloda belseje"
            className="hotel-location__map-img"
            loading="lazy"
            width={900}
            height={675}
          />
          <div className="hotel-location__map-overlay" aria-hidden="true" />
          <div className="hotel-location__map-pin-wrap" aria-hidden="true">
            <div className="hotel-location__map-pin" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
