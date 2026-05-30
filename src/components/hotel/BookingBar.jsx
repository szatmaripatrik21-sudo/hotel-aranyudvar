import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

export default function BookingBar() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="booking" className="hotel-section hotel-booking" aria-label="Elérhetőség ellenőrzése">
      <div className="hotel-section__inner">
        <motion.div
          className="hotel-booking__lead"
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hotel-booking__eyebrow">Foglalás</span>
          <h2 className="hotel-booking__heading">Tervezd meg tartózkodásodat.</h2>
        </motion.div>
        <motion.div
          className="hotel-booking__card"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hotel-booking__fields">
            <div className="hotel-booking__field">
              <label className="hotel-booking__label" htmlFor="check-in">Érkezés</label>
              <input
                id="check-in"
                type="date"
                className="hotel-booking__input"
                aria-label="Érkezés dátuma"
              />
            </div>
            <div className="hotel-booking__field">
              <label className="hotel-booking__label" htmlFor="check-out">Távozás</label>
              <input
                id="check-out"
                type="date"
                className="hotel-booking__input"
                aria-label="Távozás dátuma"
              />
            </div>
            <div className="hotel-booking__field">
              <label className="hotel-booking__label" htmlFor="guests">Vendégek</label>
              <select id="guests" className="hotel-booking__select" aria-label="Vendégek száma" defaultValue="2">
                <option value="1">1 vendég</option>
                <option value="2">2 vendég</option>
                <option value="3">3 vendég</option>
                <option value="4">4 vendég</option>
              </select>
            </div>
            <div className="hotel-booking__field">
              <label className="hotel-booking__label" htmlFor="rooms">Szobák</label>
              <select id="rooms" className="hotel-booking__select" aria-label="Szobák száma" defaultValue="1">
                <option value="1">1 szoba</option>
                <option value="2">2 szoba</option>
              </select>
            </div>
          </div>
          <button
            className="hotel-booking__cta"
            onClick={e => e.preventDefault()}
            type="button"
            aria-label="Szobák elérhetőségének ellenőrzése"
          >
            Elérhetőség ellenőrzése
          </button>
        </motion.div>
      </div>
    </section>
  )
}
