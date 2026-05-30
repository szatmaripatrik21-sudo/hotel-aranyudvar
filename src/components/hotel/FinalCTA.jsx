import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

export default function FinalCTA() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="hotel-section hotel-cta" aria-label="Szobafoglalás">
      <div className="hotel-cta__bg-line" aria-hidden="true" />
      <motion.div
        className="hotel-cta__inner"
        initial={prefersReduced ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="hotel-cta__heading">
          A tartózkodásod még az érkezés előtt kezdődik.
        </h2>
        <p className="hotel-cta__body">
          Tervezz egy csendesebb, átgondoltabb szállodai élményt.
        </p>
        <div className="hotel-cta__btns" role="group" aria-label="Foglalási lehetőségek">
          <a href="#booking" className="hotel-cta__btn hotel-cta__btn--primary">
            Foglald le szobádat
          </a>
          <a href="#rooms" className="hotel-cta__btn hotel-cta__btn--secondary">
            Szobák megtekintése
          </a>
        </div>
      </motion.div>
    </section>
  )
}
