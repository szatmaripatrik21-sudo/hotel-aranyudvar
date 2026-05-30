import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'

export default function DiningSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="dining" className="hotel-section hotel-dining" aria-label="Étterem">
      <div className="hotel-dining__inner">
        <motion.div
          className="hotel-dining__content"
          initial={prefersReduced ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="hotel-dining__title">
            Reggeli, kávé<br />és csendes esték.
          </h2>
          <p className="hotel-dining__body">
            Kezdd a napot bőséges reggelivel, térj vissza kávéra a tervek között, és ereszkedj el az estébe egy nyugodt itallal a meleg, bensőséges környezetben.
          </p>
          <a href="#booking" className="hotel-dining__cta">
            Étkezési lehetőségek
            <span className="hotel-dining__cta-arrow" aria-hidden="true" />
          </a>
        </motion.div>

        <motion.div
          className="hotel-dining__media"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* TODO: Cseréld le valódi éttermi fényképre */}
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            disablePictureInPicture
            aria-hidden="true"
            className="hotel-dining__video"
          >
            <source src="/video1.mp4" type="video/mp4" />
          </video>
          <div className="hotel-dining__media-overlay" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  )
}
