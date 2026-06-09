import { motion, useReducedMotion } from 'framer-motion'
import { directBenefits } from '../../data/hotel'

const EASE = [0.22, 1, 0.36, 1]

const cardVariants = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

export default function TrustStrip() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="hotel-section hotel-truststrip" aria-label="Miért foglalj közvetlenül">
      <div className="hotel-section__inner">
        <motion.h2
          className="hotel-truststrip__title"
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          Miért foglalj közvetlenül?
        </motion.h2>

        <motion.ul
          className="hotel-truststrip__grid"
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.08 }}
        >
          {directBenefits.map((b) => (
            <motion.li key={b.title} className="hotel-truststrip__card" variants={cardVariants}>
              <span className="hotel-truststrip__mark" aria-hidden="true" />
              <h3 className="hotel-truststrip__card-title">{b.title}</h3>
              <p className="hotel-truststrip__card-desc">{b.desc}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
