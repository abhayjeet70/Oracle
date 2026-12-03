import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { buildJourney, filmTime, T } from './journeyTimeline'
import FILM from './film.json'
import './StudentJourney.css'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true }) // the phone address bar showing/hiding must not re-measure the pin

const STEPS = ['Arrival', 'Counselling', 'Documents', 'Registration', 'Admission', 'Campus']
const CAPTIONS = [
  ['It starts with one decision.', 'The right guidance, from day one.'],
  ['Find your direction.', 'Expert counselling to choose the right course.'],
  ['Every detail checked.', 'Documents verified before you apply.'],
  ['One step closer.', 'Registration filed accurately and on time.'],
  ['Admission confirmed.', 'Your hard work, rewarded.'],
  ['Welcome to campus.', 'Your new chapter begins here.'],
]
const FIELDS = [['Student name', 'Aarav Sharma'], ['NEET score', '642'], ['Category', 'General'], ['Preferred course', 'MBBS'], ['Preferred state', 'Madhya Pradesh']]
const DOCS = ['Class 10 marksheet', 'Class 12 marksheet', 'NEET scorecard', 'Aadhaar card', 'Photographs']

export default function StudentJourney({ ctaHref = '#contact' }) {
  const section = useRef(null)

  useLayoutEffect(() => {
    const el = section.current
    const q = gsap.utils.selector(el)
    const video = q('video.j-film')[0]
    const stage = q('.j-stage')[0]
    const size = innerWidth < 768 ? 'm' : 'd'
    const tl = buildJourney({ q })
    video.muted = video.defaultMuted = true // iOS only lets muted video be driven from script
    const load = () => {
      if (video.src) return
      video.src = `/journey/film-${size}.mp4`
      video.addEventListener('loadeddata', wake, { once: true })
    }
    // iOS paints nothing until the video has played once, and Low Power Mode blocks that without a tap
    const wake = () => video.play().then(() => video.pause(), () => {})
    addEventListener('touchstart', () => { load(); wake() }, { once: true, passive: true })
    const live = () => stage.classList.add('is-live') // a frame is really on screen: the stills can go
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(live)
    else video.addEventListener('seeked', live, { once: true })
    const still = q('.j-still')[0]
    let shown = 0
    const showStill = (t) => {
      const step = Math.max(...Object.keys(FILM.marks).map(Number).filter((s) => t >= T[s - 1]))
      if (step !== shown) { shown = step; still.src = `/journey/still-${size}-${step}.jpg` }
    }
    showStill(0)

    // the film is scrubbed, never played: one seek in flight at a time, always heading for the latest target
    let target = 0
    const seek = () => {
      if (video.readyState >= 1 && !video.seeking && Math.abs(video.currentTime - target) > 0.01) video.currentTime = target
    }
    video.addEventListener('seeked', seek)
    video.addEventListener('loadedmetadata', seek)
    const films = q('.j-film')
    const render = () => {
      const t = tl.time(), p = t / tl.duration()
      target = filmTime(t); seek(); showStill(t)
      // slow camera: a push-in with a gentle sway across the whole film (transform only, so it stays on the GPU)
      const z = 1.04 + 0.1 * p, x = Math.sin(p * Math.PI * 3) * 1.2, y = Math.cos(p * Math.PI * 2) * 0.8
      films.forEach((f) => { f.style.transform = `scale(${z.toFixed(4)}) translate(${x.toFixed(3)}%, ${y.toFixed(3)}%)` })
    }

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tl.progress(1).pause()
      el.classList.add('j--static')
      load()
      render()
      return () => tl.kill()
    }

    const rail = q('.j-rail li')
    tl.eventCallback('onUpdate', () => {
      render()
      const t = tl.time()
      rail.forEach((li, i) => li.classList.toggle('on', t >= T[i] && (i === 5 || t < T[i + 1])))
    })
    gsap.ticker.add(seek)
    const warm = ScrollTrigger.create({ trigger: el, start: 'top bottom+=150%', once: true, onEnter: load })
    const st = ScrollTrigger.create({
      animation: tl,
      trigger: el,
      start: 'top top',
      end: () => '+=' + innerHeight * (innerWidth < 768 ? 6 : 8),
      pin: true,
      scrub: 1.2,
      anticipatePin: 1,
      onToggle: (self) => document.body.classList.toggle('in-journey', self.isActive), // hides the WhatsApp button over the film
    })
    if (import.meta.env.DEV) window.__journeyST = st // lets screenshot scripts skip the scrub easing
    return () => { st.kill(); warm.kill(); tl.kill(); gsap.ticker.remove(seek); document.body.classList.remove('in-journey') }
  }, [])

  return (
    <section className="j" ref={section} id="journey" aria-label="The journey to your future: a student's walk through admission">
      <div className="j-stage">
        <video className="j-film" playsInline preload="auto" disablePictureInPicture aria-hidden="true" />
        <img className="j-film j-still" alt="" aria-hidden="true" />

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
          <p className="j-ov-title">Best fit for NEET score 642</p>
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

        <div className="j-ov j-toast"><span className="j-tick">✓</span><div><b>Admission confirmed</b><small>Allotment letter ready</small></div></div>
        <div className="j-sparks" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ '--x': (i * 37) % 100 + '%', '--c': ['#e63946', '#ffb703', '#2a9d8f', '#1f5fa8', '#ff6fa3'][i % 5] }} />)}</div>
        <div className="j-ov j-letter">
          <small>Letter of admission</small>
          <h3>Congratulations, Aarav</h3>
          <p>Your MBBS admission for the 2026–27 session is confirmed.</p>
          <div className="j-letter-foot"><em>Admissions Office</em><span className="j-seal" /></div>
        </div>

        <div className="j-veil" />
        <div className="j-final">
          <h2>Your future starts here.</h2>
          <p>From first enquiry to first day on campus, we’re with you.</p>
          <a className="btn btn-primary" href={ctaHref}>Start your journey</a>
        </div>

        <ol className="j-rail" aria-hidden="true">
          {STEPS.map((s, i) => <li key={s} className={i === 0 ? 'on' : ''}>{s}</li>)}
        </ol>
      </div>
    </section>
  )
}
