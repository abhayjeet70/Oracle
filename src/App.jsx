import { useState } from 'react'
import StudentJourney from './components/StudentJourney/StudentJourney'

/* ---- Content: edit here. Replace placeholder entries with real photos/videos (put files in /public). ---- */
const PHONES = ['8305455225', '6263281035']
const WA = '918305455225'
const ADDRESS = 'LM-2A2B, A-Block, Mansarovar Complex, Near Rani Kamlapati Railway Station, Shivaji Nagar, Bhopal, Madhya Pradesh, India'

const FOUNDERS = [
  { name: 'Founder Name', role: 'Founder & Lead Counsellor', photo: '', bio: 'Add the founder introduction here — background, years in medical admission counselling and the promise to every student.' },
  { name: 'Co-Founder Name', role: 'Co-Founder · Admissions Strategy', photo: '', bio: 'Add introduction here — expertise in state counselling, deemed universities and MBBS abroad.' },
]
const TEAM_APPROACH = ['Score & eligibility analysis', 'Budget-aware college shortlist', 'Round-by-round counselling support', 'Documentation till reporting day']

const STORIES = [
  { name: 'Student Name', college: 'College Name, State', course: 'MBBS', detail: 'NEET score · AIR', photo: '', quote: 'Add the student’s experience here.' },
  { name: 'Student Name', college: 'College Name, State', course: 'BDS', detail: 'NEET score · AIR', photo: '', quote: 'Add the student’s experience here.' },
  { name: 'Student Name', college: 'University Name, Country', course: 'MBBS Abroad', detail: 'NEET qualified', photo: '', quote: 'Add the student’s experience here.' },
  { name: 'Student Name', college: 'College Name, State', course: 'MD / MS', detail: 'NEET PG rank', photo: '', quote: 'Add the student’s experience here.' },
]
const VIDEOS = [
  { title: 'My counselling journey', who: 'Student', src: '', poster: '' },
  { title: 'Joining my medical college', who: 'Student', src: '', poster: '' },
  { title: 'Why we trusted Oracle', who: 'Parent', src: '', poster: '' },
]
const UG = [['MBBS', 'Bachelor of Medicine & Surgery'], ['BDS', 'Bachelor of Dental Surgery'], ['BAMS', 'Ayurvedic Medicine & Surgery'], ['BHMS', 'Homoeopathic Medicine & Surgery'], ['BUMS', 'Unani Medicine & Surgery'], ['BNYS', 'Naturopathy & Yogic Sciences']]
const PG = [['MD', 'Doctor of Medicine'], ['MS', 'Master of Surgery'], ['MD/MS Ayurveda', 'Postgraduate Ayurveda'], ['Other PG', 'Other applicable postgraduate medical courses']]
const CATEGORIES = ['Government Medical Colleges', 'Private Medical Colleges', 'Management Quota', 'NRI Quota', 'Deemed Universities', 'Abroad Medical Colleges']
const COLLEGES = [
  { name: 'College Name', state: 'Madhya Pradesh', city: 'Bhopal', logo: '', image: '' },
  { name: 'College Name', state: 'Madhya Pradesh', city: 'Indore', logo: '', image: '' },
  { name: 'College Name', state: 'Maharashtra', city: 'Pune', logo: '', image: '' },
  { name: 'University Name', state: 'Abroad', city: 'Country', logo: '', image: '' },
]
const SERVICES = ['NEET UG Admission Counselling', 'NEET PG Admission Guidance', 'Medical College Selection', 'MBBS Admission in India', 'MBBS Abroad Guidance', 'Management & NRI Quota Guidance', 'State Counselling Assistance', 'Documentation Assistance', 'Scholarship Guidance', 'Post-Admission Support']
const STATES = ['Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Uttar Pradesh', 'Chhattisgarh', 'Gujarat', 'Karnataka', 'Any State (All India)', 'Abroad']

const initials = (s) => s.split(' ').map((w) => w[0]).join('').slice(0, 2)
const Photo = ({ src, label, className = '' }) =>
  src ? <img className={'photo ' + className} src={src} alt={label} loading="lazy" /> : <div className={'photo photo-ph ' + className} aria-label={label}>{initials(label)}</div>

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [['#founders', 'Founders'], ['#stories', 'Success Stories'], ['#about', 'About'], ['#courses', 'Courses'], ['#colleges', 'Colleges'], ['#services', 'Services']]
  return (
    <header className="nav">
      <a href="#top" className="brand"><span className="brand-mark">O</span>Oracle <em>Medical Advisory</em></a>
      <button className="nav-toggle" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
      <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        {links.map(([h, l]) => <a key={h} href={h}>{l}</a>)}
        <a className="btn btn-sm" href="#contact">Enquire Now</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Medical Admission Counselling · Bhopal</p>
        <h1>The right medical seat, <span>chosen with care.</span></h1>
        <p className="lead">NEET UG & PG counselling for MBBS, BDS, AYUSH and MD/MS — across government, private, deemed and abroad colleges. Guided by your score, budget and goals.</p>
        <div className="hero-cta">
          <a className="btn btn-gold" href="#contact">Book Free Counselling</a>
          <a className="btn btn-ghost" href="#journey">See the journey ↓</a>
        </div>
      </div>
      <div className="hero-3d" aria-hidden="true">
        <div className="stack">
          <div className="card c1"><small>NEET UG</small><b>Score analysis</b><i style={{ '--w': '82%' }} /></div>
          <div className="card c2"><small>Shortlist</small><b>Govt · Private · Deemed</b><i style={{ '--w': '64%' }} /></div>
          <div className="card c3"><small>Status</small><b>Seat Allotted ✓</b><i style={{ '--w': '100%' }} /></div>
        </div>
      </div>
    </section>
  )
}

const Section = ({ id, eyebrow, title, children, dark }) => (
  <section id={id} className={'section' + (dark ? ' dark' : '')}>
    <div className="wrap">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2">{title}</h2>
      {children}
    </div>
  </section>
)

function Enquiry() {
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const msg = `New enquiry — Oracle Medical Advisory%0A` + Object.entries(f).map(([k, v]) => `${k}: ${encodeURIComponent(v)}`).join('%0A')
    window.open(`https://wa.me/${WA}?text=${msg}`, '_blank', 'noopener')
    setSent(true)
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>Student Name<input name="Student Name" required autoComplete="name" /></label>
      <label>Mobile Number<input name="Mobile" required type="tel" pattern="[0-9+ ]{10,14}" autoComplete="tel" /></label>
      <label>NEET Score<input name="NEET Score" type="number" min="0" max="800" /></label>
      <label>NEET AIR<input name="NEET AIR" type="number" min="1" /></label>
      <label>Category
        <select name="Category" defaultValue="General">{['General', 'OBC', 'SC', 'ST', 'EWS', 'NRI'].map((c) => <option key={c}>{c}</option>)}</select>
      </label>
      <label>Preferred Course
        <select name="Preferred Course">{[...UG, ...PG].map(([c]) => <option key={c}>{c}</option>)}</select>
      </label>
      <label className="full">Preferred State
        <select name="Preferred State">{STATES.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <button className="btn btn-gold full" type="submit">Send Enquiry on WhatsApp</button>
      {sent && <p className="full ok">WhatsApp opened with your details — just press send. Or call us directly.</p>}
    </form>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StudentJourney ctaHref="#contact" />

        <Section id="founders" eyebrow="The people behind Oracle" title="Founders & Counselling Team">
          <div className="grid-2">
            {FOUNDERS.map((f) => (
              <article key={f.role} className="founder">
                <Photo src={f.photo} label={f.name} className="founder-photo" />
                <div><h3>{f.name}</h3><p className="muted">{f.role}</p><p>{f.bio}</p></div>
              </article>
            ))}
          </div>
          <div className="approach">
            <h3>Our working approach</h3>
            <ol>{TEAM_APPROACH.map((a) => <li key={a}>{a}</li>)}</ol>
          </div>
        </Section>

        <Section id="stories" eyebrow="Real students · Real seats" title="Student Success Stories">
          <div className="grid-4">
            {STORIES.map((s, i) => (
              <article key={i} className="story">
                <Photo src={s.photo} label={s.name} className="story-photo" />
                <span className="tag">{s.course}</span>
                <h3>{s.name}</h3>
                <p className="muted">{s.college}</p>
                <p className="small">{s.detail}</p>
                <blockquote>“{s.quote}”</blockquote>
              </article>
            ))}
          </div>
        </Section>

        <Section id="videos" eyebrow="Hear it from them" title="Video Testimonials" dark>
          <div className="grid-3">
            {VIDEOS.map((v, i) => (
              <figure key={i} className="video">
                {v.src ? <video src={v.src} poster={v.poster} controls preload="none" playsInline /> : <div className="video-ph">▶<span>Video coming soon</span></div>}
                <figcaption><b>{v.title}</b> · {v.who}</figcaption>
              </figure>
            ))}
          </div>
        </Section>

        <Section id="about" eyebrow="About Oracle" title="Making the medical admission journey easier.">
          <div className="about">
            <p className="lead">Oracle Medical Advisory is a Bhopal-based medical admission counselling and consultancy organisation helping students explore medical education opportunities in India and abroad.</p>
            <p>We guide students in selecting suitable colleges and courses based on their NEET scores, budget, eligibility and preferences — then stay with them through counselling rounds, documentation and reporting.</p>
            <ul className="chips">{CATEGORIES.map((c) => <li key={c}>{c}</li>)}</ul>
            <p className="small muted">Admission options depend on eligibility, counselling rules and seat availability.</p>
          </div>
        </Section>

        <Section id="courses" eyebrow="What we guide for" title="Courses">
          <h3 className="sub">Undergraduate (UG)</h3>
          <div className="grid-3 courses">{UG.map(([c, d]) => <div key={c} className="course"><b>{c}</b><span>{d}</span></div>)}</div>
          <h3 className="sub">Postgraduate (PG)</h3>
          <div className="grid-4 courses">{PG.map(([c, d]) => <div key={c} className="course"><b>{c}</b><span>{d}</span></div>)}</div>
        </Section>

        <Section id="colleges" eyebrow="Where our students go" title="Colleges & Universities">
          <div className="grid-4">
            {COLLEGES.map((c, i) => (
              <article key={i} className="college">
                {c.image ? <img src={c.image} alt={c.name} loading="lazy" /> : <div className="college-img" />}
                <div className="college-body">
                  {c.logo ? <img className="logo" src={c.logo} alt="" /> : <span className="logo logo-ph">{initials(c.name)}</span>}
                  <div><b>{c.name}</b><p className="muted small">{c.city}, {c.state}</p></div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="services" eyebrow="End-to-end support" title="Our Services">
          <ol className="services">{SERVICES.map((s) => <li key={s}>{s}</li>)}</ol>
        </Section>

        <Section id="contact" eyebrow="Start today" title="Contact & Enquiry" dark>
          <div className="contact">
            <Enquiry />
            <div className="contact-info">
              <p><b>Office</b><br />{ADDRESS}</p>
              <p><b>Call</b><br />{PHONES.map((p) => <a key={p} href={`tel:+91${p}`}>+91 {p}</a>)}</p>
              <iframe title="Oracle Medical Advisory on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`} />
            </div>
          </div>
        </Section>
      </main>
      <footer className="footer">© {new Date().getFullYear()} Oracle Medical Advisory · Bhopal, Madhya Pradesh</footer>
      <a className="wa-float" href={`https://wa.me/${WA}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">💬</a>
    </>
  )
}
