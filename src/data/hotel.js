export const hotel = {
  name:     'Hotel Aranyudvar',
  tagline:  'Hortobágy Boutique Hotel',
  location: 'Hortobágy, Hajdú-Bihar',

  phone:     '+36 52 792 186',
  phoneHref: '+3652792186',
  email:     'hello@hotelaranyudvar.hu',
  address:   '4071 Hortobágy, Petőfi tér 14.',

  checkin:      '15:00-tól',
  checkout:     '11:00-ig',
  reception:    '0–24',
  breakfast:    '7:00–10:30',
  parking:      'Ingyenes parkolás a szálloda előtt',
  pets:         'Kistestű kutyák előzetes egyeztetéssel',
  wifi:         'Ingyenes nagysebességű Wi-Fi',
  cancellation: 'Érkezés előtt 48 óráig díjmentesen módosítható',
}

export const heroTrustChips = [
  '4.8 vendégértékelés',
  '0–24 recepció',
  'Reggeli kérhető',
  'A Nemzeti Park kapujában',
]

export const directBenefits = [
  {
    title: 'Díjmentes módosítás 48 óráig',
    desc: 'Érkezés előtt 48 óráig bármilyen módosítás vagy lemondás díjmentes.',
  },
  {
    title: 'Reggeli kedvezmény',
    desc: 'Közvetlen foglalóinknak kedvezményes reggelivel tudunk kedveskedni.',
  },
  {
    title: 'Korai érkezés kérhető',
    desc: 'Kora reggeli érkezés esetén előre egyeztetünk — általában meg tudjuk oldani.',
  },
  {
    title: 'Személyes ajánlások',
    desc: 'A legjobb kávézóktól az esti sétáig szívesen segítünk eligazodni a negyedben.',
  },
]

export const rooms = [
  {
    id: 'classic',
    name: 'Klasszikus szoba',
    desc: 'Világos, csendes szoba pároknak vagy üzleti utazóknak. Meleg természetes fény, minőségi ágynemű és minden, ami egy kényelmes tartózkodáshoz kell.',
    specs: [
      { label: 'Méret',    value: '22 m²' },
      { label: 'Ágy',      value: 'Queen' },
      { label: 'Fürdő',    value: 'Zuhanyzós' },
      { label: 'Reggeli',  value: 'Opcióként' },
    ],
    priceFrom: '59 900 Ft-tól / éj',
    img: 'klasszikusszoba',
    featured: true,
  },
  {
    id: 'courtyard',
    name: 'Udvari szoba',
    desc: 'A belső udvarra néző, nyugodt szoba hosszabb pihenéshez. Lágyabb fény, King ágy és kávégép — mindennap másképp jó.',
    specs: [
      { label: 'Méret',     value: '28 m²' },
      { label: 'Ágy',       value: 'King' },
      { label: 'Kilátás',   value: 'Belső udvar' },
      { label: 'Kávégép',   value: 'Igen' },
    ],
    priceFrom: '72 900 Ft-tól / éj',
    img: 'udvariszoba',
    featured: false,
  },
  {
    id: 'suite',
    name: 'Signature Lakosztály',
    desc: 'Tágas lakosztály külön nappalival és prémium bekészítéssel. King ágy, kád és az a plusz tér, amiben igazán el lehet csendesedni.',
    specs: [
      { label: 'Méret',   value: '42 m²' },
      { label: 'Ágy',     value: 'King' },
      { label: 'Fürdő',   value: 'Kádas fürdőszoba' },
      { label: 'Nappali', value: 'Külön ülőrész' },
    ],
    priceFrom: '109 900 Ft-tól / éj',
    img: 'lakosztaly',
    featured: false,
  },
]

export const offers = [
  {
    id: 'weekend',
    kicker: 'Rövid pihenő',
    name: 'Hétvégi szállás',
    desc: 'Két éjszaka igazi kikapcsolódáshoz — reggeli mindkét reggel, és ha elérhető, késői kijelentkezés is.',
    bullets: ['2 éjszaka', 'Reggeli mindkét reggel', 'Késői kijelentkezés kérhető'],
    featured: false,
  },
  {
    id: 'escape',
    kicker: 'Hosszabb tartózkodás',
    name: 'Hosszabb menedék',
    desc: '4 éjszaka vagy több: kedvezményes ár, csendes szoba, rugalmas tempó. A városnézés ráér.',
    bullets: ['4+ éjszaka', 'Kedvezményes ár', 'Csendes szoba prioritással'],
    featured: true,
  },
  {
    id: 'early',
    kicker: 'Tervezz előre',
    name: 'Korai foglalás',
    desc: 'Foglalj időben, és biztosítsd a legjobb elérhető árat a számodra megfelelő szobában.',
    bullets: ['Garantált szobaválasztás', 'Legjobb elérhető ár', 'Díjmentes módosítás 48 óráig'],
    featured: false,
  },
]

export const guestProof = {
  score:       '4.8',
  scoreMax:    '5',
  reviewCount: '124',
  quotes: [
    {
      id: 'q1',
      quote: 'Csendes, tiszta és pont olyan nyugodt, mint amit a képek ígértek.',
      author: 'Nóra',
      source: 'Szeged',
    },
    {
      id: 'q2',
      quote: 'A bejelentkezés gyors volt, a szoba pedig meglepően tágas és világos, a puszta csendjével az ablak előtt.',
      author: 'Ádám',
      source: 'Pécs',
    },
    {
      id: 'q3',
      quote: 'Visszatérünk. A reggeli, az udvar és a személyzet figyelmessége különösen tetszett.',
      author: 'Veronika',
      source: 'Debrecen',
    },
  ],
}
