import { useEffect, useState } from 'react'

// Booking / contact form
const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSe23TeqeGEXSjXZAUMiAUJDY6wQabWDJhkX-XmpU1KfUShIGw/viewform'
const EMAIL = 'justrelax0509@gmail.com'
// WhatsApp: country code + number, digits only
const WHATSAPP_NUMBER = '919205360409'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Just Relax, I'd like to book an appointment."
)}`

function LeafIcon() {
  return (
    <svg className="logo__leaf" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z" />
      <path d="M5 19c3-4 6-7 10-10" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42 2.52 0 4.88.98 6.66 2.76a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.42-9.42 9.42zm8.02-17.44A11.27 11.27 0 0 0 12.05.75C5.8.75.72 5.83.72 12.08c0 2 .52 3.95 1.52 5.66L.62 23.25l5.65-1.48a11.3 11.3 0 0 0 5.78 1.47h.01c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01z" />
    </svg>
  )
}

const img = (name) => `${import.meta.env.BASE_URL}images/${name}.jpg`

const services = [
  {
    img: 'massage',
    title: 'Full Body Massage',
    duration: '60 / 90 min',
    text: 'Warm aromatic oils and long, flowing strokes that release tension from head to toe.',
  },
  {
    img: 'aroma',
    title: 'Aromatherapy',
    duration: '60 min',
    text: 'Hand-picked essential oils blended to calm your mind and lift your mood.',
  },
  {
    img: 'hotstone',
    title: 'Hot Stone Therapy',
    duration: '75 min',
    text: 'Smooth heated basalt stones melt deep muscle knots and improve circulation.',
  },
  {
    img: 'bw-massage',
    title: 'Deep Tissue Massage',
    duration: '60 / 90 min',
    text: 'Firm, slow pressure that works into chronic tightness in the back, shoulders and legs.',
  },
  {
    img: 'headmassage',
    title: 'Head & Shoulder Massage',
    duration: '30 min',
    text: 'Focused pressure on the neck, shoulders and scalp to ease everyday stress.',
  },
  {
    img: 'towel',
    title: 'Foot Reflexology',
    duration: '45 min',
    text: 'Pressure-point massage on the feet and calves to relieve tiredness and help you unwind.',
  },
]

const moods = [
  {
    key: 'stressed',
    label: 'Stressed',
    pick: 'Aromatherapy',
    img: 'aroma',
    why: 'Calming essential oils and slow rhythms help quiet a busy mind.',
  },
  {
    key: 'sore',
    label: 'Sore muscles',
    pick: 'Hot Stone Therapy',
    img: 'hotstone',
    why: 'Deep, gentle heat loosens tight muscles better than pressure alone.',
  },
  {
    key: 'tired',
    label: 'Tired',
    pick: 'Full Body Massage',
    img: 'massage',
    why: 'A full-body session resets your energy and helps you sleep better.',
  },
  {
    key: 'back',
    label: 'Back pain',
    pick: 'Deep Tissue Massage',
    img: 'bw-massage',
    why: 'Firm, focused pressure releases deep knots in the back and shoulders.',
  },
  {
    key: 'tense',
    label: 'Neck tension',
    pick: 'Head & Shoulder Massage',
    img: 'headmassage',
    why: 'Targeted work on the neck and scalp eases screen-time tension.',
  },
]

const gallery = [
  { img: 'stones', cls: 'tall' },
  { img: 'towel', cls: '' },
  { img: 'sauna', cls: 'wide' },
  { img: 'bw-massage', cls: '' },
  { img: 'stones2', cls: '' },
  { img: 'diffuser', cls: '' },
]

const features = [
  { title: 'Natural Products', text: 'Gentle oils and products that care for your skin.' },
  { title: 'Trained Therapists', text: 'Skilled hands that understand your body.' },
  { title: 'Calm Ambience', text: 'Soft light, soft music, and no rush.' },
  { title: 'Hygiene First', text: 'Fresh linens and sanitized rooms every time.' },
]

// Fixed values so petals look natural but don't change on every render
const petals = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i * 1.3) % 12,
  duration: 12 + ((i * 7) % 10),
  size: 10 + ((i * 5) % 14),
}))

/* ---------- Hooks ---------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ---------- Components ---------- */

function BookButton({ children = 'Book Now', className = '' }) {
  return (
    <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className={`btn ${className}`}>
      {children}
    </a>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#home" className="logo" onClick={close}>
          <LeafIcon /> Just Relax
        </a>
        <button
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          <a href="#about" onClick={close}>About</a>
          <a href="#services" onClick={close}>Services</a>
          <a href="#ritual" onClick={close}>Find Your Ritual</a>
          <a href="#gallery" onClick={close}>Gallery</a>
          <a href="#contact" onClick={close}>Contact</a>
          <BookButton className="btn--small" />
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" style={{ backgroundImage: `url(${img('hero')})` }} />
      <div className="hero__overlay" />
      <div className="petals" aria-hidden="true">
        {petals.map((p, i) => (
          <span
            key={i}
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              animationDelay: `-${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="container hero__content">
        <div className="hero__card glass glass--dark">
          <p className="eyebrow">Spa & Wellness Sanctuary</p>
          <h1>
            Slow down.<br />
            <em>Just Relax.</em>
          </h1>
          <p className="hero__text">
            Step away from the noise. Soothing massages, warm stones and fragrant oils in a
            peaceful space made just for you.
          </p>
          <div className="hero__actions">
            <BookButton>Book an Appointment</BookButton>
            <a href="#services" className="btn btn--glass">Explore Services</a>
          </div>
        </div>

        <div className="hero__chips">
          <div className="chip glass glass--dark">Calm ambience</div>
          <div className="chip glass glass--dark">Natural oils</div>
          <div className="chip glass glass--dark">Expert hands</div>
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll down">
        <span />
      </a>
    </section>
  )
}

function Marquee() {
  const words = ['Massage', 'Aromatherapy', 'Hot Stones', 'Deep Tissue', 'Reflexology', 'Head Massage', 'Calm', 'Breathe']
  const row = [...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((w, i) => (
          <span key={i}>
            {w} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section about">
      <div className="bg-blob bg-blob--a" />
      <div className="bg-blob bg-blob--b" />
      <div className="container about__grid">
        <div className="about__visual reveal">
          <img src={img('about')} alt="Therapist giving a back massage" className="about__img about__img--main" loading="lazy" />
          <img src={img('diffuser')} alt="Reed diffuser, candles and towel" className="about__img about__img--small" loading="lazy" />
          <div className="about__badge glass">
            <strong>Pure</strong>
            <span>calm, every visit</span>
          </div>
        </div>
        <div className="reveal">
          <p className="eyebrow">About Us</p>
          <h2>Your escape from everyday stress</h2>
          <p>
            At <strong>Just Relax</strong>, we believe wellness should feel simple and
            personal. Every treatment is designed to help you unwind, recharge and leave
            feeling lighter than when you walked in.
          </p>
          <p>
            Whether you need relief from sore muscles or just an hour of quiet, our team is
            here to take care of you.
          </p>
          <div className="features">
            {features.map((f, i) => (
              <div key={f.title} className="feature glass">
                <span className="feature__icon">0{i + 1}</span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Our Services</p>
          <h2>Treatments to restore you</h2>
          <p className="section__sub">Choose a treatment, then book it through our quick form.</p>
        </div>
        <div className="cards">
          {services.map((s) => (
            <article key={s.title} className="card reveal">
              <img src={img(s.img)} alt={s.title} loading="lazy" />
              <div className="card__body glass glass--dark">
                <span className="card__time">{s.duration}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="card__link">
                  Book this →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function RitualFinder() {
  const [mood, setMood] = useState(moods[0])
  return (
    <section id="ritual" className="section ritual">
      <div className="ritual__bg" style={{ backgroundImage: `url(${img(mood.img)})` }} key={mood.key} />
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Find Your Ritual</p>
          <h2>How are you feeling today?</h2>
        </div>
        <div className="moods reveal">
          {moods.map((m) => (
            <button
              key={m.key}
              className={`mood glass ${mood.key === m.key ? 'is-active' : ''}`}
              onClick={() => setMood(m)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="ritual__result glass" key={mood.key + '-card'}>
          <img src={img(mood.img)} alt={mood.pick} />
          <div>
            <p className="eyebrow">We recommend</p>
            <h3>{mood.pick}</h3>
            <p>{mood.why}</p>
            <BookButton className="btn--small">Book {mood.pick}</BookButton>
          </div>
        </div>
      </div>
    </section>
  )
}

const BREATH_STEPS = [
  { label: 'Breathe in', cls: 'in' },
  { label: 'Hold', cls: 'hold' },
  { label: 'Breathe out', cls: 'out' },
]

function Breathe() {
  const [running, setRunning] = useState(false)
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!running) return
    setStep(0)
    const id = setInterval(() => setStep((s) => (s + 1) % BREATH_STEPS.length), 4000)
    return () => clearInterval(id)
  }, [running])

  const current = BREATH_STEPS[step]

  return (
    <section className="section breathe">
      <div className="bg-blob bg-blob--c" />
      <div className="bg-blob bg-blob--d" />
      <div className="container breathe__grid">
        <div className="reveal">
          <p className="eyebrow">Take a Moment</p>
          <h2>Relax right now, before you even arrive</h2>
          <p className="breathe__text">
            Try our one-minute breathing exercise. Follow the circle: breathe in for 4
            seconds, hold for 4, and breathe out for 4.
          </p>
          <button className="btn" onClick={() => setRunning(!running)}>
            {running ? 'Stop' : 'Start Breathing'}
          </button>
        </div>
        <div className="breathe__circle-wrap reveal">
          <div className={`breathe__circle glass ${running ? current.cls : ''}`}>
            <span>{running ? current.label : 'Ready?'}</span>
          </div>
          <div className="breathe__ring" />
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Gallery</p>
          <h2>A glimpse of calm</h2>
        </div>
        <div className="gallery__grid">
          {gallery.map((g) => (
            <figure key={g.img} className={`gallery__item reveal ${g.cls}`}>
              <img src={img(g.img)} alt="Spa ambience" loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact" style={{ backgroundImage: `url(${img('towel')})` }}>
      <div className="contact__overlay" />
      <div className="container">
        <div className="contact__box glass glass--dark reveal">
          <p className="eyebrow">Get In Touch</p>
          <h2>Ready to unwind?</h2>
          <p>Fill out our quick form and we'll get back to you to confirm your appointment.</p>
          <div className="contact__actions">
            <div className="contact__buttons">
              <BookButton className="btn--light">Contact Us</BookButton>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </div>
            <a href={`mailto:${EMAIL}`} className="contact__email"><MailIcon /> {EMAIL}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="logo">
          <LeafIcon /> Just Relax
        </a>
        <p>© {new Date().getFullYear()} Just Relax Spa. All rights reserved.</p>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
    </footer>
  )
}

function FloatingBook() {
  return (
    <a
      href={GOOGLE_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="float-book glass glass--dark"
      aria-label="Book an appointment"
    >
      Book Now
    </a>
  )
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="float-wa"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <RitualFinder />
        <Breathe />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingBook />
      <FloatingWhatsApp />
    </>
  )
}
