import { useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useHeroVideo } from '../../lib/useHeroVideo'
import '../../hotelHero.css'

const EASE = [0.22, 1, 0.36, 1]

// iOS Safari autoplay fix: React sets `muted` as a DOM property only, and
// iOS can refuse autoplay without the real attribute. Force everything
// imperatively and kick playback as soon as the element can play.
function useAutoplayRef() {
  return useCallback((el) => {
    if (!el) return
    el.muted = true
    el.setAttribute('muted', '')
    el.setAttribute('playsinline', '')
    const tryPlay = () => el.play().catch(() => {})
    tryPlay()
    el.addEventListener('loadedmetadata', tryPlay, { once: true })
    el.addEventListener('canplay', tryPlay, { once: true })
    // Last resort: any first touch unlocks playback
    const onTouch = () => { tryPlay(); window.removeEventListener('touchstart', onTouch) }
    window.addEventListener('touchstart', onTouch, { passive: true })
  }, [])
}

/**
 * MobileVideoSpotlightHero — mobile-only hero (<768px).
 *
 * Split "video-first" layout: the video is a premium media card at the top
 * of the section with NOTHING overlaid on it; the copy + CTAs sit in a
 * separate panel below. Page-load animation only — no scroll listeners,
 * no locks, native scrolling from the first gesture.
 */
export default function MobileVideoSpotlightHero() {
  const reduced = useReducedMotion()
  const videoRef = useAutoplayRef()
  const allowVideo = useHeroVideo()

  return (
    <section className="m-hero" aria-label="Főoldal">

      {/* 1 — Video card: the hero object. No text overlay, no heavy scrim. */}
      <motion.div
        className="m-hero__media"
        aria-hidden="true"
        initial={reduced ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        {allowVideo ? (
          <video
            ref={videoRef}
            autoPlay muted loop playsInline
            preload="metadata" disablePictureInPicture
            poster="/images/hotel-hero-poster.jpg"
            className="m-hero__video"
          >
            <source src="/videos/htanim-hero-v2-opt.webm" type="video/webm" />
            <source src="/videos/htanim-hero-v2-opt.mp4"  type="video/mp4"  />
          </video>
        ) : (
          /* Rossz hálózaton csak a poszter — nincs ~3 MB-os videóletöltés. */
          <img src="/images/hotel-hero-poster.jpg" alt="" className="m-hero__video" />
        )}
      </motion.div>

      {/* 2 — Message, 3 — Action: separate panel below the video */}
      <motion.div
        className="m-hero__body"
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
      >
        <span className="m-hero__kicker">Hotel Aranyudvar</span>

        <h1 className="m-hero__title">
          Csendes pihenés a Hortobágy szívében
        </h1>

        <p className="m-hero__lead">
          Érkezz meg, lassulj le, és tölts néhány nyugodt napot kényelmes szobákkal,
          wellnesszel és vacsorával — közvetlen foglalással.
        </p>

        <div className="m-hero__ctas" role="group" aria-label="Foglalási lehetőségek">
          <Link to="/szobak" className="hotel-hero__btn hotel-hero__btn--primary m-hero__btn">
            Szabad szobák és árak
          </Link>
          <Link to="/elmenycsomagok" className="hotel-hero__btn hotel-hero__btn--secondary m-hero__btn">
            Csomagajánlatok
          </Link>
        </div>

        <p className="hotel-hero__trust m-hero__trust">
          Közvetlen foglalás
          <span className="hotel-hero__trust-sep" aria-hidden="true">•</span> gyors visszaigazolás
          <span className="hotel-hero__trust-sep" aria-hidden="true">•</span> reggelivel is kérhető
        </p>

        <ul className="hotel-hero__chips m-hero__chips" aria-label="A szálloda kínálata">
          {['Wellness', 'Étterem', 'Csendes szobák', 'Hortobágy'].map((chip) => (
            <li key={chip} className="hotel-hero__chip">
              <span className="hotel-hero__chip-dot" aria-hidden="true" />
              {chip}
            </li>
          ))}
        </ul>
      </motion.div>

    </section>
  )
}
