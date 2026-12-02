import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { buildJourney } from './journeyTimeline'
import './StudentJourney.css'

gsap.registerPlugin(ScrollTrigger)

// One photograph per step (Wikimedia Commons, credited in the site footer).
const SCENES = [
  { img: '/img/students-bhu.jpg', pos: '50% 30%', alt: 'Medical students in white coats walking to class with backpacks' },
  { img: '/img/students-lab.jpg', pos: '50% 35%', alt: 'A professor seated with his students in a university laboratory' },
  { img: '/img/hero/lab-exam.jpg', pos: '50% 50%', alt: 'Students in white coats writing a practical examination' },
  { img: '/img/hero/registration.jpg', pos: '60% 40%', alt: 'A student completing an application on a laptop' },
  { img: '/img/hero/white-coat.jpg', pos: '35% 40%', alt: 'A student receiving her white coat at a ceremony' },
  { img: '/img/hero/india-batch.jpg', pos: '50% 40%', alt: 'A batch of medical students celebrating outside their college' },
]
const STEPS = ['Arrival', 'Counselling', 'Documents', 'Registration', 'Admission', 'Campus']
const CAPTIONS = [
  ['Every great journey begins with a decision.', 'Your future starts with the right guidance.'],
  ['Find your direction.', 'Explore your interests, discover your opportunities and choose the right academic path.'],
  ['Every detail matters.', 'Complete your documentation and get your application verified.'],
  ['One step closer.', 'Complete your registration and officially submit your application.'],
  ['Your hard work. Your achievement.', 'Your admission journey reaches its most exciting milestone.'],
  ['Welcome to campus.', 'Up the steps and through the doors of your medical college.'],
]
const FIELDS = [['Student name', 'Aarav Sharma'], ['NEET score', '642'], ['Category', 'General'], ['Preferred course', 'MBBS'], ['Preferred state', 'Madhya Pradesh']]
const DOCS = ['Class 10 marksheet', 'Class 12 marksheet', 'NEET scorecard', 'Aadhaar card', 'Passport photographs']

export default function StudentJourney({ ctaHref = '#contact' }) {
  const section = useRef(null)

  useLayoutEffect(() => {
    const el = section.current
    const q = gsap.utils.selector(el)
    const { tl, steps } = buildJourney(q)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tl.progress(1).pause()
      el.classList.add('j--static')
      return () => tl.kill()
    }
    const rail = q('.j-rail li')
    tl.eventCallback('onUpdate', () => {
      const t = tl.time()
      rail.forEach((li, i) => li.classList.toggle('on', t >= steps[i] && (i === 5 || t < steps[i + 1])))
    })
    const st = ScrollTrigger.create({
      animation: tl,
      trigger: el,
      start: 'top top',
      end: () => '+=' + innerHeight * (innerWidth < 768 ? 5 : 7),
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true,
    })
    if (import.meta.env.DEV) window.__journeyST = st // lets screenshot scripts skip the scrub easing
    return () => { st.kill(); tl.kill() }
  }, [])

  return (
    <section className="j" ref={section} id="journey" aria-label="The journey to your future">
      <div className="j-stage">
        {SCENES.map((s, i) => (
          <figure key={s.img} className={`j-scene j-scene-${i + 1}`}>
            <img src={s.img} alt={s.alt} style={{ objectPosition: s.pos }} loading={i ? 'lazy' : 'eager'} decoding="async" />
          </figure>
        ))}
        <div className="j-grain" aria-hidden="true" />
        <div className="j-veil" />

        <div className="j-caps">
          {CAPTIONS.map(([h, s], i) => (
            <div key={h} className={`j-cap j-cap-${i + 1}`}>
              <p className="j-step"><span>{String(i + 1).padStart(2, '0')}</span> {STEPS[i]}</p>
              <h2>{h}</h2>
              <p>{s}</p>
            </div>
          ))}
        </div>

        {/* step overlays */}
        <div className="j-ov j-courses">
          <p className="j-ov-title">Programmes matched to a 642 NEET score</p>
          {[['MBBS', 'Medicine and Surgery'], ['BDS', 'Dental Surgery'], ['BAMS', 'Ayurvedic Medicine'], ['BHMS', 'Homoeopathic Medicine']].map(([c, d], i) => (
            <div key={c} className={'j-course' + (i === 0 ? ' is-pick' : '')}><b>{c}</b><span>{d}</span></div>
          ))}
        </div>

        <div className="j-ov j-docs">
          <p className="j-ov-title">Document verification</p>
          <div className="j-doc-grid">
            {DOCS.map((d) => (
              <div key={d} className="j-doc"><span className="j-doc-lines" /><b>{d}</b><span className="j-doc-check">✓</span></div>
            ))}
          </div>
          <div className="j-stamp">Verified</div>
        </div>

        <div className="j-ov j-form">
          <p className="j-ov-title">Admission application</p>
          {FIELDS.map(([l, v]) => (
            <div key={l} className="j-field"><label>{l}</label><span>{v}<i /></span></div>
          ))}
          <div className="j-submit">Submit application</div>
          <div className="j-success">
            <span className="j-tick">✓</span>
            <b>Application submitted</b>
            <small>Application ID</small>
            <strong>OMA-2026-04817</strong>
          </div>
        </div>

        <div className="j-ov j-toast"><span className="j-tick">✓</span><div><b>Admission confirmed</b><small>Your allotment letter is ready</small></div></div>
        {/* sparks sit behind the letter so they frame it rather than cover it */}
        <div className="j-sparks" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--x': (i * 37) % 100 + '%', '--h': (i * 53) % 360 }} />)}</div>
        <div className="j-ov j-letter">
          <small>Letter of admission</small>
          <h3>Congratulations, Aarav</h3>
          <p>We are pleased to confirm your admission to the MBBS programme for the 2026–27 session.</p>
          <div className="j-letter-foot"><em>Admissions Office</em><span className="j-seal" /></div>
        </div>

        <div className="j-final">
          <h2>Your future starts here.</h2>
          <p>From your first enquiry to your first day on campus, we’re with you at every step.</p>
          <a className="btn btn-primary" href={ctaHref}>Start your admission journey</a>
        </div>

        <ol className="j-rail" aria-hidden="true">
          {STEPS.map((s, i) => <li key={s} className={i === 0 ? 'on' : ''}>{s}</li>)}
        </ol>
      </div>
    </section>
  )
}
