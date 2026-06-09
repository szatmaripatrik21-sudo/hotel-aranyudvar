import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/* YYYY-MM-DD → „2026. 06. 14.” (magyar megjelenítés) */
function formatHu(value) {
  if (!value) return ''
  const [y, m, d] = value.split('-')
  if (!y || !m || !d) return ''
  return `${y}. ${m}. ${d}.`
}

/* Mai nap YYYY-MM-DD formátumban (min attribútumhoz) */
function today() {
  return new Date().toISOString().slice(0, 10)
}

/* Akadálymentes dátummező:
   - valódi <input type="date"> (natív naptár, billentyűzet, képernyőolvasó)
   - a látható réteg MINDIG magyar formátumot vagy „ÉÉÉÉ. HH. NN.” placeholdert mutat,
     soha nem „mm/dd/yyyy”-t. */
function DateField({ id, label, value, min, onChange, error, describedBy }) {
  const display = formatHu(value)
  return (
    <div className={`hotel-booking__field${error ? ' hotel-booking__field--error' : ''}`}>
      <label className="hotel-booking__label" htmlFor={id}>{label}</label>
      <div className="hotel-booking__date">
        <span
          className={`hotel-booking__date-display${display ? '' : ' hotel-booking__date-display--placeholder'}`}
          aria-hidden="true"
        >
          {display || 'ÉÉÉÉ. HH. NN.'}
        </span>
        <input
          id={id}
          type="date"
          className="hotel-booking__date-input"
          value={value}
          min={min}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
        />
      </div>
    </div>
  )
}

export default function BookingBar() {
  const prefersReduced = useReducedMotion()
  const uid = useId()
  const ids = {
    checkin:  `${uid}-checkin`,
    checkout: `${uid}-checkout`,
    guests:   `${uid}-guests`,
    rooms:    `${uid}-rooms`,
    error:    `${uid}-error`,
  }

  const [checkin, setCheckin]     = useState('')
  const [checkout, setCheckout]   = useState('')
  const [guests, setGuests]       = useState('2')
  const [roomCount, setRoomCount] = useState('1')
  const [promo, setPromo]         = useState('')
  const [error, setError]         = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!checkin || !checkout) {
      setError('Kérjük, add meg az érkezés és a távozás dátumát.')
      return
    }
    if (checkout <= checkin) {
      setError('A távozás dátuma legyen későbbi, mint az érkezésé.')
      return
    }
    setError('')

    // Backend nélkül tiszta, megosztható URL-t építünk query paraméterekkel.
    // TODO: Cseréld le a valódi foglalási rendszer / motor URL-jére.
    const params = new URLSearchParams({ checkin, checkout, guests, rooms: roomCount, ...(promo && { promo }) })
    window.location.href = `/foglalas?${params.toString()}`
  }

  return (
    <section id="booking" className="hotel-section hotel-booking" aria-label="Szabad szobák keresése">
      <div className="hotel-section__inner">
        <motion.div
          className="hotel-booking__lead"
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <span className="hotel-booking__eyebrow">Foglalás</span>
          <h2 className="hotel-booking__heading">Nézd meg a szabad szobákat.</h2>
        </motion.div>

        <motion.form
          className="hotel-booking__card"
          onSubmit={handleSubmit}
          noValidate
          aria-describedby={error ? ids.error : undefined}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
        >
          <div className="hotel-booking__fields">
            <DateField
              id={ids.checkin}
              label="Érkezés"
              value={checkin}
              min={today()}
              onChange={(v) => { setCheckin(v); if (error) setError('') }}
              error={!!error && !checkin}
              describedBy={error ? ids.error : undefined}
            />
            <DateField
              id={ids.checkout}
              label="Távozás"
              value={checkout}
              min={checkin || today()}
              onChange={(v) => { setCheckout(v); if (error) setError('') }}
              error={!!error && (!checkout || (!!checkin && checkout <= checkin))}
              describedBy={error ? ids.error : undefined}
            />
            <div className="hotel-booking__field">
              <label className="hotel-booking__label" htmlFor={ids.guests}>Vendégek</label>
              <div className="hotel-booking__select-wrap">
                <select
                  id={ids.guests}
                  className="hotel-booking__select"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                >
                  <option value="1">1 vendég</option>
                  <option value="2">2 vendég</option>
                  <option value="3">3 vendég</option>
                  <option value="4">4 vendég</option>
                </select>
                <span className="hotel-booking__select-arrow" aria-hidden="true" />
              </div>
            </div>
            <div className="hotel-booking__field">
              <label className="hotel-booking__label" htmlFor={ids.rooms}>Szobák</label>
              <div className="hotel-booking__select-wrap">
                <select
                  id={ids.rooms}
                  className="hotel-booking__select"
                  value={roomCount}
                  onChange={(e) => setRoomCount(e.target.value)}
                >
                  <option value="1">1 szoba</option>
                  <option value="2">2 szoba</option>
                  <option value="3">3 szoba</option>
                </select>
                <span className="hotel-booking__select-arrow" aria-hidden="true" />
              </div>
            </div>
            <div className="hotel-booking__field">
              <label className="hotel-booking__label" htmlFor={`${uid}-promo`}>Promo kód</label>
              <input
                id={`${uid}-promo`}
                type="text"
                className="hotel-booking__promo-input"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="Opcionális"
                autoComplete="off"
              />
            </div>
          </div>
          <div className="hotel-booking__cta-wrap">
            <button className="hotel-booking__cta" type="submit">
              Szabad szobák keresése
            </button>
            <p className="hotel-booking__guarantee">
              Legjobb ár garancia közvetlen foglalás esetén.
            </p>
          </div>
        </motion.form>

        {/* Akadálymentes hibaüzenet — felolvasásra kerül változáskor */}
        {error && (
          <p id={ids.error} className="hotel-booking__error" role="alert">
            {error}
          </p>
        )}
      </div>
    </section>
  )
}
