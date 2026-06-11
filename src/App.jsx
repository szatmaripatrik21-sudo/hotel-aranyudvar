import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import './components/hotel/sections.css'
import Header                from './components/hotel/Header'
import Footer                from './components/hotel/Footer'
import StickyMobileBookingBar from './components/hotel/StickyMobileBookingBar'
import Home                  from './pages/Home'
import Szobak                from './pages/Szobak'
import Foglalas              from './pages/Foglalas'
import Etterem               from './pages/Etterem'
import WellnessPage          from './pages/Wellness'
import Galeria               from './pages/Galeria'
import Elmenycsomagok        from './pages/Elmenycsomagok'
import Kapcsolat             from './pages/Kapcsolat'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Layout({ children }) {
  return (
    <>
      <Header />
      <main className="hotel-main">
        {children}
      </main>
      <Footer />
      <StickyMobileBookingBar />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/"               element={<Layout><Home /></Layout>} />
        <Route path="/szobak"         element={<Layout><Szobak /></Layout>} />
        <Route path="/foglalas"       element={<Layout><Foglalas /></Layout>} />
        <Route path="/etterem"        element={<Layout><Etterem /></Layout>} />
        <Route path="/wellness"       element={<Layout><WellnessPage /></Layout>} />
        <Route path="/galeria"        element={<Layout><Galeria /></Layout>} />
        <Route path="/elmenycsomagok" element={<Layout><Elmenycsomagok /></Layout>} />
        <Route path="/kapcsolat"      element={<Layout><Kapcsolat /></Layout>} />
      </Routes>
    </BrowserRouter>
  )
}
