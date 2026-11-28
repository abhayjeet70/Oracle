import { useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { World } from './World'
import { buildJourney, STEP_TIMES } from './journeyTimeline'
import './StudentJourney.css'

gsap.registerPlugin(ScrollTrigger)

const STEPS = ['Beginning', 'Counselling', 'Documents', 'Registration', 'Admission', 'Campus']
const CAPTIONS = [
  ['Find your direction.', 'Explore your interests, discover your opportunities and choose the right academic path.'],
  ['Every detail matters.', 'Complete your documentation and get your application verified.'],
  ['One step closer.', 'Complete your registration and officially submit your application.'],
  ['Your hard work. Your achievement.', 'Your admission journey reaches its most exciting milestone.'],
  ['Welcome to campus.', 'The gates open on the place you worked so hard to reach.'],
]
const FIELDS = [['Student name', 'Aarav Sharma'], ['NEET score', '642'], ['Category', 'General'], ['Preferred course', 'MBBS'], ['Preferred state', 'Madhya Pradesh']]
const DOCS = ['Class 10 marksheet', 'Class 12 marksheet', 'NEET scorecard', 'Aadhaar card', 'Passport photographs']

function Director({ section }) {
  const { camera } = useThree()
  const target = useMemo(() => new Vector3(13, 1, -2), [])
  const sun = useRef()

  useFrame(() => {
    camera.lookAt(target)
    const l = sun.current
    l.position.set(target.x + 7, 12, target.z + 9)
    l.target.position.copy(target)
    l.target.updateMatrixWorld()
  })

  useLayoutEffect(() => {
    const el = section.current
    const q = gsap.utils.selector(el)
    const tl = buildJourney({ camera, target, q, portrait: innerWidth < innerHeight })
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tl.progress(1).pause()
      el.classList.add('j--static')
      return () => tl.kill()
    }
    const rail = q('.j-rail li')
    tl.eventCallback('onUpdate', () => {
      const t = tl.time()
      rail.forEach((li, i) => li.classList.toggle('on', t >= STEP_TIMES[i] && (i === 5 || t < STEP_TIMES[i + 1])))
    })
    const st = ScrollTrigger.create({
      animation: tl,
      trigger: el,
      start: 'top top',
      end: () => '+=' + innerHeight * (innerWidth < 768 ? 5 : 7),
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
    })
    return () => { st.kill(); tl.kill() }
  }, [camera, target, section])

  return (
    <directionalLight ref={sun} intensity={2.4} color="#fff6ea" castShadow
      shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004}
      shadow-camera-left={-16} shadow-camera-right={16} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-camera-far={60} />
  )
}

export default function StudentJourney({ ctaHref = '#contact', phone }) {
  const section = useRef(null)
  const portrait = typeof window !== 'undefined' && innerWidth < innerHeight

  return (
    <section className="j" ref={section} id="journey" aria-label="The journey to your future">
      <div className="j-stage">
        <Canvas className="j-canvas" shadows dpr={[1, 1.75]} camera={{ fov: portrait ? 58 : 32, position: [16, 26, 46], near: 0.1, far: 300 }} aria-hidden="true">
          <color attach="background" args={['#e8e6e1']} />
          <fog attach="fog" args={['#e8e6e1', 45, 120]} />
          <hemisphereLight args={['#ffffff', '#c9c2b6', 1.1]} />
          <World />
          <Director section={section} />
        </Canvas>
        <div className="j-veil" />

        {/* Captions: the first one is the page hero */}
        <div className="j-caps">
          <div className="j-cap j-cap-1 j-hero">
            <p className="j-brand">Oracle Medical Advisory, Bhopal</p>
            <h1>Every great journey begins with a decision.</h1>
            <p>NEET UG and PG counselling for MBBS, BDS, AYUSH and MD/MS, in India and abroad. We stay with you from the first conversation to your first day at medical college.</p>
            <div className="j-actions">
              <a className="btn btn-primary" href={ctaHref}>Book a counselling session</a>
              <a className="btn btn-quiet" href={`tel:+91${phone}`}>Call {phone}</a>
            </div>
            <p className="j-hint">Scroll to follow a student’s admission</p>
          </div>
          {CAPTIONS.map(([h, s], i) => (
            <div key={h} className={`j-cap j-cap-${i + 2}`}>
              <p className="j-step">Step {i + 2} of 6</p>
              <h2>{h}</h2>
              <p>{s}</p>
            </div>
          ))}
        </div>

        {/* 2D layers that sit over the 3D scenes */}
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
        <div className="j-ov j-letter">
          <small>Letter of admission</small>
          <h3>Congratulations, Aarav</h3>
          <p>We are pleased to confirm your admission to the MBBS programme for the 2026–27 session.</p>
          <span className="j-seal" />
          <em>Admissions Office</em>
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
