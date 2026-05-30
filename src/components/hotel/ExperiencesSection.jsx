import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const EXPERIENCES = [
  {
    id: 'mornings',
    num: '01',
    name: 'Lassú reggelek',
    desc: 'Bőséges reggeli, sietségmentes kiszolgálás és semmi ok a sietésre. A reggel a tiéd.',
    wide: true,
  },
  {
    id: 'work',
    num: '02',
    name: 'Csendes munkasarkok',
    desc: 'Gyors internet, nyugodt környezet és az a fajta összpontosítás, amelyet máshol nehéz megtalálni.',
    tall: true,
  },
  {
    id: 'local',
    num: '03',
    name: 'Helyi hangulat',
    desc: 'A külső város az élmény része. Segítünk, hogy jól eligazodj benne.',
    wideBottom: true,
  },
  {
    id: 'evening',
    num: '04',
    name: 'Esti nyugalom',
    desc: 'Egy csendes ital, lágy fény, és semmi különösebb ok az indulásra.',
  },
]

const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export default function ExperiencesSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="hotel-section hotel-experiences" aria-label="Élménykiemelések">
      <div className="hotel-experiences__inner">
        <motion.div
          className="hotel-experiences__header"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="hotel-experiences__title">
            A legfontosabb<br />részletek.
          </h2>
        </motion.div>

        <motion.div
          className="hotel-experiences__grid"
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {EXPERIENCES.map(exp => (
            <motion.div
              key={exp.id}
              className={`hotel-exp-card${exp.wide ? ' hotel-exp-card--wide' : ''}${exp.tall ? ' hotel-exp-card--tall' : ''}${exp.wideBottom ? ' hotel-exp-card--wide-bottom' : ''}`}
              variants={cardVariants}
            >
              <span className="hotel-exp-card__num" aria-hidden="true">{exp.num}</span>
              <div>
                <h3 className="hotel-exp-card__name">{exp.name}</h3>
                <p className="hotel-exp-card__desc">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
