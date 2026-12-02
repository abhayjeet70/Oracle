import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { buildJourney, frameAt, T } from './journeyTimeline'
import FRAMES from './frames.json' // clip id -> frame count, written by `npm run frames`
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

export default function StudentJourney({ ctaHref = '#contact' }) {
  const section = useRef(null)

  useLayoutEffect(() => {
    const el = section.current
    const q = gsap.utils.selector(el)
    const canvas = q('.j-film')[0]
    const ctx = canvas.getContext('2d')
    const set = innerWidth < 768 ? 'm' : 'd'
    const tl = buildJourney({ q })

    // frames load coarse-to-fine; a frame not loaded yet is stood in for by the nearest one that is
    const ids = Object.keys(FRAMES).map(Number).sort((a, b) => a - b)
    const cache = {}
    const img = (id, k) => {
      const key = `${id}/${k}`
      if (!cache[key]) {
        const im = (cache[key] = new Image())
        im.onload = draw
        im.src = `/journey/${set}/${id}/${String(k + 1).padStart(3, '0')}.webp`
      }
      return cache[key]
    }
    const ready = (im) => im && im.complete && im.naturalWidth > 0
    const nearest = (id, k) => {
      for (let d = 0; d < FRAMES[id]; d++) {
        if (ready(cache[`${id}/${k - d}`])) return cache[`${id}/${k - d}`]
        if (ready(cache[`${id}/${k + d}`])) return cache[`${id}/${k + d}`]
      }
      img(id, k)
    }
    function draw() {
      const layers = frameAt(tl.time(), ids).map((l) => ({ ...l, im: nearest(l.id, Math.round(l.p * (FRAMES[l.id] - 1))) }))
      if (!ready(layers[0].im)) return
      const { width: W, height: H } = canvas
      for (const { im, a } of layers) {
        if (!ready(im)) continue
        const s = Math.max(W / im.naturalWidth, H / im.naturalHeight)
        const w = im.naturalWidth * s, h = im.naturalHeight * s
        ctx.globalAlpha = a
        ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h)
      }
      ctx.globalAlpha = 1
    }
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(canvas.clientWidth * d)
      canvas.height = Math.round(canvas.clientHeight * d)
      draw()
    }
    const preload = () => { for (const step of [8, 4, 2, 1]) for (const id of ids) for (let k = 0; k < FRAMES[id]; k += step) img(id, k) }

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tl.progress(1).pause()
      el.classList.add('j--static')
      size()
      return () => tl.kill()
    }

    const rail = q('.j-rail li')
    tl.eventCallback('onUpdate', () => {
      draw()
      const t = tl.time()
      rail.forEach((li, i) => li.classList.toggle('on', t >= T[i] && (i === 5 || t < T[i + 1])))
    })
    const warm = ScrollTrigger.create({ trigger: el, start: 'top bottom+=150%', once: true, onEnter: preload })
    const st = ScrollTrigger.create({
      animation: tl,
      trigger: el,
      start: 'top top',
      end: () => '+=' + innerHeight * (innerWidth < 768 ? 6 : 8),
      pin: true,
      scrub: 0.9,
      invalidateOnRefresh: true,
      onRefresh: size,
    })
    if (import.meta.env.DEV) window.__journeyST = st // lets screenshot scripts skip the scrub easing
    return () => { st.kill(); warm.kill(); tl.kill() }
  }, [])

  return (
    <section className="j" ref={section} id="journey" aria-label="The journey to your future: a student's walk through admission">
      <div className="j-stage">
        <canvas className="j-film" aria-hidden="true" />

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
