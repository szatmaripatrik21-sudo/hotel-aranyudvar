import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

export default function PageHero({ eyebrow, title, subtitle }) {
  const prefersReduced = useReducedMotion()

  return (
    <section className="hotel-page-hero" aria-label={eyebrow || title}>
      <div className="hotel-page-hero__inner">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {eyebrow && <p className="hotel-page-hero__eyebrow">{eyebrow}</p>}
          <h1 className="hotel-page-hero__title">{title}</h1>
          {subtitle && <p className="hotel-page-hero__subtitle">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  )
}
