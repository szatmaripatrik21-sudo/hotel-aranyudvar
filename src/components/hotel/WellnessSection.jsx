import { motion, useReducedMotion } from 'framer-motion'

const FEATURES = [
  { name: 'Finn szauna', detail: 'Privát hangulatú, előre foglalható' },
  { name: 'Pihenőtér',   detail: 'Csendes relaxációs helyiség' },
  { name: 'Masszázs',    detail: 'Előzetes bejelentkezéssel' },
  { name: 'Nyitvatartás', detail: '16:00–21:00' },
]

const itemVariants = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function WellnessSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="wellness" className="hotel-section hotel-wellness" aria-label="Wellness">
      <div className="hotel-wellness__inner">
        <div className="hotel-wellness__layout">
          <motion.div
            className="hotel-wellness__media"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/images/Wellness.jpg"
              alt="Wellness részleg"
              className="hotel-wellness__video"
              loading="lazy"
              decoding="async"
            />
            <div className="hotel-wellness__media-overlay" aria-hidden="true" />
          </motion.div>

          <motion.div
            className="hotel-wellness__content"
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
          >
            <motion.span className="hotel-wellness__kicker" variants={itemVariants}>
              Wellness
            </motion.span>
            <motion.h2 className="hotel-wellness__title" variants={itemVariants}>
              Tér a megújuláshoz.
            </motion.h2>
            <motion.p className="hotel-wellness__body" variants={itemVariants}>
              Kis léptékű, privát hangulatú wellness részleg szaunával, pihenőtérrel és előre foglalható masszázzsal. Nem fürdőkomplexum — épp akkora, hogy valóban feltöltődjön.
            </motion.p>
            <motion.dl className="hotel-wellness__features" variants={itemVariants}>
              {FEATURES.map(f => (
                <div key={f.name} className="hotel-wellness__feat">
                  <dt className="hotel-wellness__feat-name">{f.name}</dt>
                  <dd className="hotel-wellness__feat-detail">{f.detail}</dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
