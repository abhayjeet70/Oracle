import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { buildJourney } from './journeyTimeline'
import { Defs, Figure, Peers, Scene1, Scene2, Scene2Front, Scene3, Scene4, Scene4Front, Scene5, Scene5Front, Scene6, Scene7, Scene7Front } from './scenes'
import './StudentJourney.css'

gsap.registerPlugin(ScrollTrigger)

const CAPTIONS = [
  ['01 · The Beginning', 'Every Great Journey Begins With A Decision.', 'Your future starts with the right guidance.'],
  ['02 · Counselling', 'Find Your Direction.', 'Explore your interests, discover your opportunities and choose the right academic path.'],
  ['03 · Documentation', 'Every Detail Matters.', 'Complete your documentation and get your application verified.'],
  ['04 · Registration', 'One Step Closer.', 'Complete your registration and officially submit your application.'],
  ['05 · Admission Confirmed', 'Your Hard Work. Your Achievement.', 'Your admission journey reaches its most exciting milestone.'],
  ['06 · Welcome To Campus', 'A New Chapter Begins.', 'The gates open. The campus is yours.'],
]

export default function StudentJourney({ ctaHref = '#contact' }) {
  const root = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add(
      { desktop: '(min-width: 768px)', mobile: '(max-width: 767px)', reduce: '(prefers-reduced-motion: reduce)' },
      ({ conditions }) => {
        const tl = buildJourney()
        if (conditions.reduce) {
          // No scroll-jacking: show the finished story and all captions as a list.
          tl.progress(1).pause()
          root.current.classList.add('sj--static')
          return () => root.current?.classList.remove('sj--static')
        }
        ScrollTrigger.create({
          animation: tl,
          trigger: root.current,
          start: 'top top',
          end: conditions.desktop ? '+=600%' : '+=420%',
          pin: true,
          scrub: 0.8,
          
        })
      }
    )
    return () => mm.revert()
  }, [])

  return (
    <section className="sj" ref={root} id="journey" aria-label="The journey to your future: an animated walkthrough of the admission process">
      <div className="sj-stage">
        <svg className="sj-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Animated student walking through counselling, documentation, registration, admission and campus">
          <Defs />
          <g className="sj-cam">
            <Scene1 /><Scene2 /><Scene3 /><Scene4 /><Scene5 /><Scene6 /><Scene7 />
            <g className="sj-scene sj-s6" opacity="0"><Peers /></g>
            <g className="sj-hero"><Figure hero /></g>
            <Scene2Front /><Scene4Front /><Scene5Front /><Scene7Front />
          </g>
          <rect className="sj-veil" width="1600" height="900" fill="#0f1b28" opacity="0" />
        </svg>

        <div className="sj-captions">
          {CAPTIONS.map(([k, h, s], i) => (
            <div key={k} className={`sj-cap sj-cap-${i + 1}`}>
              <span>{k}</span>
              <h2>{h}</h2>
              <p>{s}</p>
            </div>
          ))}
        </div>

        <div className="sj-final">
          <h2>YOUR FUTURE STARTS HERE.</h2>
          <p>From your first enquiry to your first day on campus, we're with you at every step.</p>
          <a className="btn btn-gold" href={ctaHref}>START YOUR ADMISSION JOURNEY</a>
        </div>
      </div>
    </section>
  )
}
