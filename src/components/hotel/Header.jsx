import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './header.css'

const NAV_LINKS = [
  { href: '#rooms',    label: 'Szobák'          },
  { href: '#dining',   label: 'Étterem'         },
  { href: '#wellness', label: 'Wellness'         },
  { href: '#location', label: 'Elhelyezkedés'   },
  { href: '#gallery',  label: 'Galéria'         },
]

export default function Header() {
  const [pastHero, setPastHero] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sentinel = document.querySelector('#after-hero-sentinel')
    if (!sentinel) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        // isIntersecting is false in TWO cases: element above viewport (scrolled past)
        // AND element below viewport (not yet reached). We need only the first case.
        // boundingClientRect.top < 0 means "sentinel has exited the top of viewport"
        // which correctly means the user has scrolled fully past the hero.
        setPastHero(entry.boundingClientRect.top < 0)
      },
      { root: null, threshold: 0 }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false) }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header className={`hotel-header${pastHero ? ' hotel-header--scrolled' : ''}`}>
      <div className="hotel-header__inner">
        <a href="#" className="hotel-header__logo" aria-label="Kezdőlap">
          <span className="hotel-header__logo-mark" aria-hidden="true" />
        </a>

        <nav className="hotel-header__nav" aria-label="Főnavigáció">
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} className="hotel-header__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hotel-header__actions">
          <a href="#booking" className="hotel-header__book">Foglalás</a>
          <button
            className="hotel-header__toggle"
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Menü bezárása' : 'Menü megnyitása'}
            aria-expanded={menuOpen}
            aria-controls="hotel-mobile-nav"
          >
            <span className={`hotel-header__burger${menuOpen ? ' hotel-header__burger--open' : ''}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="hotel-mobile-nav"
            className="hotel-header__mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="hotel-header__mobile-link"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#booking"
              className="hotel-header__mobile-book"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              Foglalás
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
