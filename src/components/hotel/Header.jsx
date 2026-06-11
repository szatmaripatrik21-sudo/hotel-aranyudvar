import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { hotel } from '../../data/hotel'
import './header.css'

const NAV_LINKS = [
  { to: '/szobak',          label: 'Szobák'          },
  { to: '/wellness',        label: 'Wellness'         },
  { to: '/etterem',         label: 'Étterem'         },
  { to: '/elmenycsomagok',  label: 'Élménycsomagok'  },
  { to: '/galeria',         label: 'Galéria'         },
  { to: '/kapcsolat',       label: 'Kapcsolat'       },
]

export default function Header() {
  const [heroPassed, setHeroPassed] = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  // On home: observe sentinel. On other pages: always show scrolled header.
  // Avoid direct setState in effect body by using a derived value.
  const pastHero = !isHome || heroPassed

  useEffect(() => {
    if (!isHome) return
    const sentinel = document.querySelector('#after-hero-sentinel')
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => setHeroPassed(entry.boundingClientRect.top < 0),
      { root: null, threshold: 0 },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [isHome])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false) }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  function closeMenu() { setMenuOpen(false) }

  return (
    <header className={`hotel-header${pastHero ? ' hotel-header--scrolled' : ''}`}>
      <div className="hotel-header__inner">
        <Link
          to="/"
          className="hotel-header__logo"
          aria-label={`${hotel.name} — kezdőlap`}
          onClick={closeMenu}
        >
          <span className="hotel-header__logo-mark" aria-hidden="true" />
          <span className="hotel-header__wordmark">
            <span className="hotel-header__wordmark-name">{hotel.name}</span>
            <span className="hotel-header__wordmark-sub">{hotel.tagline}</span>
          </span>
        </Link>

        <nav className="hotel-header__nav" aria-label="Főnavigáció">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="hotel-header__link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hotel-header__actions">
          <Link to="/foglalas" className="hotel-header__book">
            Foglalás
          </Link>
          <button
            className="hotel-header__toggle"
            onClick={() => setMenuOpen((o) => !o)}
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
              <motion.div
                key={link.to}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to={link.to} className="hotel-header__mobile-link" onClick={closeMenu}>
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to="/foglalas" className="hotel-header__mobile-book" onClick={closeMenu}>
                Foglalás
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
