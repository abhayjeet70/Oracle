import { Suspense, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { Vector3 } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { World } from './World'
import { updateCharacters } from './Characters'
import { buildJourney } from './journeyTimeline'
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

function Director({ section }) {
  const { camera } = useThree()
  const target = useMemo(() => new Vector3(0, 4, -8), [])
  const sun = useRef()

  useFrame((_, delta) => {
    camera.lookAt(target)
    updateCharacters(Math.min(delta, 0.1))
    const l = sun.current
    l.position.set(target.x + 22, 30, target.z + 16)
    l.target.position.copy(target)
    l.target.updateMatrixWorld()
  })

  useLayoutEffect(() => {
    const el = section.current
    const q = gsap.utils.selector(el)
    const { tl, steps } = buildJourney({ camera, target, q, portrait: innerWidth < innerHeight })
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
      end: () => '+=' + innerHeight * (innerWidth < 768 ? 6 : 8),
      pin: true,
      scrub: 1.2,
      invalidateOnRefresh: true,
    })
    if (import.meta.env.DEV) window.__journeyST = st // lets screenshot scripts skip the scrub easing
    return () => { st.kill(); tl.kill() }
  }, [camera, target, section])

  return (
    <directionalLight ref={sun} intensity={2.6} color="#fff1dc" castShadow
      shadow-mapSize={[1024, 1024]} shadow-bias={-0.0003} shadow-normalBias={0.03}
      shadow-camera-left={-30} shadow-camera-right={30} shadow-camera-top={30} shadow-camera-bottom={-30} shadow-camera-far={120} />
  )
}

export default function StudentJourney({ ctaHref = '#contact' }) {
  const section = useRef(null)
  const portrait = typeof window !== 'undefined' && innerWidth < innerHeight

  return (
    <section className="j" ref={section} id="journey" aria-label="The journey to your future">
      <div className="j-stage">
        <Canvas className="j-canvas" shadows dpr={[1, 1.5]} gl={{ powerPreference: 'high-performance' }} camera={{ fov: portrait ? 55 : 35, position: [46, 34, 84], near: 0.1, far: 500 }} aria-hidden="true">
          <fog attach="fog" args={['#dfe6ea', 90, 260]} />
          <hemisphereLight args={['#eaf2ff', '#8a7f6a', 0.5]} />
          <Suspense fallback={null}>
            <Environment files="/hdr/sky.hdr" background backgroundBlurriness={0.02} environmentIntensity={0.9} />
            <World />
            <Director section={section} />
          </Suspense>
        </Canvas>
        <div className="j-veil" />

        <div className="j-caps">
          {CAPTIONS.map(([h, s], i) => (
            <div key={h} className={`j-cap j-cap-${i + 1}`}>
              <p className="j-step">Step {i + 1} of 6</p>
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
