import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import StudentJourney from './components/StudentJourney/StudentJourney'

/* ---- Content: edit here. Replace placeholder entries with real photos/videos (put files in /public). ---- */
const PHONES = ['8305455225', '6263281035']
const WA = '918305455225'
const ADDRESS = 'LM-2A2B, A-Block, Mansarovar Complex, Near Rani Kamlapati Railway Station, Shivaji Nagar, Bhopal, Madhya Pradesh'

const FOUNDERS = [
  { name: 'Founder name', role: 'Founder and lead counsellor', photo: '', image: '/img/stethoscope.jpg', bio: 'Add the founder’s introduction: background, years in medical admission counselling, and what every family can expect from Oracle.' },
  { name: 'Co-founder name', role: 'Co-founder, admissions strategy', photo: '', image: '/img/film/campus-dusk.jpg', bio: 'Add the introduction: experience with state counselling, deemed universities and MBBS abroad.' },
]
const APPROACH = [
  ['Understand the score', 'We read your NEET score, rank, category and domicile against last year’s closing ranks.'],
  ['Shortlist with your budget', 'Government, private, deemed and abroad options that you can actually afford and reach.'],
  ['Stay through every round', 'Choice filling, round-by-round strategy and upgrades, until the seat is final.'],
  ['Finish the paperwork', 'Documents, verification and reporting, so nothing is missed on the day.'],
]
// campus: illustrative still from the journey film, shown until the student's own photo is added
const STORIES = [
  { name: 'Student name', college: 'College name, State', course: 'MBBS', detail: 'NEET score and AIR', photo: '', campus: ['/img/film/gate.jpg', 'A student walking through a college gate'], quote: 'Add the student’s own words about their admission.' },
  { name: 'Student name', college: 'College name, State', course: 'BDS', detail: 'NEET score and AIR', photo: '', campus: ['/img/film/library.jpg', 'A student handing documents to a librarian'], quote: 'Add the student’s own words about their admission.' },
  { name: 'Student name', college: 'University name, Country', course: 'MBBS abroad', detail: 'NEET qualified', photo: '', campus: ['/img/film/campus-dusk.jpg', 'A university campus at dusk'], quote: 'Add the student’s own words about their admission.' },
]
const VIDEOS = [
  { title: 'My counselling journey', who: 'Student', src: '', poster: '/img/film/counselling.jpg' },
  { title: 'Joining my medical college', who: 'Student', src: '', poster: '/img/film/steps.jpg' },
  { title: 'Why we trusted Oracle', who: 'Parent', src: '', poster: '/img/film/celebration.jpg' },
]
const UG = [['MBBS', 'Bachelor of Medicine and Bachelor of Surgery'], ['BDS', 'Bachelor of Dental Surgery'], ['BAMS', 'Ayurvedic Medicine and Surgery'], ['BHMS', 'Homoeopathic Medicine and Surgery'], ['BUMS', 'Unani Medicine and Surgery'], ['BNYS', 'Naturopathy and Yogic Sciences']]
const PG = [['MD', 'Doctor of Medicine'], ['MS', 'Master of Surgery'], ['MD/MS Ayurveda', 'Postgraduate Ayurveda'], ['Other PG courses', 'Other applicable postgraduate medical courses']]
const CATEGORIES = ['Government medical colleges', 'Private medical colleges', 'Management quota', 'NRI quota', 'Deemed universities', 'Medical colleges abroad']
const COLLEGES = [
  { name: 'All India Institute of Medical Sciences', city: 'Bhopal', state: 'Madhya Pradesh', image: '/img/aiims-bhopal.jpg' },
  { name: 'Medical College and Hospital', city: 'Kolkata', state: 'West Bengal', image: '/img/calcutta-mc2.jpg' },
  { name: 'Osmania Medical College', city: 'Hyderabad', state: 'Telangana', image: '/img/osmania.jpg' },
]
// Wikimedia Commons photos; licences require this credit line.
const CREDITS = [
  ['Medical College and Hospital, Kolkata', 'Pinakpani', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Main_building_of_Calcutta_Medical_College_and_Hospital_03.jpg'],
  ['AIIMS Bhopal', 'Suyash Dwivedi', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:AIIMS_Bhopal_Building_Front_(1).jpg'],
  ['Osmania Medical College', 'Mouryan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Main_building_of_Osmania_Medical_College.jpg'],
  ['Women medical students, BHU', 'Adam Jones', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Women_Medical_Students_-_Banaras_Hindu_University_-_Varanasi_-_Uttar_Pradesh_-_India_(12519240763).jpg'],
  ['Students in a JNU laboratory', 'Ambujmishra89', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Prof_Satish_Chandra_Garkoti_with_his_students_in_his_Plant_Ecology_Laboratory,_School_of_Environmental_Sciences,_Jawaharlal_Nehru_University,_New_Delhi,_India.jpg'],
  ['Science laboratory, St Aloysius College', 'St Aloysius College', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Postgraduate_science_laboratory_at_St_Aloysius_College,_Mangalore,_Karnataka,_India_(2017).jpg'],
  ['MBBS students, Father Muller Medical College (two photos)', 'Roseli1990', 'CC0', 'https://commons.wikimedia.org/wiki/File:MBBS_Students_of_Father_Muller_Medical_College_in_the_year_2012.jpg'],
  ['MBBS student exam', 'Zahidillyas', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:MBBS_Student_Exam.jpg'],
  ['Students at Avicenna Tajik State Medical University', 'WP LILIYA', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avinash_chacko_with_students_at_Avicenna_Tajik_state_medical_university_,Tajikistan.jpg'],
  ['White Coat Ceremony', 'Wake Tech Community College', 'CC0', 'https://commons.wikimedia.org/wiki/File:White_Coat_Ceremony-16.jpg'],
  ['Tbilisi State Medical University', 'US Embassy Tbilisi', 'Public domain', 'https://commons.wikimedia.org/wiki/File:US_Ambassador_Norland_at_Tbilisi_State_Medical_University,_2014.jpg'],
  ['Graduation, Nagasaki University', 'Masoud Akbari', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Medical_student_graduation_ceremony_in_Nagasaki_University_-_panoramio_(1).jpg'],
  ['A medical student performs eye examination', 'Sushil Dawka', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:A_medical_student_performs_eye_examination.jpg'],
  ['Student using laptop', 'techsrc2371', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Student_using_Laptop.jpg'],
  ['Stethoscope', 'Jacek Halicki', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:2023_Stetoskop.jpg'],
]
const SERVICES = [
  ['NEET UG admission counselling', 'All India Quota and state rounds, choice filling and upgrades.'],
  ['NEET PG admission guidance', 'MD, MS and diploma seats, including deemed and private institutes.'],
  ['Medical college selection', 'A shortlist built from your rank, budget and preferred states.'],
  ['MBBS admission in India', 'Government, private and deemed colleges across states.'],
  ['MBBS abroad guidance', 'NMC-compliant universities, fees, visas and travel.'],
  ['Management and NRI quota', 'Eligibility, documentation and fee structures explained clearly.'],
  ['State counselling assistance', 'Domicile rules, registration and state-specific deadlines.'],
  ['Documentation assistance', 'Certificates, verification and reporting checklists.'],
  ['Scholarship guidance', 'Scholarships and fee concessions you may qualify for.'],
  ['Post-admission support', 'Hostel, joining formalities and the first weeks at college.'],
]
const STATES = ['Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Uttar Pradesh', 'Chhattisgarh', 'Gujarat', 'Karnataka', 'Any state (All India)', 'Abroad']

const initials = (s) => s.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
const Photo = ({ src, label, className = '' }) =>
  src ? <img className={'photo ' + className} src={src} alt={label} loading="lazy" /> : <div className={'photo photo-ph ' + className} role="img" aria-label={`${label} (photo to be added)`}>{initials(label)}</div>

const PILLARS = [
  { t: 'Curriculum', d: 'We explain what each programme actually teaches, from anatomy labs to internships, so the course fits the student.', img: '/img/lab-aloysius.jpg' },
  { t: 'Inclusivity', d: 'Every category, every state, every budget. Reserved, NRI and management seats are counselled with the same care.', img: '/img/students-lab.jpg' },
  { t: 'Principles', d: 'Honest advice over easy promises. We show closing ranks and real fees, and say so when an option is out of reach.', img: '/img/students-bhu.jpg' },
  { t: 'Smooth process', d: 'One team from result day to reporting day: registration, choice filling, documents and joining.', img: '/img/stethoscope.jpg' },
]

// Word-by-word heading reveal; App's observer adds .in when it scrolls into view.
const Split = ({ text, as: T = 'h2', className = '' }) => (
  <T className={'ws ' + className} aria-label={text}>
    {text.split(' ').map((w, i) => <span key={i} aria-hidden="true" style={{ '--i': i }}><span>{w}</span></span>)}
  </T>
)

// Hero slideshow: medical students in India and abroad (Wikimedia Commons, credited in the footer).
const SLIDES = [
  { img: '/img/hero/india-batch.jpg', place: 'Mangaluru, India', label: 'MBBS batch, Father Muller Medical College', pos: '50% 35%' },
  { img: '/img/hero/lab-exam.jpg', place: 'Practical exams', label: 'Students in white coats at a lab examination', pos: '50% 50%' },
  { img: '/img/hero/tajikistan.jpg', place: 'Dushanbe, Tajikistan', label: 'Avicenna Tajik State Medical University', pos: '50% 70%' },
  { img: '/img/hero/white-coat.jpg', place: 'North Carolina, USA', label: 'A white coat ceremony', pos: '40% 40%' },
  { img: '/img/hero/japan.jpg', place: 'Nagasaki, Japan', label: 'Medical graduation day, Nagasaki University', pos: '50% 50%' },
  { img: '/img/hero/clinical.jpg', place: 'Clinical skills', label: 'A medical student practising an eye examination', pos: '50% 40%' },
]
const STRIP = [
  ['/img/hero/india-team.jpg', 'Team spirit, Mangaluru'], ['/img/hero/georgia.jpg', 'Tbilisi State Medical University, Georgia'],
  ['/img/students-bhu.jpg', 'First-year students, BHU Varanasi'], ['/img/hero/white-coat.jpg', 'White coat day, USA'],
  ['/img/students-lab.jpg', 'Research lab, JNU New Delhi'], ['/img/hero/tajikistan.jpg', 'Indian students, Tajikistan'],
  ['/img/hero/lab-exam.jpg', 'Practical examinations'], ['/img/hero/japan.jpg', 'Graduation, Nagasaki'],
]

function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), 5200)
    return () => clearTimeout(t)
  }, [i, paused])
  return (
    <section className="hero" id="top" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hero-slides" aria-hidden="true">
        {SLIDES.map((s, k) => (
          <img key={s.img} src={s.img} alt="" className={k === i ? 'on' : ''} style={{ objectPosition: s.pos }}
            fetchPriority={k === 0 ? 'high' : 'low'} loading={k === 0 ? 'eager' : 'lazy'} />
        ))}
      </div>
      <div className="hero-grade" aria-hidden="true" />

      <div className="hero-copy">
        <p className="hero-kicker reveal">NEET UG &amp; PG counselling · Bhopal</p>
        <Split as="h1" text="Your journey to a white coat starts here." />
        <p className="hero-lead reveal" style={{ '--d': '.55s' }}>Oracle Medical Advisory guides students from NEET result to their first day at a medical college: government, private and deemed seats in India, and NMC-recognised universities abroad.</p>
        <div className="hero-actions reveal" style={{ '--d': '.75s' }}>
          <a className="btn btn-primary" href="#contact">Book a free counselling session</a>
          <a className="btn btn-glass" href="#journey">See the journey ↓</a>
        </div>
        <ul className="hero-stats reveal" style={{ '--d': '.95s' }}>
          <li><b>UG + PG</b><span>MBBS, BDS, AYUSH, MD, MS</span></li>
          <li><b>India + abroad</b><span>State, All India and international</span></li>
          <li><b>Start to finish</b><span>Choice filling to reporting day</span></li>
        </ul>
      </div>

      <div className="hero-where reveal" style={{ '--d': '1.1s' }}>
        <p className="hero-where-now" key={i}><span>{SLIDES[i].place}</span><small>{SLIDES[i].label}</small></p>
        <div className="hero-dots" role="tablist" aria-label="Hero photos">
          {SLIDES.map((s, k) => (
            <button key={s.img} role="tab" aria-selected={k === i} aria-label={s.place} className={k === i ? 'on' : ''} onClick={() => setI(k)}><i /></button>
          ))}
        </div>
      </div>

      <div className="hero-strip" aria-label="Medical students around the world">
        <div className="hero-strip-track">
          {[...STRIP, ...STRIP].map(([src, cap], k) => (
            <figure key={k} aria-hidden={k >= STRIP.length}>
              <img src={src} alt={k < STRIP.length ? cap : ''} loading="lazy" />
              <figcaption>{cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section className="section pillars-sec" id="pillars">
      <div className="wrap">
        <Split text="What every admission at Oracle stands on" />
        <div className="pillars">
          {PILLARS.map((p, i) => (
            <article key={p.t} className="pillar reveal" style={{ '--d': i * 0.12 + 's' }}>
              <img src={p.img} alt="" loading="lazy" />
              <div><h3>{p.t}</h3><p>{p.d}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [['#founders', 'Founders'], ['#stories', 'Student stories'], ['#about', 'About'], ['#courses', 'Courses'], ['#colleges', 'Colleges'], ['#services', 'Services']]
  return (
    <header className="nav">
      <a href="#top" className="brand">
        <span className="brand-mark" aria-hidden="true">O</span>
        <span>Oracle<small>Medical Advisory</small></span>
      </a>
      <button className="nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav-links" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        {links.map(([h, l]) => <a key={h} href={h}>{l}</a>)}
        <a className="nav-cta" href="#contact">Enquire</a>
      </nav>
    </header>
  )
}

// Wikimedia Commons photos (credited below) for the scroll-driven strip under Student stories
const GALLERY = [
  ['/img/hero/india-batch.jpg', 'MBBS batch, Father Muller Medical College'], ['/img/students-bhu.jpg', 'Medical students, BHU Varanasi'],
  ['/img/hero/white-coat.jpg', 'White coat ceremony'], ['/img/hero/tajikistan.jpg', 'Indian students, Avicenna Tajik State Medical University'],
  ['/img/hero/lab-exam.jpg', 'Practical examination'], ['/img/hero/georgia.jpg', 'Tbilisi State Medical University'],
  ['/img/hero/clinical.jpg', 'Clinical skills practice'], ['/img/hero/japan.jpg', 'Graduation, Nagasaki University'],
  ['/img/hero/india-team.jpg', 'Medical students, Mangaluru'], ['/img/students-lab.jpg', 'Research lab, JNU New Delhi'],
]

const Section = ({ id, title, intro, children, tone = '', bleed }) => (
  <section id={id} className={'section ' + tone}>
    <div className="wrap split">
      <header className="section-head">
        <Split text={title} />
        {intro && <p>{intro}</p>}
      </header>
      {children && <div className="section-body">{children}</div>}
    </div>
    {bleed}
  </section>
)

function Enquiry() {
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const text = ['New enquiry for Oracle Medical Advisory', ...Object.entries(f).map(([k, v]) => `${k}: ${v || '-'}`)].join('\n')
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setSent(true)
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>Student name<input name="Student name" required autoComplete="name" /></label>
      <label>Mobile number<input name="Mobile" required type="tel" pattern="[0-9+ ]{10,14}" autoComplete="tel" /></label>
      <label>NEET score<input name="NEET score" type="number" min="0" max="800" /></label>
      <label>NEET AIR<input name="NEET AIR" type="number" min="1" /></label>
      <label>Category
        <select name="Category" defaultValue="General">{['General', 'OBC', 'SC', 'ST', 'EWS', 'NRI'].map((c) => <option key={c}>{c}</option>)}</select>
      </label>
      <label>Preferred course
        <select name="Preferred course">{[...UG, ...PG].map(([c]) => <option key={c}>{c}</option>)}</select>
      </label>
      <label className="full">Preferred state
        <select name="Preferred state">{STATES.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <button className="btn btn-primary full" type="submit">Send enquiry on WhatsApp</button>
      {sent && <p className="full form-ok" role="status">WhatsApp has opened with your details. Press send there to reach us.</p>}
    </form>
  )
}

export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.2 })
    document.querySelectorAll('.ws, .reveal').forEach((el) => io.observe(el))
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => io.disconnect()

    // scroll-scrubbed entrances: founder 1 opens out of the centre, founder 2 sweeps in sideways,
    // story photos open from the centre in turn, and the photo strip slides across
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const phone = innerWidth < 768, k = phone ? 0.35 : 1 // phones: less sideways travel, finished sooner
      const scrub = (trigger, start = 'top 92%', end = phone ? 'top 70%' : 'top 45%') => ({ trigger, start, end, scrub: 1 })
      const [first, second] = gsap.utils.toArray('.founder')
      if (first) gsap.fromTo(first.querySelector('.photo'), { scale: 0.35, clipPath: 'inset(50% 50% 50% 50%)', filter: 'blur(14px)' },
        { scale: 1, clipPath: 'inset(0% 0% 0% 0%)', filter: 'blur(0px)', ease: 'none', scrollTrigger: scrub(first) })
      if (second) gsap.fromTo(second.querySelector('.photo'), { xPercent: 140 * k, rotate: 8 * k, opacity: 0 },
        { xPercent: 0, rotate: 0, opacity: 1, ease: 'none', scrollTrigger: scrub(second) })
      gsap.utils.toArray('.founder > div').forEach((d, i) => gsap.fromTo(d, { x: (i ? -80 : 80) * k, opacity: 0 }, { x: 0, opacity: 1, ease: 'none', scrollTrigger: scrub(d, 'top 92%', phone ? 'top 75%' : 'top 60%') }))
      gsap.utils.toArray('.story').forEach((st, i) => gsap.fromTo(st.querySelector('.photo'),
        { clipPath: 'inset(50% 50% 50% 50%)', scale: 0.6, x: (i % 2 ? 1 : -1) * 120 * k },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, x: 0, ease: 'none', scrollTrigger: scrub(st) }))
      gsap.fromTo('.gallery-track', { xPercent: 0 }, { xPercent: -45, ease: 'none', scrollTrigger: { trigger: '.gallery', start: 'top bottom', end: 'bottom top', scrub: 1 } })
    })
    return () => { io.disconnect(); ctx.revert() }
  }, [])
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StudentJourney ctaHref="#contact" />
        <Pillars />

        <Section id="founders" title="The people behind Oracle" intro="Every family speaks directly with the founders and the counselling team, from the first call to the final round.">
          <div className="founders">
            {FOUNDERS.map((f) => (
              <article key={f.role} className="founder">
                <Photo src={f.photo || f.image} label={f.photo ? f.name : 'Photo to be replaced with ' + f.name} />
                <div>
                  <h3>{f.name}</h3>
                  <p className="role">{f.role}</p>
                  <p>{f.bio}</p>
                </div>
              </article>
            ))}
          </div>
          <h3 className="sub">How we work</h3>
          <ol className="approach">
            {APPROACH.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
          </ol>
        </Section>

        <Section id="stories" tone="tone-stone" title="Student stories" intro="Real students, the seats they secured, and what the process was like for them." bleed={
          <div className="gallery" aria-label="Medical students in India and abroad">
            <div className="gallery-track">
              {GALLERY.map(([src, alt], i) => <figure key={src} className={i % 2 ? 'low' : ''}><img src={src} alt={alt} loading="lazy" /><figcaption>{alt}</figcaption></figure>)}
            </div>
          </div>
        }>
          <div className="stories">
            {STORIES.map((s, i) => (
              <article key={i} className="story">
                <Photo src={s.photo || s.campus[0]} label={s.photo ? s.name : s.campus[1]} />
                <blockquote>{s.quote}</blockquote>
                <p className="story-who"><b>{s.name}</b>{s.course}, {s.college}</p>
                <p className="story-meta">{s.detail}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="videos" tone="tone-ink" title="In their own words" intro="Students and parents on counselling, admission and the first months at college." bleed={
          // the cards drift left to right; the set repeats so the loop has no gap (copies hidden from screen readers)
          <div className="videos reveal">
            <div className="videos-track">
              {[0, 1, 2, 3].flatMap((copy) => VIDEOS.map((v, i) => (
                <figure key={copy + '-' + i} className="video" style={{ '--i': copy * 3 + i }} aria-hidden={copy ? 'true' : undefined}>
                  {v.src
                    ? <video src={v.src} poster={v.poster} controls preload="none" playsInline tabIndex={copy ? -1 : undefined} />
                    : <div className="video-ph"><img src={v.poster} alt="" loading="lazy" /><span className="play" aria-hidden="true" /><small>Video coming soon</small></div>}
                  <figcaption><b>{v.title}</b>{v.who}</figcaption>
                </figure>
              )))}
            </div>
          </div>
        } />

        <Section id="about" title="About Oracle" intro="A medical admission counselling and consultancy practice based in Bhopal.">
          <div className="prose">
            <p className="lead">We help students explore medical education in India and abroad, and choose colleges and courses that fit their NEET score, budget, eligibility and preferences.</p>
            <p>Our aim is simple: make the admission journey easier through honest counselling, careful college selection and steady support until the student has joined.</p>
            <h3 className="sub">Admissions we guide</h3>
            <ul className="tick-list">{CATEGORIES.map((c) => <li key={c}>{c}</li>)}</ul>
            <p className="note">Admission options depend on eligibility, counselling rules and seat availability.</p>
          </div>
        </Section>

        <Section id="courses" tone="tone-stone" title="Courses" intro="Undergraduate and postgraduate programmes we counsel for.">
          <h3 className="sub first">Undergraduate</h3>
          <dl className="courses">{UG.map(([c, d]) => <div key={c}><dt>{c}</dt><dd>{d}</dd></div>)}</dl>
          <h3 className="sub">Postgraduate</h3>
          <dl className="courses">{PG.map(([c, d]) => <div key={c}><dt>{c}</dt><dd>{d}</dd></div>)}</dl>
        </Section>

        <Section id="colleges" title="Colleges and universities" intro="Some of the government, private and deemed medical colleges we guide students toward, in India and abroad.">
          <div className="colleges">
            {COLLEGES.map((c) => (
              <article key={c.name} className="college">
                <img src={c.image} alt={c.name} loading="lazy" />
                <div className="college-body"><b>{c.name}</b><small>{c.city}, {c.state}</small></div>
              </article>
            ))}
          </div>
          <p className="note">Admission options depend on eligibility, counselling rules and seat availability. Oracle Medical Advisory is not affiliated with the institutions shown.</p>
        </Section>

        <Section id="services" tone="tone-stone" title="Our services" intro="Support at every stage, from your NEET result to your first day at college.">
          <dl className="services">{SERVICES.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </Section>

        <Section id="contact" tone="tone-ink" title="Talk to a counsellor" intro="Share your NEET details and we will call you back with options that fit.">
          <div className="contact">
            <Enquiry />
            <div className="contact-info">
              <h3>Visit us</h3>
              <address>{ADDRESS}</address>
              <h3>Call</h3>
              {PHONES.map((p) => <a key={p} href={`tel:+91${p}`}>+91 {p.slice(0, 5)} {p.slice(5)}</a>)}
              <iframe title="Oracle Medical Advisory on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`} />
            </div>
          </div>
        </Section>
      </main>
      <footer className="footer">
        <div className="footer-row">
          <span>© {new Date().getFullYear()} Oracle Medical Advisory</span>
          <span>Bhopal, Madhya Pradesh</span>
        </div>
        <p className="made-by">Designed and developed by <a href="https://webnxt.co/" target="_blank" rel="noopener">WebNXT</a></p>
        <details className="credits">
          <summary>Photo credits</summary>
          <p>Photos from Wikimedia Commons: {CREDITS.map(([what, who, lic, url], i) => (
            <span key={url}>{i ? '; ' : ''}<a href={url} target="_blank" rel="noopener">{what}</a> by {who}, {lic}</span>
          ))}.</p>
        </details>
      </footer>
      <a className="wa-float" href={`https://wa.me/${WA}`} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" /></svg>
      </a>
    </>
  )
}
