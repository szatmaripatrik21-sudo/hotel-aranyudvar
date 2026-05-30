import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const MEMORIES = [
  {
    id: 'arrival',
    num: '01',
    name: 'Zökkenőmentesebb érkezés',
    desc: 'A bejelentkezéstől a szobáig a vendégek következetesen megemlítik, milyen egyszerű és sietségmentes az egész folyamat.',
  },
  {
    id: 'room',
    num: '02',
    name: 'Egy csendesebb szoba',
    desc: 'Jó fény, igazi csend, egy méltó ágy. Ha az alapok rendben vannak, minden más is könnyebbé válik.',
  },
  {
    id: 'stay',
    num: '03',
    name: 'Figyelmesebb tartózkodás',
    desc: 'Apró figyelmességek, amelyek bejelentés nélkül történnek: a megfelelő törülközők, egy átgondolt minibár, személyzet, aki emlékszik a preferenciákra.',
  },
]

const cardVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export default function TrustSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="hotel-section hotel-trust" aria-label="Amire a vendégek emlékeznek">
      <div className="hotel-trust__inner">
        <motion.div
          className="hotel-trust__header"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="hotel-trust__title">Amire a vendégek emlékeznek.</h2>
          <p className="hotel-trust__subtitle">
            A részletek, amelyek az emberekkel maradnak jóval a tartózkodás után is.
          </p>
        </motion.div>

        <motion.div
          className="hotel-trust__cards"
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.12 }}
        >
          {MEMORIES.map(m => (
            <motion.div key={m.id} className="hotel-trust-card" variants={cardVariants}>
              <span className="hotel-trust-card__number" aria-hidden="true">{m.num}</span>
              <div className="hotel-trust-card__body">
                <h3 className="hotel-trust-card__name">{m.name}</h3>
                <p className="hotel-trust-card__desc">{m.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
