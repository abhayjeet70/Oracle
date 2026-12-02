import gsap from 'gsap'

// Scroll-scrubbed master timeline: photo scenes wipe in over each other while the camera
// slowly pushes in, and each step's caption and paper overlay play on top.
const T = [0, 6, 13.5, 21, 28.5, 35] // start of each step (timeline seconds)
const END = 41
const WIPES = ['inset(0% 0% 0% 100%)', 'inset(100% 0% 0% 0%)', 'inset(0% 100% 0% 0%)', 'inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 100%)']

export function buildJourney(q) {
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
  const scenes = q('.j-scene')

  scenes.forEach((s, i) => {
    const img = s.querySelector('img')
    const start = T[i], life = (T[i + 1] ?? END) - start + 1.6
    if (i) tl.fromTo(s, { clipPath: WIPES[i - 1] }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power3.inOut', immediateRender: true }, start - 0.4)
    // slow push-in with a gentle drift; alternate direction scene to scene
    tl.fromTo(img, { scale: 1.16, xPercent: i % 2 ? -2 : 2 }, { scale: 1.02, xPercent: 0, duration: life, ease: 'none', immediateRender: true }, Math.max(0, start - 0.4))
  })

  const cap = (i, outAt) => {
    const at = T[i - 1]
    if (i > 1) tl.fromTo(q(`.j-cap-${i}`), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', immediateRender: false }, at + 0.6)
    if (outAt != null) tl.to(q(`.j-cap-${i}`), { autoAlpha: 0, y: -20, duration: 0.6, ease: 'power1.in' }, outAt)
  }
  const show = (sel, at, d = 0.9) => tl.fromTo(q(sel), { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: d, ease: 'power3.out', immediateRender: false }, at)
  const hide = (sel, at, d = 0.6) => tl.to(q(sel), { autoAlpha: 0, y: -24, duration: d, ease: 'power1.in' }, at)

  /* 1 · Arrival */
  cap(1, T[1] - 0.6)

  /* 2 · Counselling: shortlist, then MBBS is picked */
  let t = T[1]
  cap(2, T[2] - 0.6)
  show('.j-courses', t + 1.2)
  tl.fromTo(q('.j-course'), { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, stagger: 0.3, duration: 0.6, immediateRender: false }, t + 1.5)
    .to(q('.j-course:not(.is-pick)'), { opacity: 0.35, duration: 0.5 }, t + 3.4)
    .fromTo(q('.j-course.is-pick'), { backgroundColor: 'rgba(165,28,48,0)', color: '#14213a' }, { backgroundColor: 'rgba(165,28,48,1)', color: '#ffffff', duration: 0.5, immediateRender: false }, t + 3.4)
  hide('.j-courses', T[2] - 0.9)

  /* 3 · Documents verified */
  t = T[2]
  cap(3, T[3] - 0.6)
  show('.j-docs', t + 1.1)
  tl.fromTo(q('.j-doc'), { autoAlpha: 0, y: 40, rotate: -3 }, { autoAlpha: 1, y: 0, rotate: 0, stagger: 0.35, duration: 0.7, ease: 'power3.out', immediateRender: false }, t + 1.3)
    .fromTo(q('.j-doc-check'), { scale: 0 }, { scale: 1, immediateRender: false, stagger: 0.3, duration: 0.35, ease: 'back.out(3)' }, t + 3.3)
    .fromTo(q('.j-stamp'), { autoAlpha: 0, scale: 1.8, rotate: -14 }, { autoAlpha: 1, scale: 1, rotate: -8, duration: 0.45, ease: 'power4.in', immediateRender: false }, t + 5)
  hide('.j-docs', T[3] - 0.9)

  /* 4 · Registration typed and submitted */
  t = T[3]
  cap(4, T[4] - 0.6)
  show('.j-form', t + 1.1)
  tl.to(q('.j-field i'), { scaleX: 0, stagger: 0.55, duration: 0.5, ease: 'steps(12)' }, t + 1.7)
    .to(q('.j-submit'), { scale: 0.94, duration: 0.15, yoyo: true, repeat: 1 }, t + 4.7)
    .fromTo(q('.j-success'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, t + 5.1)
  hide('.j-form', T[4] - 0.9)

  /* 5 · Admission confirmed: toast, letter, a few sparks */
  t = T[4]
  cap(5, T[5] - 0.6)
  show('.j-toast', t + 0.9, 0.6)
  hide('.j-toast', t + 2.4)
  show('.j-letter', t + 2, 1.1)
  tl.fromTo(q('.j-sparks i'), { autoAlpha: 0, y: 0, scale: 0.4 }, { autoAlpha: 1, y: () => -120 - Math.random() * 160, scale: 1, stagger: 0.06, duration: 1.4, ease: 'power2.out', immediateRender: false }, t + 2.6)
    .to(q('.j-sparks i'), { autoAlpha: 0, duration: 0.8, stagger: 0.04 }, t + 4.2)
  hide('.j-letter', T[5] - 0.9)

  /* 6 · Campus, then the closing call to action */
  t = T[5]
  cap(6, t + 3.2)
  tl.to(q('.j-veil'), { opacity: 1, duration: 1.4 }, t + 3)
    .fromTo(q('.j-final'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power3.out', immediateRender: false }, t + 3.6)
    .to({}, { duration: END - (t + 4.8) })

  return { tl, steps: T }
}
