import gsap from 'gsap'

// Scroll-scrubbed master timeline for the overlays. The film frame is picked from tl.time() by
// frameAt(): clip N plays from step N until the next clip's step. Around each boundary the two
// clips overlap, both still moving: the outgoing one pushes in as the incoming one settles from a zoom.
export const T = [0, 6, 13.5, 22, 31, 40] // start of each step (timeline seconds)
export const END = 47
const HALF = 0.9 // half the cross-fade, timeline seconds
const PUSH = 0.07 // zoom travelled during a cross-fade
const DRIFT = 0.035 // slow push-in across each clip
const smooth = (x) => x * x * (3 - 2 * x)

// ids: step numbers that have a clip, ascending -> [{ id, p, a, z }]: clip, playhead 0..1, opacity, zoom
export function frameAt(t, ids) {
  const out = []
  ids.forEach((id, j) => {
    const next = ids[j + 1]
    const s = j ? T[id - 1] - HALF : 0, e = next ? T[next - 1] + HALF : END
    if (t >= s && t <= e) out.push({ id, s, p: (t - s) / (e - s), a: 1, z: 1 })
  })
  if (!out.length) out.push({ id: ids.at(-1), p: 1, a: 1, z: 1 })
  if (out.length > 1) {
    const x = smooth(gsap.utils.clamp(0, 1, (t - out[1].s) / (2 * HALF)))
    out[0].z = 1 + PUSH * x
    Object.assign(out[1], { a: x, z: 1 + PUSH * (1 - x) })
  }
  for (const l of out) l.z *= 1 + DRIFT * l.p
  return out
}

export function buildJourney({ q }) {
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })

  const cap = (i, outAt) => {
    if (i > 1) tl.fromTo(q(`.j-cap-${i}`), { autoAlpha: 0, y: 34, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, ease: 'expo.out', immediateRender: false }, T[i - 1] + 0.4)
    if (outAt != null) tl.to(q(`.j-cap-${i}`), { autoAlpha: 0, y: -14, scale: 0.985, duration: 0.7, ease: 'power2.in' }, outAt)
  }
  const show = (sel, at, d = 1.1) => tl.fromTo(q(sel), { autoAlpha: 0, y: 40, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: d, ease: 'expo.out', immediateRender: false }, at)
  const hide = (sel, at, d = 0.7) => tl.to(q(sel), { autoAlpha: 0, y: -18, scale: 0.98, duration: d, ease: 'power2.in' }, at)

  /* 1 · Arrival */
  cap(1, T[1] - 0.6)

  /* 2 · Counselling */
  let t = T[1]
  cap(2, T[2] - 0.6)
  show('.j-courses', t + 2)
  tl.fromTo(q('.j-course'), { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, stagger: 0.3, duration: 0.6, immediateRender: false }, t + 2.3)
    .to(q('.j-course:not(.is-pick)'), { opacity: 0.35, duration: 0.5 }, t + 4)
    .fromTo(q('.j-course.is-pick'), { backgroundColor: 'rgba(165,28,48,0)', color: '#14213a' }, { backgroundColor: 'rgba(165,28,48,1)', color: '#ffffff', duration: 0.5, immediateRender: false }, t + 4)
  hide('.j-courses', T[2] - 0.9)

  /* 3 · Documents */
  t = T[2]
  cap(3, T[3] - 0.6)
  show('.j-docs', t + 2)
  tl.fromTo(q('.j-doc'), { autoAlpha: 0, y: 40, rotate: -3 }, { autoAlpha: 1, y: 0, rotate: 0, stagger: 0.3, duration: 0.6, ease: 'power3.out', immediateRender: false }, t + 2.2)
    .fromTo(q('.j-doc-check'), { scale: 0 }, { scale: 1, immediateRender: false, stagger: 0.25, duration: 0.3, ease: 'back.out(3)' }, t + 3.9)
    .fromTo(q('.j-stamp'), { autoAlpha: 0, scale: 1.8, rotate: -14 }, { autoAlpha: 1, scale: 1, rotate: -8, duration: 0.4, ease: 'power4.in', immediateRender: false }, t + 5.3)
  hide('.j-docs', T[3] - 0.9)

  /* 4 · Registration */
  t = T[3]
  cap(4, T[4] - 0.6)
  show('.j-form', t + 2)
  tl.to(q('.j-field i'), { scaleX: 0, stagger: 0.5, duration: 0.45, ease: 'steps(12)' }, t + 2.5)
    .to(q('.j-submit'), { scale: 0.94, duration: 0.15, yoyo: true, repeat: 1 }, t + 5.2)
    .fromTo(q('.j-success'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, t + 5.5)
  hide('.j-form', T[4] - 0.9)

  /* 5 · Admission */
  t = T[4]
  cap(5, T[5] - 0.6)
  show('.j-toast', t + 2, 0.6)
  hide('.j-toast', t + 3.6)
  tl.fromTo(q('.j-sparks i'), { autoAlpha: 0, y: 0, x: 0, rotate: 0 }, { autoAlpha: 1, y: () => -140 - Math.random() * 200, x: () => (Math.random() - 0.5) * 160, rotate: () => Math.random() * 360, stagger: 0.03, duration: 1.3, ease: 'power2.out', immediateRender: false }, t + 3)
    .to(q('.j-sparks i'), { autoAlpha: 0, y: '+=60', duration: 0.9, stagger: 0.02 }, t + 4.5)
  show('.j-letter', t + 4.5, 1)
  hide('.j-letter', T[5] - 0.9)

  /* 6 · Golden hour */
  t = T[5]
  cap(6, t + 3.4)
  tl.to(q('.j-veil'), { opacity: 1, duration: 1.4 }, t + 3.2)
    .fromTo(q('.j-final'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power3.out', immediateRender: false }, t + 3.8)
    .to({}, { duration: 0 }, END)

  return tl
}
