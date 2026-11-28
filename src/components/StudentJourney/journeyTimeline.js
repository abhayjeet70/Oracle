import gsap from 'gsap'

// Master timeline. Time units are arbitrary: ScrollTrigger scrub maps them to scroll distance.
// All selectors are scoped by the gsap.context in StudentJourney.jsx.
const H = '.sj-hero'
const LEGS = '.sj-hero .sj-leg'
const LEG_F = '.sj-hero .sj-leg-f'
const LEG_B = '.sj-hero .sj-leg-b'
const ARM = '.sj-hero .sj-arm'

function walk(tl, at, dur, vars) {
  const steps = Math.max(2, Math.round(dur * 2.4)) | 1 // odd => ends mid-swing, reset below
  const step = { duration: dur / steps, repeat: steps - 1, yoyo: true, ease: 'sine.inOut', immediateRender: false }
  tl.to(H, { duration: dur, ease: 'none', ...vars }, at)
    .fromTo(LEG_F, { rotation: -22 }, { rotation: 22, ...step }, at)
    .fromTo(LEG_B, { rotation: 22 }, { rotation: -22, ...step }, at)
    .fromTo(ARM, { rotation: 14 }, { rotation: -14, ...step }, at)
    .fromTo(H + ' > g', { y: 0 }, { y: -5, ...step, duration: step.duration / 2, repeat: steps * 2 - 1 }, at)
    .to([LEGS, ARM].join(','), { rotation: 0, duration: 0.3 }, at + dur)
}
const sit = (tl, at) =>
  tl.to(LEGS, { rotation: -86, duration: 0.8, ease: 'power2.inOut' }, at)
    .to('.sj-hero .sj-shadow', { opacity: 0, duration: 0.4 }, at)
const stand = (tl, at) =>
  tl.to(LEGS, { rotation: 0, duration: 0.8, ease: 'power2.inOut' }, at)
    .to('.sj-hero .sj-shadow', { opacity: 0.14, duration: 0.4 }, at)

function swap(tl, at, from, to, dur = 1.5) {
  tl.to(from, { opacity: 0, duration: dur, ease: 'power1.inOut' }, at)
    .to(to, { opacity: 1, duration: dur, ease: 'power1.inOut' }, at)
}
function caption(tl, i, inAt, outAt) {
  const el = `.sj-cap-${i}`
  if (inAt != null) tl.fromTo(el, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1, immediateRender: false }, inAt)
  if (outAt != null) tl.to(el, { autoAlpha: 0, y: -30, duration: 1 }, outAt)
}
// Hide hero, move it, bring it back: used where the camera "cuts" between rooms.
function place(tl, at, vars) {
  tl.to(H, { opacity: 0, duration: 0.4 }, at)
    .set(H, vars, at + 0.4)
    .to(H, { opacity: 1, duration: 0.5 }, at + 0.5)
}

// Camera zoom toward point (px,py) in viewBox units; transform origin is 0 0.
const cam = (s, px, py) => ({ scale: s, x: px * (1 - s), y: py * (1 - s) })

export function buildJourney() {
  gsap.set('.sj-cam', { svgOrigin: '0 0' })
  gsap.set([LEGS, ARM].join(','), { transformOrigin: '50% 4%' })
  gsap.set('.sj-c-arm', { transformOrigin: '50% 5%' })
  gsap.set(H, { x: 170, y: 780, transformOrigin: '50% 100%' })
  gsap.set('.sj-cap', { autoAlpha: 0 })
  gsap.set('.sj-cap-1', { autoAlpha: 1 })

  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
  const CAM = '.sj-cam'

  /* 01 Beginning (0-10) */
  walk(tl, 0, 5, { x: 900 })
  tl.to('.sj-door-l', { x: -96, duration: 1.5, ease: 'power2.inOut' }, 4.4)
    .to('.sj-door-r', { x: 96, duration: 1.5, ease: 'power2.inOut' }, 4.4)
    .fromTo('.sj-welcome', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, immediateRender: false }, 5.4)
  walk(tl, 5.6, 1.6, { x: 962, scale: 0.88 })
  tl.to(H, { opacity: 0, duration: 0.6 }, 6.8)
    .to(CAM, { ...cam(1.5, 960, 560), duration: 3, ease: 'power2.in' }, 6)
  caption(tl, 1, null, 8.2)

  /* 02 Counselling (9-21) */
  swap(tl, 9, '.sj-s1', '.sj-s2')
  tl.fromTo(CAM, cam(1.15, 800, 450), { ...cam(1, 800, 450), duration: 2, ease: 'power2.out', immediateRender: false }, 9)
    .set(H, { x: 150, y: 780, scale: 1 }, 9.5)
    .to(H, { opacity: 1, duration: 0.6 }, 10)
  walk(tl, 10, 2.8, { x: 600 })
  sit(tl, 12.9)
  tl.to(H, { y: 772, duration: 0.8 }, 12.9)
  caption(tl, 2, 10.5, 20)
  tl.to('.sj-c-arm', { rotation: 55, duration: 0.8, yoyo: true, repeat: 1 }, 13.8)
    .to('.sj-card', { opacity: 1, y: -10, stagger: 0.4, duration: 0.9 }, 14)
    .to('.sj-card:not(.sj-card-pick)', { opacity: 0.35, duration: 0.6 }, 16.4)
    .to('.sj-pick-ring', { opacity: 1, duration: 0.5 }, 16.4)
    .fromTo('.sj-pick-check', { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, 16.8)
    .to('.sj-card', { opacity: 0, y: -40, duration: 0.8, stagger: 0.1 }, 18)
    .to('.sj-c-arm', { rotation: 80, duration: 0.6 }, 18.2)
    .to('.sj-folder2', { opacity: 1, duration: 0.3 }, 18.4)
    .to('.sj-folder2', { x: -330, y: -12, duration: 1.4, ease: 'power2.inOut' }, 18.6)
    .to('.sj-c-arm', { rotation: 0, duration: 0.6 }, 19.6)
    .to(ARM, { rotation: -60, duration: 0.6 }, 19.4)

  /* 03 Documentation (21-32) */
  tl.to(ARM, { rotation: 0, duration: 0.4 }, 20.6)
  swap(tl, 21, '.sj-s2', '.sj-s3')
  place(tl, 21, { x: 330, y: 790 })
  stand(tl, 21.4)
  caption(tl, 3, 22, 31)
  tl.fromTo('.sj-folder3', { x: -60, y: 60, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 1.2, ease: 'power2.inOut', immediateRender: false }, 22.4)
    .fromTo('.sj-doc', { opacity: 0, y: 180, scale: 0.4, transformOrigin: '20% 100%' },
      { opacity: 1, y: 0, scale: 1, stagger: 0.45, duration: 1, ease: 'power3.out', immediateRender: false }, 23.6)
  gsap.utils.toArray('.sj-doc').forEach((doc, i) => {
    const at = 26.6 + i * 0.55
    const dx = 1290 + i * 6 - (455 + i * 135)
    tl.to(doc, { x: dx, y: 40 + i * 6, scale: 0.85, duration: 1, ease: 'power2.inOut' }, at)
      .to(doc.querySelector('.sj-doc-check'), { opacity: 1, duration: 0.3 }, at + 0.8)
  })
  tl.fromTo('.sj-stamp', { opacity: 0, scale: 1.8, svgOrigin: '1365 445' }, { opacity: 1, scale: 1, duration: 0.6, ease: 'power4.in', immediateRender: false }, 29.6)
    .to('.sj-vfold', { opacity: 1, duration: 0.8 }, 30.4)
    .to('.sj-doc', { opacity: 0, duration: 0.4 }, 31)
    .to('.sj-stamp', { opacity: 0, duration: 0.4 }, 31.2)

  /* 04 Registration (32-43) */
  swap(tl, 32, '.sj-s3', '.sj-s4')
  place(tl, 32, { x: 420, y: 772 })
  sit(tl, 32.4)
  caption(tl, 4, 33, 42.5)
  tl.fromTo('.sj-lid', { scaleY: 0.02, svgOrigin: '800 588' }, { scaleY: 1, duration: 1.4, ease: 'power2.out', immediateRender: false }, 33.4)
    .to('.sj-cover', { scaleX: 0, transformOrigin: '100% 50%', duration: 0.6, stagger: 0.7, ease: 'steps(10)' }, 35)
    .to('.sj-submit', { scale: 0.9, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, 38.8)
    .to('.sj-success', { opacity: 1, duration: 0.8 }, 39.5)
    .fromTo('.sj-success circle', { scale: 0.3, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, 39.6)

  /* 05 Admission confirmed (43-56) */
  swap(tl, 43, '.sj-s4', '.sj-s5')
  stand(tl, 43.4)
  place(tl, 43, { x: 720, y: 780, scaleX: -1 })
  caption(tl, 5, 44, 54.5)
  tl.fromTo('.sj-toast', { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.8, ease: 'back.out(1.6)', immediateRender: false }, 45)
    .fromTo('.sj-letter', { opacity: 0, scale: 0.6, svgOrigin: '800 420' }, { opacity: 1, scale: 1, duration: 1.2, immediateRender: false }, 46)
    .to('.sj-toast', { opacity: 0, duration: 0.5 }, 47.5)
    .to('.sj-letter', { scale: 0.14, x: -100, y: 190, duration: 1.2, ease: 'power2.inOut' }, 48.6)
    .to(ARM, { rotation: -70, duration: 0.6 }, 49.2)
    .to('.sj-hero .sj-mouth', { opacity: 0, duration: 0.3 }, 49.8)
    .to('.sj-hero .sj-smile', { opacity: 1, duration: 0.3 }, 49.8)
    .to('.sj-letter', { opacity: 0, duration: 0.4 }, 50.4)
    .to(ARM, { rotation: 0, duration: 0.4 }, 50.6)
    .to(H, { scaleX: 1, duration: 0.4 }, 51)
    .to('.sj-exit-door', { scaleX: 0, transformOrigin: '100% 50%', duration: 1, ease: 'power2.inOut' }, 51.5)
  walk(tl, 51.4, 3, { x: 1420 })
  tl.to(H, { opacity: 0, scale: 0.9, duration: 0.6 }, 54.2)
    .to(CAM, { ...cam(1.6, 1420, 560), duration: 2, ease: 'power2.in' }, 54.4)

  /* 06 Campus (56-69) */
  swap(tl, 56, '.sj-s5', '.sj-s6', 1.6)
  tl.set(CAM, cam(1.7, 800, 600), 56.8)
    .set(H, { x: 300, y: 860, scale: 1.05 }, 57)
    .to(H, { opacity: 1, duration: 0.6 }, 57.6)
    .to('.sj-gate-l', { scaleX: 0.1, transformOrigin: '0% 50%', duration: 1.6, ease: 'power2.inOut' }, 58)
    .to('.sj-gate-r', { scaleX: 0.1, transformOrigin: '100% 50%', duration: 1.6, ease: 'power2.inOut' }, 58)
  caption(tl, 6, 57.5, 64.5)
  walk(tl, 58, 2.4, { x: 800, y: 800 })
  walk(tl, 60.4, 2.6, { y: 690, scale: 0.5 })
  tl.to(CAM, { ...cam(1, 800, 600), duration: 4.5, ease: 'power2.inOut' }, 59.4)
    .to('.sj-peer', { x: (i) => ['+=520', '-=380', '-=460'][i], duration: 7, ease: 'none' }, 58)
    .to(H, { opacity: 0, duration: 0.6 }, 63)

  /* Classroom + finale (64-72) */
  swap(tl, 64, '.sj-s6', '.sj-s7')
  tl.set(H, { x: 560, y: 800, scale: 0.95 }, 64.8)
    .to(H, { opacity: 1, duration: 0.5 }, 65)
  walk(tl, 65, 1.8, { x: 800 })
  sit(tl, 66.9)
  tl.to(H, { y: 772, duration: 0.8 }, 66.9)
    .fromTo('.sj-final', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.5, immediateRender: false }, 68)
    .to('.sj-veil', { opacity: 0.8, duration: 1.5 }, 68)
    .to({}, { duration: 1.5 }) // hold on the final frame

  return tl
}
