import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { buildJourney } from './journeyTimeline'
import { Person, LOOKS } from './Person'
import { Defs, GroundBack, GroundFront, MidLayer, FarLayer, Clouds, ForeLayer, WORLD } from './Campus'
import './StudentJourney.css'

gsap.registerPlugin(ScrollTrigger)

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

// Parallax layers: factor = how fast the layer moves relative to the walkway; width in stage units.
export const LAYERS = [
  { key: 'clouds', f: 0.12, w: 4400, C: Clouds },
  { key: 'far', f: 0.35, w: 6000, C: FarLayer },
  { key: 'mid', f: 0.7, w: WORLD, C: MidLayer },
  { key: 'ground', f: 1, w: WORLD, C: null },
  { key: 'fore', f: 1.3, w: 13200, C: ForeLayer },
]

const CAST = [
  { id: 'peerB', look: LOOKS.peer2, x: 1750, dir: -1, s: 1.02 },
  { id: 'peerA', look: LOOKS.peer1, x: 1000, s: 1.02, prop: 'books', pose: 'hold' },
  { id: 'counsellor', look: LOOKS.counsellor, x: 2475, dir: -1, s: 1.08, prop: 'tablet', pose: 'hold' },
  { id: 'peerC', look: LOOKS.peer3, x: 2660, dir: -1, prop: 'book', pose: 'read' },
  { id: 'professor', look: LOOKS.professor, x: 3600, dir: -1, s: 1.1, prop: 'books', pose: 'hold' },
  { id: 'officer', look: LOOKS.officer, x: 4045, dir: -1, s: 1.05 },
  { id: 'peerD', look: LOOKS.peer4, x: 4330, s: 1 },
  { id: 'peerE', look: LOOKS.peer5, x: 4560, dir: -1, s: 1.02, prop: 'books', pose: 'hold' },
  { id: 'registrar', look: LOOKS.registrar, x: 5690, dir: -1, s: 1.08 },
  { id: 'doctor', look: LOOKS.doctor, x: 7300, dir: -1, s: 1.1 },
  { id: 'peerF', look: LOOKS.peer3, x: 6760, s: 1, prop: 'book', pose: 'read' },
  { id: 'peerG', look: LOOKS.peer1, x: 7440, dir: -1, s: 1.02 },
  { id: 'peerH', look: LOOKS.peer2, x: 8840, s: 1.02 },
  { id: 'aarav', look: LOOKS.aarav, x: 250, s: 1.16 },
]

export default function StudentJourney({ ctaHref = '#contact' }) {
  const section = useRef(null)

  useLayoutEffect(() => {
    const el = section.current
    const q = gsap.utils.selector(el)
    const stage = q('.j-stage')[0]
    const layers = LAYERS.map((l) => ({ ...l, node: q(`.j-layer-${l.key}`)[0] }))
    const { tl, steps, render } = buildJourney({ q, stage, layers })
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tl.progress(1).pause()
      render()
      el.classList.add('j--static')
      return () => tl.kill()
    }
    const rail = q('.j-rail li')
    tl.eventCallback('onUpdate', () => {
      render()
      const t = tl.time()
      rail.forEach((li, i) => li.classList.toggle('on', t >= steps[i] && (i === 5 || t < steps[i + 1])))
    })
    const st = ScrollTrigger.create({
      animation: tl,
      trigger: el,
      start: 'top top',
      end: () => '+=' + innerHeight * (innerWidth < 768 ? 6 : 8),
      pin: true,
      scrub: 0.9,
      invalidateOnRefresh: true,
      onRefresh: render,
    })
    if (import.meta.env.DEV) window.__journeyST = st // lets screenshot scripts skip the scrub easing
    return () => { st.kill(); tl.kill() }
  }, [])

  return (
    <section className="j" ref={section} id="journey" aria-label="The journey to your future: an illustrated walk through admission">
      <div className="j-stage">
        <div className="j-sun" aria-hidden="true" />
        {LAYERS.map(({ key, w, C }) => (
          <svg key={key} className={`j-layer j-layer-${key}`} viewBox={`0 0 ${w} 1000`} style={{ width: `calc(var(--stage-h) * ${w / 1000})` }} aria-hidden="true">
            {key === 'ground' ? (
              <>
                <Defs />
                <GroundBack />
                {CAST.map((c) => <Person key={c.id} {...c} />)}
                <GroundFront />
              </>
            ) : (
              <>{key === 'mid' && <Defs />}<C /></>
            )}
          </svg>
        ))}

        <div className="j-caps">
          {CAPTIONS.map(([h, s], i) => (
            <div key={h} className={`j-cap j-cap-${i + 1}`}>
              <p className="j-step"><span>{String(i + 1).padStart(2, '0')}</span> {STEPS[i]}</p>
              <h2>{h}</h2>
              <p>{s}</p>
            </div>
          ))}
        </div>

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
        <div className="j-sparks" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ '--x': (i * 37) % 100 + '%', '--c': ['#e63946', '#ffb703', '#2a9d8f', '#1f5fa8', '#ff6fa3'][i % 5] }} />)}</div>
        <div className="j-ov j-letter">
          <small>Letter of admission</small>
          <h3>Congratulations, Aarav</h3>
          <p>We are pleased to confirm your admission to the MBBS programme for the 2026–27 session.</p>
          <div className="j-letter-foot"><em>Admissions Office</em><span className="j-seal" /></div>
        </div>

        <div className="j-veil" />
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
