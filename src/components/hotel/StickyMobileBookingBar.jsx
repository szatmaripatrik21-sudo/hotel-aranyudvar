import { useEffect, useState } from 'react'
import { hotel } from '../../data/hotel'
import { handleAnchorClick } from '../../lib/scrollToId'

/* Mobil sticky foglalási sáv.
   - Csak a hero után jelenik meg (hogy ne takarja a hero CTA-kat).
   - „Foglalás” mindig; „Hívás” csak ha van telefonszám az adatokban. */
export default function StickyMobileBookingBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const sentinel = document.querySelector('#after-hero-sentinel')
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.boundingClientRect.top < 0),
      { root: null, threshold: 0 }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  const hasPhone = Boolean(hotel.phoneHref)

  return (
    <div
      className={`hotel-mbar${visible ? ' hotel-mbar--visible' : ''}`}
      role="region"
      aria-label="Gyors foglalás"
      aria-hidden={visible ? undefined : 'true'}
    >
      {hasPhone && (
        <a className="hotel-mbar__btn hotel-mbar__btn--call" href={`tel:${hotel.phoneHref}`}>
          <span className="hotel-mbar__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </span>
          Hívás
        </a>
      )}
      <a
        className="hotel-mbar__btn hotel-mbar__btn--book"
        href="#booking"
        onClick={(e) => handleAnchorClick(e, 'booking')}
      >
        Foglalás
      </a>
    </div>
  )
}
