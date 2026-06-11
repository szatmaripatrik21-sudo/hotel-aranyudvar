import { motion, useReducedMotion } from 'framer-motion'

const TIMELINE = [
  { time: '07:30', title: 'Reggeli az udvari kávézóban',     desc: 'Frissen sült péksütemény, kávé, egyszerű és nyugodt start.' },
  { time: '10:00', title: 'Séta a Kilenclyukú hídhoz',       desc: 'Tíz perc gyalog, és már ott vagy. A puszta reggelente csendes és végtelen.' },
  { time: '15:00', title: 'Érkezés és bejelentkezés',        desc: 'A szoba kész vár. Nincs sor, nincs rohanás.' },
  { time: '18:30', title: 'Vacsora a hotel éttermében',      desc: 'Az Udvarház Bistro este szezonális fogásokkal és nyugodt légkörrel vár.' },
  { time: '21:00', title: 'Csendes esti pihenés',            desc: 'Egy könyv, egy pohár bor, és semmi különösebb ok az indulásra.' },
]

const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export default function ExperiencesSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section id="experiences" className="hotel-section hotel-experiences" aria-label="Egy nap az Aranyudvarban">
      <div className="hotel-experiences__inner">
        <motion.div
          className="hotel-experiences__header"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hotel-experiences__kicker">Élménycsomagok</span>
          <h2 className="hotel-experiences__title">
            Egy nap az<br />Aranyudvarban.
          </h2>
        </motion.div>

        <motion.ol
          className="hotel-timeline"
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {TIMELINE.map((item) => (
            <motion.li key={item.time} className="hotel-timeline__item" variants={cardVariants}>
              <span className="hotel-timeline__time" aria-label={`${item.time} óra`}>{item.time}</span>
              <div className="hotel-timeline__connector" aria-hidden="true">
                <span className="hotel-timeline__dot" />
                <span className="hotel-timeline__line" />
              </div>
              <div className="hotel-timeline__body">
                <h3 className="hotel-timeline__title">{item.title}</h3>
                <p className="hotel-timeline__desc">{item.desc}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
