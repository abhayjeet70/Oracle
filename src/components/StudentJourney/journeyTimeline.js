import gsap from 'gsap'
import { R } from './World'
import { CH } from './Characters'

const PI = Math.PI

// Scroll-scrubbed master timeline. Characters only get positions and headings here;
// their walk cycle is derived from distance travelled (see updateCharacters).
export function buildJourney({ camera, target, q, portrait }) {
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
  const steps = []
  const st = {}
  const S = (id) => (st[id] ??= { x: CH[id].group.position.x, y: CH[id].group.position.y, z: CH[id].group.position.z, yaw: CH[id].group.rotation.y })

  const face = (id, at, yaw, dur = 0.5) => {
    const s = S(id)
    const d = ((((yaw - s.yaw) % (2 * PI)) + 3 * PI) % (2 * PI)) - PI
    s.yaw += d
    tl.to(CH[id].group.rotation, { y: s.yaw, duration: dur, ease: 'power1.inOut' }, at)
  }
  // Walk in a straight line; returns the time the character arrives.
  const walkTo = (id, at, x, z, { y, pace = 6, run } = {}) => {
    const s = S(id)
    const dist = Math.hypot(x - s.x, z - s.z)
    const dur = Math.max(0.4, dist / pace)
    face(id, at, Math.atan2(x - s.x, z - s.z), Math.min(0.5, dur * 0.3))
    tl.to(CH[id].group.position, { x, z, ...(y != null && { y }), duration: dur, ease: 'sine.inOut' }, at)
    if (run) tl.to(CH[id].rm, { v: 1, duration: 0.3 }, at).to(CH[id].rm, { v: 0, duration: 0.3 }, at + dur - 0.3)
    Object.assign(s, { x, z }, y != null && { y })
    return at + dur
  }
  const shake = (id, at, dur) =>
    tl.to(CH[id].shake, { v: 1, duration: 0.3 }, at).to(CH[id].shake, { v: 0, duration: 0.3 }, at + dur)
  const hop = (id, at, n = 2) =>
    tl.to(CH[id].group.position, { y: 0.42, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: n * 2 - 1, repeatDelay: 0.02 }, at)
  const nod = (id, at, dur) =>
    tl.to(CH[id].nod, { v: 1, duration: 0.4 }, at).to(CH[id].nod, { v: 0, duration: 0.4 }, at + dur)

  // Portrait screens: pull the camera back along its view line so subjects stay in frame.
  const shot = (at, dur, pos, tgt, ease = 'power2.inOut') => {
    if (portrait) pos = pos.map((v, i) => tgt[i] + (v - tgt[i]) * 1.7)
    tl.to(camera.position, { x: pos[0], y: pos[1], z: pos[2], duration: dur, ease }, at)
      .to(target, { x: tgt[0], y: tgt[1], z: tgt[2], duration: dur, ease }, at)
  }
  const cap = (i, inAt, outAt) => {
    steps[i - 1] = inAt ?? 0
    if (inAt != null) tl.fromTo(q(`.j-cap-${i}`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out', immediateRender: false }, inAt)
    if (outAt != null) tl.to(q(`.j-cap-${i}`), { autoAlpha: 0, y: -16, duration: 0.7, ease: 'power1.in' }, outAt)
  }
  const show = (sel, at, d = 0.8) => tl.fromTo(q(sel), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: d, ease: 'power3.out', immediateRender: false }, at)
  const hide = (sel, at, d = 0.6) => tl.to(q(sel), { autoAlpha: 0, y: -20, duration: d, ease: 'power1.in' }, at)

  /* 1 · Aerial establishing shot → down to the gate, student walks in */
  cap(1, null, 5.5)
  shot(0.6, 4, [8, 3.4, 55], [0, 1.7, 40])
  tl.to(R.gateL.rotation, { y: 1.6, duration: 1.8 }, 3)
    .to(R.gateR.rotation, { y: -1.6, duration: 1.8 }, 3)
  let t = walkTo('s', 3.6, 0, 13)
  shot(4.8, 4.2, [6, 3.6, 22], [0, 1.5, 9])
  walkTo('peerD', 2, -14, 16, { pace: 3 })

  /* 2 · Counselling by the fountain */
  cap(2, t - 0.6, t + 6)
  shot(t - 0.6, 2.4, [0.6, 2.2, 14.2], [-3.4, 1.3, 8.6])
  t = walkTo('s', t, -2.3, 8.7)
  face('s', t, -PI / 2)
  face('counsellor', t - 0.5, PI / 2)
  nod('counsellor', t + 0.4, 2.2)
  show('.j-courses', t + 0.4)
  tl.fromTo(q('.j-course'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, stagger: 0.25, duration: 0.6, immediateRender: false }, t + 0.7)
    .to(q('.j-course:not(.is-pick)'), { opacity: 0.35, duration: 0.5 }, t + 2.4)
    .fromTo(q('.j-course.is-pick'), { backgroundColor: 'rgba(165,28,48,0)', color: '#1e2a3a' }, { backgroundColor: 'rgba(165,28,48,1)', color: '#ffffff', duration: 0.5, immediateRender: false }, t + 2.4)
  shake('s', t + 1.2, 0.9)
  nod('s', t + 2.6, 1.4)
  hide('.j-courses', t + 4.6)
  t += 5.2

  /* 3 · Documentation at the west wing */
  walkTo('peerA', t - 3, 16, 6.4, { pace: 4 })
  let a = walkTo('s', t, -9, 1.8)
  a = walkTo('s', a, -20.2, -12)
  shot(t, a - t + 0.6, [-15.6, 2.7, -5.2], [-22.4, 1.3, -12.2])
  face('s', a, -PI / 2)
  t = a
  cap(3, t - 1.2, t + 6)
  show('.j-docs', t + 0.3)
  tl.fromTo(q('.j-doc'), { autoAlpha: 0, y: 40, rotate: -3 }, { autoAlpha: 1, y: 0, rotate: 0, stagger: 0.35, duration: 0.7, ease: 'power3.out', immediateRender: false }, t + 0.5)
    .fromTo(q('.j-doc-check'), { scale: 0 }, { scale: 1, immediateRender: false, stagger: 0.3, duration: 0.35, ease: 'back.out(3)' }, t + 2.6)
    .fromTo(q('.j-stamp'), { autoAlpha: 0, scale: 1.8, rotate: -14 }, { autoAlpha: 1, scale: 1, rotate: -8, duration: 0.45, ease: 'power4.in', immediateRender: false }, t + 4.2)
  nod('officer', t + 4.3, 1.2)
  hide('.j-docs', t + 5.4)
  t += 6

  /* 4 · Registration at the east wing, passing the main hall */
  walkTo('peerC', t - 1, 12, -14, { pace: 4 })
  a = walkTo('s', t, -8, -14.6)
  a = walkTo('s', a, 8, -14.6)
  a = walkTo('s', a, 20.2, -12)
  shot(t, a - t + 0.6, [15.6, 2.7, -5.2], [22.4, 1.3, -12.2])
  face('s', a, PI / 2)
  t = a
  cap(4, t - 1.2, t + 6.6)
  shot(t + 0.2, 1.8, [17.4, 2.3, -7.4], [22.4, 1.2, -12.2])
  tl.to(R.lid.rotation, { x: -0.25, duration: 1, ease: 'power2.out' }, t + 0.4)
    .to(R.screen, { emissiveIntensity: 0.9, duration: 0.6 }, t + 1)
  show('.j-form', t + 1.2)
  tl.to(q('.j-field i'), { scaleX: 0, stagger: 0.55, duration: 0.5, ease: 'steps(12)' }, t + 1.8)
    .to(q('.j-submit'), { scale: 0.94, duration: 0.15, yoyo: true, repeat: 1 }, t + 4.8)
    .fromTo(q('.j-success'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, t + 5.2)
  hide('.j-form', t + 6.6)
  t += 7.2

  /* 5 · Admission confirmed at the foot of the main hall */
  a = walkTo('s', t, 0.4, -15.4, { pace: 8, run: true })
  shot(t, a - t + 0.4, [3.2, 2.1, -8.8], [0.2, 1.5, -15.6])
  face('s', a, 0.2)
  t = a
  cap(5, t - 0.6, t + 5.6)
  show('.j-toast', t + 0.2, 0.6)
  show('.j-letter', t + 1.2, 1)
  hide('.j-toast', t + 2.4)
  hide('.j-letter', t + 3.8)
  hop('s', t + 1.4)
  nod('crowd5', t + 1.6, 1.4)
  nod('crowd6', t + 1.8, 1.2)
  nod('s', t + 4, 1.6)
  t += 6

  /* 6 · Up the steps and through the doors; camera rises to reveal the hall */
  face('s', t, PI)
  a = walkTo('s', t + 0.4, 0, -16.9, { pace: 3 })
  a = walkTo('s', a, 0, -21, { y: 1.5, pace: 3 })
  tl.to(R.doorL.rotation, { y: -1.4, duration: 1.2 }, a - 0.6)
    .to(R.doorR.rotation, { y: 1.4, duration: 1.2 }, a - 0.6)
  a = walkTo('s', a, 0, -27.6, { pace: 3 })
  walkTo('peerB', t - 2, -10, 5.6, { pace: 3 })
  cap(6, t, a + 0.6)
  shot(t, a - t + 2.4, [7.5, 4.8, 10], [0, 8.5, -27], 'power1.inOut')
  tl.fromTo(q('.j-final'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power3.out', immediateRender: false }, a + 1)
    .to(q('.j-veil'), { opacity: 1, duration: 1.4 }, a + 0.8)
    .to({}, { duration: 1.6 })

  return { tl, steps }
}
