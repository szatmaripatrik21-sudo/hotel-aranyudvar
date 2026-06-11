import { motion, useReducedMotion } from 'framer-motion'
import { hotel } from '../../data/hotel'

const VALUES = [
  'A Hortobágyi Nemzeti Park kapujában',
  'Pár perc a Kilenclyukú hídtól',
  'Személyes, figyelmes kiszolgálás',
]

const itemVariants = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function IntroSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="hotel-section hotel-intro" aria-label="Bemutatkozás">
      <div className="hotel-intro__inner">
        <motion.h2
          className="hotel-intro__heading"
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Csendes érkezésekre és lassabb reggelekre tervezve.
        </motion.h2>

        <motion.div
          className="hotel-intro__right"
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.15 }}
        >
          <motion.p className="hotel-intro__body" variants={itemVariants}>
            A {hotel.name} a hortobágyi pusztán, a Petőfi téren vár — pár lépésre a Kilenclyukú hídtól, ahol a tágas égbolt és a puszta csendje valódi pihenést kínál. Tágas szobák, bőséges reggeli és egy udvar, ahol jó időt tölteni.
          </motion.p>

          <motion.div className="hotel-intro__values" variants={itemVariants}>
            {VALUES.map(v => (
              <div key={v} className="hotel-intro__value">
                <span className="hotel-intro__value-dot" aria-hidden="true" />
                <span className="hotel-intro__value-text">{v}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
