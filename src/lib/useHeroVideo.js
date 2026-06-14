import { useEffect, useState } from 'react'

/* Kapcsolat-tudatos döntés a hero-videó betöltéséről.

   Rossz hálózaton (Save-Data mód vagy 2g/slow-2g effektív sebesség) a
   ~3 MB-os videó letöltése helyett a poszter képet mutatjuk — a látogató
   azonnal lát egy teljes értékű hero-t, adatforgalom nélkül.

   A `Network Information API` még nem minden böngészőben elérhető; ha
   hiányzik, alapértelmezésként ENGEDÉLYEZZÜK a videót (a legtöbb eszköz
   gyors kapcsolaton van). A döntést egyszer hozzuk meg betöltéskor, és
   figyeljük a kapcsolat változását is.

   Visszatérési érték: `true` → töltsd be a videót, `false` → csak poszter. */
export function useHeroVideo() {
  const [allow, setAllow] = useState(true)

  useEffect(() => {
    const conn =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection

    if (!conn) return

    const decide = () => {
      const slow = /(^|-)2g$/.test(conn.effectiveType || '')
      setAllow(!(conn.saveData || slow))
    }

    decide()
    conn.addEventListener?.('change', decide)
    return () => conn.removeEventListener?.('change', decide)
  }, [])

  return allow
}
