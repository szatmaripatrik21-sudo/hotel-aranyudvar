import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useHeroVideo } from '../../lib/useHeroVideo'
import '../../hotelHero.css'

const HERO_CHIPS = ['Wellness', 'Étterem', 'Csendes szobák', 'Hortobágy']

/**
 * DesktopCinematicHero — desktop/tablet hero (≥768px).
 *
 * The cinematic expand is preserved, but as a NON-BLOCKING enhancement:
 * a 170vh scroll runway with a sticky 100vh stage. Native document scroll
 * drives everything through useScroll/useTransform — no wheel/touch
 * listeners, no preventDefault, no window.scrollTo, no scroll gate.
 * The booking section pushes in naturally when the runway ends.
 */
export default function DesktopCinematicHero() {
  const runwayRef = useRef(null)
  const reduced = useReducedMotion()
  const allowVideo = useHeroVideo()

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  })

  // Card expansion — a card centered in the open region to the RIGHT of
  // the text column grows SYMMETRICALLY (both directions) as a % of that
  // region. At 100% its left edge meets the text box and its right edge
  // meets the viewport edge at the same moment. Copy is never covered.
  // NOTE: every useTransform maps the FULL [0,1] input domain (repeating the
  // end value past the active range). A sub-range that doesn't start at 0 —
  // e.g. [0.5, 0.92] — collapses back to its start value past 0.92 in framer
  // (the documented clamp-unreliability), which made the feather vanish at the
  // end. Holding the endpoint explicitly avoids that.
  const mediaW      = useTransform(scrollYProgress, [0, 0.92, 1], ['46%', '100%', '100%'])
  const mediaH      = useTransform(scrollYProgress, [0, 0.92, 1], ['52vh', '70vh', '70vh'])
  const mediaRadius = useTransform(scrollYProgress, [0, 0.92, 1], ['16px', '6px', '6px'])

  // Edge feather — ramps in through the second half, then HOLDS at full so by
  // the end the left/right edges have fully dissolved into the flat dark
  // section background: a soft transition instead of a hard rectangular cut.
  const edgeOpacity = useTransform(scrollYProgress, [0, 0.5, 0.9, 1], [0, 0, 1, 1])

  // Supporting layers
  const bgOpacity      = useTransform(scrollYProgress, [0, 0.9, 1],     [1, 0, 0])
  const vignetteOpacity = useTransform(scrollYProgress, [0, 0.9, 1],    [0.5, 0.22, 0.22])
  const handoffOpacity = useTransform(scrollYProgress, [0, 0.68, 1],    [0, 0, 1])
  const hintOpacity    = useTransform(scrollYProgress, [0, 0.25, 1],    [1, 0, 0])

  // Reduced motion: single static full-bleed screen, no runway
  if (reduced) {
    return (
      <section className="hotel-hero hotel-hero--split" aria-label="Főoldal" style={{ isolation: 'isolate' }}>
        <div className="hotel-hero__bg" aria-hidden="true">
          <img src="/images/hotel-hero-poster.jpg" alt="" className="hotel-hero__bg-img" />
          <div className="hotel-hero__bg-overlay" />
        </div>
        <div className="hotel-hero__media-region" aria-hidden="true">
          <div className="hotel-hero__media-wrap hotel-hero__media-wrap--static">
            <HeroVideo className="hotel-hero__video" allow={allowVideo} />
            <div className="hotel-hero__media-vignette" style={{ opacity: 0.3 }} />
          </div>
        </div>
        <HeroContent />
      </section>
    )
  }

  return (
    <div ref={runwayRef} className="hotel-hero-runway">
      <section className="hotel-hero hotel-hero--sticky hotel-hero--split" aria-label="Főoldal" style={{ isolation: 'isolate' }}>

        {/* Blurred ambient backdrop — fades as the card takes over */}
        <motion.div className="hotel-hero__bg" aria-hidden="true" style={{ opacity: bgOpacity }}>
          <img src="/images/hotel-hero-poster.jpg" alt="" className="hotel-hero__bg-img" />
          {/* A homályos háttérvideó tisztán dekoratív és a poszterrel azonos
              képet mutat — rossz hálózaton elhagyjuk, így egy teljes videó-
              letöltést megspórolunk; a fenti bg-img marad a háttér. */}
          {allowVideo && (
            <video
              autoPlay muted loop playsInline
              preload="metadata" disablePictureInPicture
              poster="/images/hotel-hero-poster.jpg"
              className="hotel-hero__bg-video is-ready"
            >
              <source src="/videos/htanim-hero-v2-opt.webm" type="video/webm" />
              <source src="/videos/htanim-hero-v2-opt.mp4"  type="video/mp4"  />
            </video>
          )}
          <div className="hotel-hero__bg-overlay" />
        </motion.div>

        {/* Region pinned between the text column and the right edge; the
            card inside grows symmetrically as a % of it. */}
        <div className="hotel-hero__media-region" aria-hidden="true">
          <motion.div
            className="hotel-hero__media-wrap"
            style={{ width: mediaW, height: mediaH, borderRadius: mediaRadius }}
          >
            <HeroVideo className="hotel-hero__video" allow={allowVideo} />

            <motion.div className="hotel-hero__media-vignette" style={{ opacity: vignetteOpacity }} />
            <motion.div className="hotel-hero__media-edges"    style={{ opacity: edgeOpacity }}    aria-hidden="true" />
            <motion.div className="hotel-hero__media-handoff"  style={{ opacity: handoffOpacity }} aria-hidden="true" />
          </motion.div>
        </div>

        <HeroContent />

        {/* Scroll hint */}
        <motion.div className="hotel-hero__scroll-hint" aria-hidden="true" style={{ opacity: hintOpacity }}>
          <span className="hotel-hero__scroll-line" />
          <span>Görgess le</span>
        </motion.div>

      </section>
    </div>
  )
}

/* Hero media — a videó vagy (rossz hálózaton) a poszter kép, ugyanazzal
   az osztállyal, hogy a CSS-elrendezés (object-fit, méret) változatlan
   maradjon. A `preload="metadata"` megakadályozza a teljes fájl mohó
   letöltését; a poszter azonnal látszik, a videó adatai lustán töltődnek. */
function HeroVideo({ className, allow }) {
  if (!allow) {
    return <img src="/images/hotel-hero-poster.jpg" alt="" aria-hidden="true" className={className} />
  }
  return (
    <video
      autoPlay muted loop playsInline
      preload="metadata" disablePictureInPicture
      poster="/images/hotel-hero-poster.jpg"
      className={className}
    >
      <source src="/videos/htanim-hero-v2-opt.webm" type="video/webm" />
      <source src="/videos/htanim-hero-v2-opt.mp4"  type="video/mp4"  />
    </video>
  )
}

/* Copy + CTAs — always visible; the expanding video becomes their backdrop */
function HeroContent() {
  return (
    <div className="hotel-hero__content">
      <div className="hotel-hero__copy-layer">
        <span className="hotel-hero__kicker">Hortobágy • Wellness • Étterem</span>

        <h1 className="hotel-hero__title">
          Csendes pihenés a Hortobágy szívében
        </h1>

        <p className="hotel-hero__lead">
          Érkezz meg, lassulj le, és tölts néhány nyugodt napot kényelmes szobákkal,
          wellnesszel és vacsorával — közvetlen foglalással.
        </p>
      </div>

      <div className="hotel-hero__action-layer">
        <div className="hotel-hero__ctas" role="group" aria-label="Foglalási lehetőségek">
          <Link to="/szobak" className="hotel-hero__btn hotel-hero__btn--primary">
            Szabad szobák és árak
          </Link>
          <Link to="/elmenycsomagok" className="hotel-hero__btn hotel-hero__btn--secondary">
            Csomagajánlatok
          </Link>
        </div>

        <p className="hotel-hero__trust">
          Közvetlen foglalás
          <span className="hotel-hero__trust-sep" aria-hidden="true">•</span> gyors visszaigazolás
          <span className="hotel-hero__trust-sep" aria-hidden="true">•</span> reggelivel is kérhető
        </p>

        <ul className="hotel-hero__chips" aria-label="A szálloda kínálata">
          {HERO_CHIPS.map((chip) => (
            <li key={chip} className="hotel-hero__chip">
              <span className="hotel-hero__chip-dot" aria-hidden="true" />
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
