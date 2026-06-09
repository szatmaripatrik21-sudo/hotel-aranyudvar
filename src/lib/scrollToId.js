/* Akadálymentes, fejléc-tudatos görgetés egy szakaszhoz.
   A scroll-margin-top (CSS) gondoskodik a fix fejléc alóli eltolásról,
   így itt elég a natív scrollIntoView. Tiszteletben tartja a
   prefers-reduced-motion beállítást. */
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

/* Esemény-kezelő horgony linkekhez: megakadályozza az ugrást,
   simán görget, és frissíti a hash-t a megoszthatóságért. */
export function handleAnchorClick(e, id) {
  if (e) e.preventDefault()
  scrollToId(id)
  if (history.replaceState) history.replaceState(null, '', `#${id}`)
}
