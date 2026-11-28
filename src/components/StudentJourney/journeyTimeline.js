import gsap from 'gsap'
import { R } from './World'

const PI = Math.PI
export const STEP_TIMES = [0, 8.5, 21.5, 32.5, 46.5, 57.5]

// Walk cycle: translate the root, swing legs/arms, settle at the end.
function walk(tl, id, at, dur, to) {
  const n = Math.max(2, Math.round(dur * 2.4))
  const st = { duration: dur / n, repeat: n - 1, yoyo: true, ease: 'sine.inOut', immediateRender: false }
  const limbs = ['LegL', 'LegR', 'ArmL', 'ArmR'].map((k) => R[id + k].rotation)
  tl.to(R[id].position, { ...to, duration: dur, ease: 'none' }, at)
    .fromTo(limbs[0], { x: -0.45 }, { x: 0.45, ...st }, at)
    .fromTo(limbs[1], { x: 0.45 }, { x: -0.45, ...st }, at)
    .fromTo(limbs[2], { x: 0.32 }, { x: -0.32, ...st }, at)
    .fromTo(limbs[3], { x: -0.32 }, { x: 0.32, ...st }, at)
    .to(limbs, { x: 0, duration: 0.3, ease: 'power1.out' }, at + dur)
}
const turn = (tl, id, at, y) => tl.to(R[id].rotation, { y, duration: 0.5, ease: 'power2.inOut' }, at)
const sit = (tl, at, down = true) =>
  tl.to([R.sLegL.rotation, R.sLegR.rotation], { x: down ? -PI / 2 : 0, duration: 0.8, ease: 'power2.inOut' }, at)
    .to(R.sBody.position, { y: down ? -0.42 : 0, duration: 0.8, ease: 'power2.inOut' }, at)

export function buildJourney({ camera, target, q, portrait }) {
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
  // Portrait screens are narrow: pull back and centre on the camera's x so both people stay in frame.
  const shot = (at, dur, pos, tgt, ease = 'power2.inOut') => {
    if (portrait) [pos, tgt] = [[pos[0], pos[1] + 0.6, pos[2] + 4.5], [pos[0] - 0.6, tgt[1], tgt[2]]]
    return tl.to(camera.position, { x: pos[0], y: pos[1], z: pos[2], duration: dur, ease }, at)
      .to(target, { x: tgt[0], y: tgt[1], z: tgt[2], duration: dur, ease }, at)
  }
  const door = (x, at, dir = -1) => tl.to(R['door' + x].rotation, { y: (dir * PI) / 2.2, duration: 1, ease: 'power2.out' }, at)
  const cap = (i, inAt, outAt) => {
    if (inAt != null) tl.fromTo(q(`.j-cap-${i}`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out', immediateRender: false }, inAt)
    if (outAt != null) tl.to(q(`.j-cap-${i}`), { autoAlpha: 0, y: -16, duration: 0.7, ease: 'power1.in' }, outAt)
  }
  const show = (sel, at, d = 0.8) => tl.fromTo(q(sel), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: d, ease: 'power3.out', immediateRender: false }, at)
  const hide = (sel, at, d = 0.6) => tl.to(q(sel), { autoAlpha: 0, y: -20, duration: d, ease: 'power1.in' }, at)

  /* 1 · Establishing shot of the cutaway building, then down to the forecourt */
  cap(1, null, 2.2)
  shot(1, 3.5, [0.5, 2.6, 9.5], [0.5, 1.1, -0.5])
  walk(tl, 's', 3.4, 3.4, { x: 5.2 })
  door(6, 5.4)

  /* 2 · Counselling */
  walk(tl, 's', 6.8, 3.2, { x: 10.2 })
  shot(6.6, 3.2, [12, 2.5, 9], [12, 1.1, -1])
  walk(tl, 's', 10, 0.8, { x: 10.75, z: -0.9 })
  sit(tl, 10.8)
  cap(2, 8.5, 16.2)
  shot(11, 4, [12.9, 2.0, 6.2], [13.4, 1, -1])
  tl.to(R.counsellorArmR.rotation, { x: -1.1, duration: 0.7, yoyo: true, repeat: 1 }, 12)
  show('.j-courses', 11.6)
  tl.fromTo(q('.j-course'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, stagger: 0.25, duration: 0.6, immediateRender: false }, 11.9)
    .to(q('.j-course:not(.is-pick)'), { opacity: 0.35, duration: 0.5 }, 13.6)
    .fromTo(q('.j-course.is-pick'), { backgroundColor: 'rgba(165,28,48,0)', color: '#1e2a3a' }, { backgroundColor: 'rgba(165,28,48,1)', color: '#ffffff', duration: 0.5, immediateRender: false }, 13.6)
  hide('.j-courses', 15)
  tl.to(R.counsellorArmR.rotation, { x: -0.9, duration: 0.5 }, 15)
    .to(R.folder.position, { x: 11.35, duration: 1, ease: 'power2.inOut' }, 15.3)
    .to(R.counsellorArmR.rotation, { x: 0, duration: 0.5 }, 16.2)
    .to(R.sArmR.rotation, { x: -1.0, duration: 0.5, yoyo: true, repeat: 1 }, 16.1)
    .to(R.folder.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.2 }, 17)

  /* 3 · Documentation */
  sit(tl, 17, false)
  walk(tl, 's', 17.8, 0.7, { x: 10.6, z: 0.7 })
  walk(tl, 's', 18.5, 3, { x: 19.6 })
  door(18, 19.2)
  shot(18.6, 3.2, [24, 2.5, 9], [24, 1.1, -1])
  walk(tl, 's', 21.5, 1.2, { x: 22.6, z: -0.7 })
  turn(tl, 's', 22.6, PI - 0.6)
  cap(3, 21.5, 28.2)
  tl.fromTo(R.folder2.scale, { x: 0.001, y: 0.001, z: 0.001 }, { x: 1, y: 1, z: 1, duration: 0.4, immediateRender: false }, 22.8)
  shot(23, 4, [23.6, 2.2, 6], [24.4, 1.2, -1.4])
  show('.j-docs', 23.2)
  tl.fromTo(q('.j-doc'), { autoAlpha: 0, y: 40, rotate: -3 }, { autoAlpha: 1, y: 0, rotate: 0, stagger: 0.35, duration: 0.7, ease: 'power3.out', immediateRender: false }, 23.4)
    .fromTo(q('.j-doc-check'), { scale: 0 }, { scale: 1, immediateRender: false, stagger: 0.3, duration: 0.35, ease: 'back.out(3)' }, 25.4)
    .fromTo(q('.j-stamp'), { autoAlpha: 0, scale: 1.8, rotate: -14 }, { autoAlpha: 1, scale: 1, rotate: -8, duration: 0.45, ease: 'power4.in', immediateRender: false }, 27)
    .to(R.folder2.position, { x: 26.6, y: 1.28, duration: 1, ease: 'power2.inOut' }, 27)
  hide('.j-docs', 28)

  /* 4 · Registration */
  turn(tl, 's', 28.4, PI / 2)
  walk(tl, 's', 28.6, 0.8, { z: 0.7 })
  walk(tl, 's', 29.4, 2.6, { x: 31.2 })
  door(30, 29.8)
  shot(29.4, 3, [36.4, 2.3, 7.5], [36.4, 1, -1])
  walk(tl, 's', 32, 1.4, { x: 36.4, z: 0.2 })
  turn(tl, 's', 33.2, PI)
  sit(tl, 33.6)
  cap(4, 32.5, 41.6)
  shot(33.6, 2.4, [37.6, 2.1, 3.9], [36.6, 0.95, -0.9])
  tl.to(R.lid.rotation, { x: -0.25, duration: 1, ease: 'power2.out' }, 34.2)
    .to(R.screen, { emissiveIntensity: 0.9, duration: 0.6 }, 35)
  show('.j-form', 35.4)
  tl.to(q('.j-field i'), { scaleX: 0, stagger: 0.55, duration: 0.5, ease: 'steps(12)' }, 36)
    .to(q('.j-submit'), { scale: 0.94, duration: 0.15, yoyo: true, repeat: 1 }, 39)
    .fromTo(q('.j-success'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, 39.5)
  hide('.j-form', 41.2)

  /* 5 · Admission confirmed */
  sit(tl, 41.6, false)
  turn(tl, 's', 42.2, PI / 2)
  walk(tl, 's', 42.4, 0.6, { z: 0.7 })
  walk(tl, 's', 43, 3, { x: 45.5 })
  door(42, 43.6)
  shot(43, 3.2, [48, 2.5, 9], [48, 1.1, -1])
  walk(tl, 's', 46, 0.8, { x: 47.9, z: -0.5 })
  turn(tl, 's', 46.8, -PI / 2)
  cap(5, 46.5, 53.4)
  shot(47, 3.5, [48.6, 2.0, 6], [48.6, 1.1, -0.8])
  show('.j-toast', 47.2, 0.6)
  show('.j-letter', 48.2, 1)
  hide('.j-toast', 49.4)
  hide('.j-letter', 50.6)
  tl.to(R.letter.position, { x: 47.75, y: 1.05, z: -0.15, duration: 0.8 }, 50.8)
    .to(R.letter.rotation, { x: -1.2, duration: 0.8 }, 50.8)
    .to([R.sArmL.rotation, R.sArmR.rotation], { x: -2.7, duration: 0.7, ease: 'back.out(1.6)' }, 51.6)
    .to(R.letter.position, { y: 2.1, duration: 0.7, ease: 'back.out(1.6)' }, 51.6)
    .to([R.sArmL.rotation, R.sArmR.rotation], { x: 0, duration: 0.6 }, 52.6)
    .to(R.letter.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.3 }, 52.8)

  /* 6 · Campus */
  turn(tl, 's', 53, PI / 2)
  walk(tl, 's', 53.2, 0.6, { z: 0.7 })
  walk(tl, 's', 53.8, 3.6, { x: 57.8 })
  door(54, 54.6)
  shot(54.8, 3, [58, 2.6, 9.5], [59, 1.3, -1])
  tl.to(R.gateA.rotation, { y: 1.45, duration: 1.4, ease: 'power2.inOut' }, 56.2)
    .to(R.gateB.rotation, { y: -1.45, duration: 1.4, ease: 'power2.inOut' }, 56.2)
  walk(tl, 's', 57.4, 5, { x: 69.6 })
  turn(tl, 's', 62.3, PI)
  walk(tl, 's', 62.6, 3.2, { z: -5.2 })
  walk(tl, 'peerA', 56, 9, { x: 71 })
  walk(tl, 'peerB', 56, 9, { x: 63.5 })
  walk(tl, 'peerC', 58, 6, { z: -1.2 })
  cap(6, 57.5, 63.6)
  shot(59.5, 6.5, [65, 7.5, 19], [69, 2.6, -6])
  tl.fromTo(q('.j-final'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power3.out', immediateRender: false }, 64.6)
    .to(q('.j-veil'), { opacity: 1, duration: 1.4 }, 64.4)
    .to({}, { duration: 1.6 })

  return tl
}
