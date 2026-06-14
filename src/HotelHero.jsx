import { useEffect, useState } from 'react'
import DesktopCinematicHero      from './components/hotel/DesktopCinematicHero'
import MobileVideoSpotlightHero  from './components/hotel/MobileVideoSpotlightHero'

const MOBILE_QUERY = '(max-width: 767px)'

/**
 * HotelHero — responsive switcher.
 *
 * Mobile  (<768px): MobileVideoSpotlightHero — static spotlight hero,
 *                   native scroll, zero scroll-linked behaviour.
 * Desktop (≥768px): DesktopCinematicHero — scroll-linked expand driven by
 *                   native scrolling (sticky runway + useScroll), non-blocking.
 *
 * The unused variant is NOT mounted at all — no hidden listeners, no
 * offscreen videos, no dead logic running.
 */
export default function HotelHero() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches
  )

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const onChange = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return isMobile ? <MobileVideoSpotlightHero /> : <DesktopCinematicHero />
}
