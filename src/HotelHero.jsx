import { useRef, useEffect } from 'react'
import { motion, useScroll, useReducedMotion, useMotionValueEvent } from 'framer-motion'
import { hotel, heroTrustChips } from './data/hotel'
import { handleAnchorClick } from './lib/scrollToId'
import './hotelHero.css'

const EASE = [0.22, 1, 0.36, 1]

export default function HotelHero() {
  const sectionRef = useRef(null)
  const heroRef    = useRef(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Scroll-driven cinematic flourish (bg blur fade, word split, card expand).
  // The conversion block is NOT gated by scroll — it animates in on mount below.
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!heroRef.current || prefersReduced) return
    const el = heroRef.current
    const p  = latest
    el.style.setProperty('--p',         p)
    el.style.setProperty('--p-eyebrow', Math.min(1, p * 2.5))
    el.style.setProperty('--p-hint',    Math.min(1, p * 4))
  })

  useEffect(() => {
    if (!heroRef.current || !prefersReduced) return
    const el = heroRef.current
    el.style.setProperty('--p',         '0.95')
    el.style.setProperty('--p-eyebrow', '1')
    el.style.setProperty('--p-hint',    '1')
  }, [prefersReduced])

  return (
    <section
      ref={sectionRef}
      className={`hotel-hero-outer${prefersReduced ? ' hotel-hero-outer--reduced' : ''}`}
      aria-label="Főoldal"
    >
      <div ref={heroRef} className="hotel-hero">

        {/* Valódi, leíró H1 a SEO és a képernyőolvasók számára.
            TODO: Cseréld le a valódi szállodanévre, amint megerősítést nyert */}
        <h1 className="sr-only">
          {hotel.name} — csendes boutique hotel a budapesti belvárosban, pár percre a Duna-parttól
        </h1>

        <div className="hotel-hero__bg" aria-hidden="true">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            tabIndex={-1}
            poster="/images/hotel-hero-poster.jpg"
            className="hotel-hero__bg-video"
          >
            <source src="/videos/htanim-hero-v2-opt.webm" type="video/webm" />
            <source src="/videos/htanim-hero-v2-opt.mp4"      type="video/mp4"  />
          </video>
          <div className="hotel-hero__bg-overlay" aria-hidden="true" />
        </div>

        <div className="hotel-hero__vignette" aria-hidden="true" />
        <div className="hotel-hero__text-guard" aria-hidden="true" />

        {/* Eyebrow: egyértelműen jelzi, hogy szálloda + hely + jelleg */}
        <motion.div
          className="hotel-hero__eyebrow-wrap"
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="hotel-hero__brand">{hotel.name}</span>
          <span className="hotel-hero__brand-sep" aria-hidden="true">·</span>
          <span className="hotel-hero__brand-meta">{hotel.location} · {hotel.tagline}</span>
        </motion.div>

        <div className="hotel-hero__stage" aria-hidden="true">
          <div className="hotel-hero__word hotel-hero__word--left">Érkezz meg.</div>

          <div className="hotel-hero__card">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              disablePictureInPicture
              aria-hidden="true"
              className="hotel-hero__video"
            >
              <source src="/videos/htanim-hero-v2-opt.webm" type="video/webm" />
              <source src="/videos/htanim-hero-v2-opt.mp4"      type="video/mp4"  />
            </video>
            <div className="hotel-hero__card-vignette" aria-hidden="true" />
          </div>

          <div className="hotel-hero__word hotel-hero__word--right">Pihenj el.</div>
        </div>

        {/* Konverziós blokk — azonnal látható, nem scroll-gated */}
        <motion.div
          className="hotel-hero__footer"
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
        >
          <p className="hotel-hero__subtext">
            Csendes budapesti boutique hotel tágas szobákkal, reggelivel és nyugodt belvárosi hangulattal — pár percre a Duna-parttól és a város legszebb kávézóitól.
          </p>

          <div className="hotel-hero__ctas" role="group" aria-label="Foglalási lehetőségek">
            <a
              href="#booking"
              className="hotel-hero__btn hotel-hero__btn--primary"
              onClick={(e) => handleAnchorClick(e, 'booking')}
            >
              Árak és szabad szobák
            </a>
            <a
              href="#rooms"
              className="hotel-hero__btn hotel-hero__btn--secondary"
              onClick={(e) => handleAnchorClick(e, 'rooms')}
            >
              Szobák megtekintése
            </a>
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

      </div>
    </section>
  )
}
