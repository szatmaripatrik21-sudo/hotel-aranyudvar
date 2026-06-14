import { motion, useReducedMotion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { rooms } from '../../data/hotel'
import RoomCard from './RoomCard'
import klasszikusszoba from '../../assets/klasszikusszoba.webp'
import udvariszoba from '../../assets/udvariszoba.webp'
import lakosztaly from '../../assets/lakosztaly.jpg'

const EASE = [0.22, 1, 0.36, 1]

/* Adatkulcs → importált kép. Új szobánál itt add hozzá a párosítást. */
const IMAGES = {
  klasszikusszoba,
  udvariszoba,
  lakosztaly,
}

export default function RoomsSection() {
  const prefersReduced = useReducedMotion()
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <section id="rooms" className="hotel-section hotel-rooms" aria-label="Szobák és lakosztályok">
      <div className="hotel-rooms__inner">
        <motion.div
          className="hotel-rooms__header"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div>
            <span className="hotel-rooms__tag">Szobák és Lakosztályok</span>
            <h2 className="hotel-rooms__title">Szoba, amely az igényeidhez igazodik.</h2>
          </div>
          {isHome && (
            <Link to="/szobak" className="hotel-rooms__see-all">
              Minden szoba →
            </Link>
          )}
        </motion.div>

        <motion.div
          className="hotel-rooms__grid"
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          transition={{ staggerChildren: 0.12 }}
        >
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} img={IMAGES[room.img]} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
