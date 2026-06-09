import { motion, useReducedMotion } from 'framer-motion'
import { guestProof } from '../../data/hotel'

const EASE = [0.22, 1, 0.36, 1]

const cardVariants = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export default function GuestProof() {
  const prefersReduced = useReducedMotion()
  const hasScore = guestProof.score && guestProof.score !== '—'

  return (
    <section className="hotel-section hotel-proof" aria-label="Vendégvélemények">
      <div className="hotel-section__inner">
        <motion.div
          className="hotel-proof__header"
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <h2 className="hotel-proof__title">Vendégeink ezért térnek vissza.</h2>
          {/* Értékelés placeholder — NE kezeld véglegesnek. Üres score elrejti a blokkot. */}
          {hasScore && (
            <div className="hotel-proof__score" aria-label={`Átlagos értékelés: ${guestProof.score} / ${guestProof.scoreMax}`}>
              <span className="hotel-proof__score-value">{guestProof.score}</span>
              <span className="hotel-proof__score-meta">
                / {guestProof.scoreMax} · {guestProof.reviewCount} vélemény
              </span>
            </div>
          )}
        </motion.div>

        <motion.ul
          className="hotel-proof__grid"
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {guestProof.quotes.map((q) => (
            <motion.li key={q.id} className="hotel-proof__card" variants={cardVariants}>
              <blockquote className="hotel-proof__quote">“{q.quote}”</blockquote>
              <div className="hotel-proof__attr">
                <span className="hotel-proof__author">{q.author}</span>
                <span className="hotel-proof__source">{q.source}</span>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
