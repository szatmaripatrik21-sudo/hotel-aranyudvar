const NAV_LINKS = [
  { href: '#rooms',    label: 'Szobák'        },
  { href: '#dining',   label: 'Étterem'       },
  { href: '#wellness', label: 'Wellness'       },
  { href: '#location', label: 'Elhelyezkedés' },
  { href: '#gallery',  label: 'Galéria'       },
  { href: '#booking',  label: 'Kapcsolat'     },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="footer" className="hotel-footer" aria-label="Oldal lábléce">
      <div className="hotel-footer__inner">
        <div className="hotel-footer__top">
          <div className="hotel-footer__logo-wrap">
            <a href="#" aria-label="Kezdőlap">
              <span className="hotel-footer__logo-mark" aria-hidden="true" />
            </a>
          </div>

          <nav className="hotel-footer__nav" aria-label="Lábléc navigáció">
            {NAV_LINKS.map(link => (
              <a key={link.href} href={link.href} className="hotel-footer__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hotel-footer__newsletter">
            <span className="hotel-footer__newsletter-label">Maradj naprakész</span>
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
          </div>
        </div>

        <div className="hotel-footer__bottom">
          <span className="hotel-footer__copy">
            &copy; {year}. Minden jog fenntartva.
          </span>
          {/* TODO: Cseréld le valódi /adatvedelem és /felhasznalasi-feltetelek oldalakra */}
          <nav className="hotel-footer__legal" aria-label="Jogi információk">
            <a href="#footer" onClick={e => e.preventDefault()} className="hotel-footer__legal-link">Adatvédelem</a>
            <a href="#footer" onClick={e => e.preventDefault()} className="hotel-footer__legal-link">Feltételek</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
