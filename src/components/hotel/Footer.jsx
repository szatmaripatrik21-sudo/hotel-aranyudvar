import { Link } from 'react-router-dom'
import { hotel } from '../../data/hotel'

const NAV_LINKS = [
  { to: '/szobak',          label: 'Szobák'          },
  { to: '/wellness',        label: 'Wellness'         },
  { to: '/etterem',         label: 'Étterem'         },
  { to: '/elmenycsomagok',  label: 'Élménycsomagok'  },
  { to: '/galeria',         label: 'Galéria'         },
  { to: '/kapcsolat',       label: 'Kapcsolat'       },
  { to: '/foglalas',        label: 'Foglalás'         },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="footer" className="hotel-footer" aria-label="Oldal lábléce">
      <div className="hotel-footer__inner">
        <div className="hotel-footer__top">

          <div className="hotel-footer__brand">
            <Link to="/" aria-label="Kezdőlap" className="hotel-footer__logo-link">
              <span className="hotel-footer__logo-mark" aria-hidden="true" />
              <span className="hotel-footer__wordmark">
                <span className="hotel-footer__wordmark-name">{hotel.name}</span>
                <span className="hotel-footer__wordmark-sub">{hotel.tagline}</span>
              </span>
            </Link>
            <address className="hotel-footer__address">
              <p>{hotel.address}</p>
              <p>
                <a href={`tel:${hotel.phoneHref}`} className="hotel-footer__contact-link">{hotel.phone}</a>
              </p>
              <p>
                <a href={`mailto:${hotel.email}`} className="hotel-footer__contact-link">{hotel.email}</a>
              </p>
            </address>
          </div>

          <nav className="hotel-footer__nav" aria-label="Lábléc navigáció">
            {NAV_LINKS.map(link => (
              <Link key={link.to} to={link.to} className="hotel-footer__link">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hotel-footer__newsletter">
            <span className="hotel-footer__newsletter-label">Hírek és ajánlatok</span>
            <div className="hotel-footer__newsletter-row">
              <input
                type="email"
                className="hotel-footer__email-input"
                placeholder="E-mail cím"
                aria-label="E-mail cím a hírlevelekhez"
                autoComplete="email"
              />
              <button
                type="button"
                className="hotel-footer__email-btn"
                aria-label="Feliratkozás a hírlevélre"
                onClick={e => e.preventDefault()}
              >
                Feliratkozás
              </button>
            </div>
            <p className="hotel-footer__newsletter-note">
              Minden közleménynél leiratkozási lehetőséggel.
            </p>
          </div>

        </div>

        <div className="hotel-footer__bottom">
          <span className="hotel-footer__copy">
            &copy; {year} Hotel Aranyudvar. Demo weboldal.
          </span>
          <nav className="hotel-footer__legal" aria-label="Jogi információk">
            <a href="#footer" onClick={e => e.preventDefault()} className="hotel-footer__legal-link">Adatkezelés</a>
            <a href="#footer" onClick={e => e.preventDefault()} className="hotel-footer__legal-link">ÁSZF</a>
            <a href="#footer" onClick={e => e.preventDefault()} className="hotel-footer__legal-link">Sütibeállítások</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
