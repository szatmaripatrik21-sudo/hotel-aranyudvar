import { useRef, useEffect } from 'react'
import { useScroll, useReducedMotion, useMotionValueEvent } from 'framer-motion'
import './hotelHero.css'

export default function HotelHero() {
  const sectionRef = useRef(null)
  const heroRef    = useRef(null)
  const footerRef  = useRef(null)
  const ctaActive  = useRef(false)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!heroRef.current || prefersReduced) return
    const el = heroRef.current
    const p  = latest

    el.style.setProperty('--p',         p)
    el.style.setProperty('--p-eyebrow', Math.min(1, p * 2.5))
    el.style.setProperty('--p-hint',    Math.min(1, p * 4))
    el.style.setProperty('--p-cta',     Math.max(0, (p - 0.65) / 0.35))

    const nowActive = p >= 0.65
    if (nowActive !== ctaActive.current) {
      ctaActive.current = nowActive
      if (footerRef.current) {
        if (nowActive) {
          footerRef.current.removeAttribute('inert')
        } else {
          footerRef.current.setAttribute('inert', '')
        }
      }
    }
  })

  useEffect(() => {
    if (!heroRef.current || !footerRef.current) return

    if (prefersReduced) {
      const el = heroRef.current
      el.style.setProperty('--p',         '0.95')
      el.style.setProperty('--p-eyebrow', '1')
      el.style.setProperty('--p-hint',    '1')
      el.style.setProperty('--p-cta',     '1')
      footerRef.current.removeAttribute('inert')
      ctaActive.current = true
    } else {
      footerRef.current.setAttribute('inert', '')
      ctaActive.current = false
    }
  }, [prefersReduced])

  return (
    <section
      ref={sectionRef}
      className={`hotel-hero-outer${prefersReduced ? ' hotel-hero-outer--reduced' : ''}`}
      aria-label="Főoldal"
    >
      <div ref={heroRef} className="hotel-hero">

        {/* TODO: Cseréld le a valódi szállodanévre, amint az megerősítést nyert */}
        <h1 className="sr-only">Boutique Szálloda</h1>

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
          >
            <source src="/videos/htanim-hero.webm" type="video/webm" />
            <source src="/videos/htanim.mp4"       type="video/mp4"  />
          </video>
          <div className="hotel-hero__bg-overlay" aria-hidden="true" />
        </div>

        <div className="hotel-hero__vignette" aria-hidden="true" />

        <div className="hotel-hero__eyebrow" aria-hidden="true">
          Boutique szállodai élmény
        </div>

        <div className="hotel-hero__stage">
          <div className="hotel-hero__word hotel-hero__word--left">
            Érkezz
          </div>

          <div className="hotel-hero__card" role="img" aria-label="A szálloda hangulata">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-hidden="true"
              className="hotel-hero__video"
            >
              <source src="/videos/htanim-hero.webm" type="video/webm" />
              <source src="/videos/htanim.mp4"       type="video/mp4"  />
            </video>
            <div className="hotel-hero__card-vignette" aria-hidden="true" />
          </div>

          <div className="hotel-hero__word hotel-hero__word--right">
            Pihenj
          </div>
        </div>

        <div ref={footerRef} className="hotel-hero__footer">
          <p className="hotel-hero__subtext">
            Csendes tartózkodás a kényelem, a hangulat és a gondtalan vendéglátás jegyében.
          </p>
          <div className="hotel-hero__ctas" role="group" aria-label="Foglalási lehetőségek">
            <a href="#booking" className="hotel-hero__btn hotel-hero__btn--primary">
              Foglald le szobádat
            </a>
            <a href="#rooms" className="hotel-hero__btn hotel-hero__btn--secondary">
              Szobák megtekintése
            </a>
          </div>
        </div>

        <div className="hotel-hero__scroll-hint" aria-hidden="true">
          <span className="hotel-hero__scroll-line" />
          <span>Görgess le</span>
        </div>

      </div>
    </section>
  )
}
