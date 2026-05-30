import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

const FEATURES = [
  'Pihentető szobák',
  'Nyugodt közös terek',
  'Átgondolt kényelmi szolgáltatások',
  'Egyszerű érkezés',
]

const itemVariants = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function WellnessSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="wellness" className="hotel-section hotel-wellness" aria-label="Wellness és nyugodt tartózkodás">
      <div className="hotel-wellness__inner">
        <div className="hotel-wellness__layout">
          <motion.div
            className="hotel-wellness__media"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-hidden="true"
              className="hotel-wellness__video"
              poster="/images/hotel-frame-bathroom.jpg"
            >
              <source src="/video2.mp4" type="video/mp4" />
              <source src="/videos/htanim-hero.webm" type="video/webm" />
              <source src="/videos/htanim.mp4" type="video/mp4" />
            </video>
            <div className="hotel-wellness__media-overlay" aria-hidden="true" />
          </motion.div>

          <motion.div
            className="hotel-wellness__content"
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
          >
            <motion.h2 className="hotel-wellness__title" variants={itemVariants}>
              Tér a megújuláshoz.
            </motion.h2>
            <motion.p className="hotel-wellness__body" variants={itemVariants}>
              Lágy fény, csendes szobák, felfrissítő kényelmi szolgáltatások és lassabb ritmus segít, hogy minden tartózkodás könnyebb legyen az érkezéstől a távozásig.
            </motion.p>
            <motion.div className="hotel-wellness__features" variants={itemVariants}>
              {FEATURES.map(f => (
                <div key={f} className="hotel-wellness__feat">
                  <span className="hotel-wellness__feat-name">{f}</span>
                  <span className="hotel-wellness__feat-dot" aria-hidden="true" />
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
