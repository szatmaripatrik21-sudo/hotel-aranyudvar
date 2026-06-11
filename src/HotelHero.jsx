import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { hotel, heroTrustChips } from './data/hotel'
import './hotelHero.css'

const EASE = [0.22, 1, 0.36, 1]

// Detect mobile once at module load — used to gate the desktop scroll enhancement.
// Stable constant: never changes after first render, so no state needed.
const IS_MOBILE =
  typeof window !== 'undefined'
    ? window.matchMedia('(max-width: 767px)').matches
    : false

export default function HotelHero() {
  const sectionRef    = useRef(null)
  const prefersReduced = useReducedMotion()
  // Track how far the hero has scrolled OUT of the viewport.
  // offset ['start start','end start'] → progress 0 when hero top hits
  // viewport top, progress 1 when hero bottom hits viewport top.
  // This drives subtle desktop-only scroll enhancements WITHOUT blocking scroll.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const applyScrollFx = !prefersReduced && !IS_MOBILE

  // Desktop scroll transforms (very subtle — never block, never jank)
  const cardScale   = useTransform(scrollYProgress, [0, 1], [1, 1.05])
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])
  const textY       = useTransform(scrollYProgress, [0, 0.45], [0, -20])
  const extraDim    = useTransform(scrollYProgress, [0, 1], [0, 0.28])

  return (
    <section
      ref={sectionRef}
      className="hotel-hero"
      aria-label="Főoldal"
    >
      <h1 className="sr-only">
        {hotel.name} — boutique szálloda a hortobágyi pusztán, pár percre a Kilenclyukú hídtól
      </h1>

      {/* ── Background: blurred cinematic video ── */}
      <div className="hotel-hero__bg" aria-hidden="true">
        <video
          autoPlay muted loop playsInline
          preload="auto" disablePictureInPicture tabIndex={-1}
          poster="/images/hotel-hero-poster.jpg"
          className="hotel-hero__bg-video"
        >
          <source src="/videos/htanim-hero-v2-opt.webm" type="video/webm" />
          <source src="/videos/htanim-hero-v2-opt.mp4"  type="video/mp4"  />
        </video>
        <div className="hotel-hero__bg-overlay" aria-hidden="true" />
        {/* Scroll-linked extra dimming — desktop only, fades in as user moves away */}
        {applyScrollFx && (
          <motion.div
            className="hotel-hero__bg-scroll-dim"
            style={{ opacity: extraDim }}
            aria-hidden="true"
          />
        )}
      </div>

      <div className="hotel-hero__vignette"    aria-hidden="true" />
      <div className="hotel-hero__text-guard"  aria-hidden="true" />

      {/* ── Eyebrow ── */}
      <motion.div
        className="hotel-hero__eyebrow-wrap"
        initial={prefersReduced ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        style={applyScrollFx ? { opacity: textOpacity } : {}}
      >
        <span className="hotel-hero__brand">{hotel.name}</span>
        <span className="hotel-hero__brand-sep" aria-hidden="true">·</span>
        <span className="hotel-hero__brand-meta">{hotel.location} · {hotel.tagline}</span>
      </motion.div>

      {/* ── Stage: [Érkezz meg.] [VIDEO CARD] [Pihenj el.] ──
          Desktop: row layout with flanking words (kept!).
          Mobile: column layout, words replaced by heading block below card. ── */}
      <div className="hotel-hero__stage" aria-hidden="true">
        <div className="hotel-hero__word hotel-hero__word--left">Érkezz meg.</div>

        {/* Outer: scroll-scale wrapper (desktop only). Inner: mount animation. */}
        <motion.div
          className="hotel-hero__card-outer"
          style={applyScrollFx ? { scale: cardScale } : {}}
        >
          <motion.div
            className="hotel-hero__card"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, ease: EASE, delay: 0.08 }}
          >
            <video
              autoPlay muted loop playsInline
              preload="none" disablePictureInPicture
              aria-hidden="true"
              className="hotel-hero__video"
            >
              <source src="/videos/htanim-hero-v2-opt.webm" type="video/webm" />
              <source src="/videos/htanim-hero-v2-opt.mp4"  type="video/mp4"  />
            </video>
            <div className="hotel-hero__card-vignette" aria-hidden="true" />
          </motion.div>
        </motion.div>

        <div className="hotel-hero__word hotel-hero__word--right">Pihenj el.</div>
      </div>

      {/* Mobile-only heading — shown below card, hidden on desktop.
          On desktop the flanking words carry the headline. */}
      <motion.p
        className="hotel-hero__heading-mobile"
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
        aria-hidden="true"
      >
        Érkezz meg. Pihenj el.
      </motion.p>

      {/* ── Footer: subtitle + CTAs + trust chips ── */}
      <motion.div
        className="hotel-hero__footer"
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
        style={applyScrollFx ? { opacity: textOpacity, y: textY } : {}}
      >
        <p className="hotel-hero__subtext">
          Boutique pihenés Hortobágy nyugodt szívében.
        </p>

        <div className="hotel-hero__ctas" role="group" aria-label="Foglalási lehetőségek">
          <Link to="/foglalas" className="hotel-hero__btn hotel-hero__btn--primary">
            Árak és szabad szobák
          </Link>
          <Link to="/szobak" className="hotel-hero__btn hotel-hero__btn--secondary">
            Szobák megtekintése
          </Link>
        </div>

        <ul className="hotel-hero__chips" aria-label="Foglalási előnyök">
          {heroTrustChips.map((chip) => (
            <li key={chip} className="hotel-hero__chip">
              <span className="hotel-hero__chip-dot" aria-hidden="true" />
              {chip}
            </li>
          ))}
        </ul>
      </motion.div>

      <div className="hotel-hero__scroll-hint" aria-hidden="true">
        <span className="hotel-hero__scroll-line" />
        <span>Görgess le</span>
      </div>
    </section>
  )
}
