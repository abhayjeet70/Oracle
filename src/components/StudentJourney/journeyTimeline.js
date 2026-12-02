import gsap from 'gsap'
import { PEOPLE, renderPeople } from './Person'
import { WORLD } from './Campus'

// Scroll-scrubbed master timeline. People only get positions, poses and gestures here;
// the camera follows Aarav, and each layer pans at its own parallax rate.
const T = [0, 6, 13.5, 22, 31, 40] // start of each step (timeline seconds)
const END = 47
const PACE = 420 // stage units per timeline second

export function buildJourney({ q, stage, layers }) {
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
  const st = (id) => PEOPLE[id].st
  const pos = {}
  const P = (id) => (pos[id] ??= { x: st(id).x, dir: st(id).dir })

  const walkTo = (id, at, x, pace = PACE) => {
    const p = P(id), s = st(id)
    const dur = Math.max(0.5, Math.abs(x - p.x) / pace)
    const dir = x > p.x ? 1 : -1
    if (dir !== p.dir) tl.set(s, { dir }, at)
    tl.to(s, { x, duration: dur, ease: 'sine.inOut' }, at)
      .to(s, { walk: 1, duration: 0.3, ease: 'none' }, at)
      .to(s, { walk: 0, duration: 0.35, ease: 'none' }, at + dur - 0.35)
    Object.assign(p, { x, dir })
    return at + dur
  }
  const face = (id, at, dir) => { if (P(id).dir !== dir) { tl.set(st(id), { dir }, at); P(id).dir = dir } }
  const nod = (id, at, n = 2) => tl.to(st(id), { nod: 1, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: n * 2 - 1 }, at)
  const pose = (id, at, armF, armB, lock = 1) => tl.to(st(id), { armF, armB, lock, duration: 0.5 }, at)

  const cap = (i, outAt) => {
    if (i > 1) tl.fromTo(q(`.j-cap-${i}`), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', immediateRender: false }, T[i - 1] + 0.4)
    if (outAt != null) tl.to(q(`.j-cap-${i}`), { autoAlpha: 0, y: -18, duration: 0.6, ease: 'power1.in' }, outAt)
  }
  const show = (sel, at, d = 0.8) => tl.fromTo(q(sel), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: d, ease: 'power3.out', immediateRender: false }, at)
  const hide = (sel, at, d = 0.6) => tl.to(q(sel), { autoAlpha: 0, y: -22, duration: d, ease: 'power1.in' }, at)

  /* 1 · Arrival: through the gate with other students */
  cap(1, T[1] - 0.6)
  walkTo('aarav', 0.3, 1250)
  walkTo('peerA', 0, 3050, 300)
  walkTo('peerB', 0.6, 300, 170)

  /* 2 · Counselling under the gulmohar tree */
  let t = T[1]
  cap(2, T[2] - 0.6)
  t = walkTo('aarav', t, 2290)
  nod('counsellor', t + 0.4)
  show('.j-courses', t + 0.6)
  tl.fromTo(q('.j-course'), { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, stagger: 0.3, duration: 0.6, immediateRender: false }, t + 0.9)
    .to(q('.j-course:not(.is-pick)'), { opacity: 0.35, duration: 0.5 }, t + 2.6)
    .fromTo(q('.j-course.is-pick'), { backgroundColor: 'rgba(165,28,48,0)', color: '#14213a' }, { backgroundColor: 'rgba(165,28,48,1)', color: '#ffffff', duration: 0.5, immediateRender: false }, t + 2.6)
  nod('aarav', t + 2.8)
  hide('.j-courses', T[2] - 0.9)

  /* 3 · Library: the professor passes with books, documents verified at the desk */
  t = T[2]
  cap(3, T[3] - 0.6)
  walkTo('professor', t + 1.2, 3150, 120)
  t = walkTo('aarav', t, 3880)
  show('.j-docs', t + 0.3)
  tl.fromTo(q('.j-doc'), { autoAlpha: 0, y: 40, rotate: -3 }, { autoAlpha: 1, y: 0, rotate: 0, stagger: 0.3, duration: 0.6, ease: 'power3.out', immediateRender: false }, t + 0.5)
    .fromTo(q('.j-doc-check'), { scale: 0 }, { scale: 1, immediateRender: false, stagger: 0.25, duration: 0.3, ease: 'back.out(3)' }, t + 2.2)
    .fromTo(q('.j-stamp'), { autoAlpha: 0, scale: 1.8, rotate: -14 }, { autoAlpha: 1, scale: 1, rotate: -8, duration: 0.4, ease: 'power4.in', immediateRender: false }, t + 3.6)
  nod('officer', t + 3.7)
  walkTo('peerE', t - 1, 4960, 150)
  hide('.j-docs', T[3] - 0.9)

  /* 4 · Registration at the kiosk outside the admissions office */
  t = T[3]
  cap(4, T[4] - 0.6)
  t = walkTo('aarav', t, 5335)
  pose('aarav', t, -74, -66)
  show('.j-form', t + 0.5)
  tl.to(q('.j-field i'), { scaleX: 0, stagger: 0.5, duration: 0.45, ease: 'steps(12)' }, t + 1)
    .to(q('.j-submit'), { scale: 0.94, duration: 0.15, yoyo: true, repeat: 1 }, t + 3.7)
    .fromTo(q('.j-success'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, t + 4)
  nod('registrar', t + 4.1)
  hide('.j-form', T[4] - 0.9)

  /* 5 · Admission confirmed in front of the main hall */
  t = T[4]
  cap(5, T[5] - 0.6)
  pose('aarav', t, 6, -6, 0)
  t = walkTo('aarav', t + 0.3, 6990)
  show('.j-toast', t + 0.2, 0.6)
  hide('.j-toast', t + 1.8)
  tl.to(st('aarav'), { cheer: 1, duration: 0.45, ease: 'back.out(2)' }, t + 1)
    .to(st('aarav'), { hop: 0.5, duration: 0.22, ease: 'power2.out', yoyo: true, repeat: 3 }, t + 1.1)
    .to(st('aarav'), { cheer: 0, duration: 0.5 }, t + 3.6)
  ;['peerF', 'peerG', 'doctor'].forEach((id, i) => {
    if (id !== 'doctor') pose(id, t + 1.1, -40, -40, 1)
    tl.to(st(id), { cheer: id === 'doctor' ? 0.35 : 0.8, duration: 0.3, yoyo: true, repeat: 5 }, t + 1.2 + i * 0.1)
  })
  face('peerF', t, -1)
  tl.fromTo(q('.j-sparks i'), { autoAlpha: 0, y: 0, x: 0, rotate: 0 }, { autoAlpha: 1, y: () => -140 - Math.random() * 200, x: () => (Math.random() - 0.5) * 160, rotate: () => Math.random() * 360, stagger: 0.03, duration: 1.3, ease: 'power2.out', immediateRender: false }, t + 1.1)
    .to(q('.j-sparks i'), { autoAlpha: 0, y: '+=60', duration: 0.9, stagger: 0.02 }, t + 2.6)
  show('.j-letter', t + 2, 1)
  hide('.j-letter', T[5] - 0.9)

  /* 6 · Golden hour on the quad */
  t = T[5]
  cap(6, t + 3.4)
  walkTo('peerH', t, 9400, 150)
  walkTo('aarav', t, 8380)
  tl.to(stage, { '--sky1': '#ffbf86', '--sky2': '#ffe7c4', '--sun-y': '52%', '--light': 0.22, duration: 5, ease: 'sine.inOut' }, t - 1)
    .to(q('.j-veil'), { opacity: 1, duration: 1.4 }, t + 3.2)
    .fromTo(q('.j-final'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power3.out', immediateRender: false }, t + 3.8)
    .to({}, { duration: Math.max(0, END - (t + 5)) })

  // camera: keep Aarav about a third of the way across the screen
  const render = () => {
    renderPeople()
    const s = stage.clientHeight / 1000
    const vw = stage.clientWidth / s
    const lead = vw < 700 ? 0.3 : 0.36
    const cam = gsap.utils.clamp(0, WORLD - vw, st('aarav').x - vw * lead)
    for (const l of layers) l.node.style.transform = `translate3d(${(-cam * l.f * s).toFixed(1)}px,0,0)`
  }
  render()
  return { tl, steps: T, render }
}
