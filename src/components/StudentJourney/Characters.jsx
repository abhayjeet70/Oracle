import { useLayoutEffect, useMemo, useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Mixamo-rigged body (three.js example asset) dressed procedurally: every vertex is painted by where
// it sits in the bind pose (head, torso, sleeves, legs, feet), so clothes deform with the mocap exactly.
const MODEL = '/models/Xbot.glb'
useGLTF.preload(MODEL)

export const CH = {} // id -> { group, mixer, idle, walk, run, nod, shake, prev, w, r }
const STRIDE = 1.55 // metres per walk cycle
const RUN_STRIDE = 2.7 // metres per run cycle

export const LOOKS = {
  student: { skin: '#b97b52', hair: '#17110d', shirt: '#f7f7f4', pants: '#2f5b92', shoes: '#16171a', sole: '#f2f2f2', belt: '#3a2a20', bag: '#141518' },
  counsellor: { skin: '#a86f48', hair: '#2a211c', shirt: '#ffffff', pants: '#2a3140', shoes: '#2b1d16', sole: '#2b1d16', belt: '#1c1c1c', coat: true, longSleeve: true },
  officer: { skin: '#c48f69', hair: '#151515', shirt: '#9cc3e6', pants: '#38404d', shoes: '#231a14', sole: '#231a14', belt: '#1c1c1c', longSleeve: true },
  registrar: { skin: '#8d5a3b', hair: '#0f0f0f', shirt: '#e9d7b9', pants: '#5a4636', shoes: '#231a14', sole: '#231a14', belt: '#1c1c1c', longSleeve: true, longHair: true },
}
const PEERS = [
  ['#e8a33d', '#3b6fb0', '#a0603e', '#e35d5b'],
  ['#4fa3a5', '#24324a', '#c78b62', '#f2c14e'],
  ['#d9576f', '#5b7fb8', '#7a4a32', '#3d8f6b'],
  ['#7b61c4', '#2c4f7c', '#b77a55', '#ef8a3c'],
  ['#58a55c', '#1f2c3d', '#d1a07a', '#c13c4a'],
  ['#f0d45c', '#41628f', '#93603f', '#2f6fd6'],
]
export const peer = (i, extra = {}) => {
  const [shirt, pants, skin, bag] = PEERS[i % PEERS.length]
  return { skin, hair: '#1a130f', shirt, pants, shoes: '#ffffff', sole: '#d8d8d8', belt: '#2b2b2b', bag, longHair: i % 2 === 1, ...extra }
}

const c = new THREE.Color()
function paint(x, y, z, L) {
  const ax = Math.abs(x)
  if (y < 0.1) return y < 0.022 ? L.sole : L.shoes
  if (y > 1.53 && ax < 0.13) {
    if (y > 1.72 || (y > 1.6 && z < -0.02)) return L.hair
    return L.skin
  }
  if (L.longHair && y > 1.36 && z < -0.07 && ax < 0.12) return L.hair
  if (y > 1.3 && ax > 0.15) { // arms (bind pose is a T-pose)
    if (ax > 0.7) return L.skin // hands
    if (L.coat) return '#fbfbfb'
    return ax > (L.longSleeve ? 0.68 : 0.3) ? L.skin : L.shirt
  }
  if (y > 1.49 && ax < 0.07 && z > -0.05) return L.skin // neck
  if (L.coat && y > 0.56) return z > 0.02 && ax < 0.03 && y > 1.0 ? L.shirt : '#fbfbfb'
  if (y > 1.0) return L.shirt
  if (y > 0.972) return L.belt
  return L.pants
}

function dress(root, L) {
  root.traverse((o) => {
    if (!o.isMesh) return
    o.castShadow = true
    o.receiveShadow = true
    // weld the mannequin's panel seams so clothes shade as smooth fabric, not armour plates
    let g = o.geometry.clone()
    g.deleteAttribute('uv')
    g.deleteAttribute('normal')
    g = mergeVertices(g, 1e-4)
    g.computeVertexNormals()
    const pos = g.attributes.position
    if (o.name.includes('Joints')) tuckHipJoint(g)
    const col = new Float32Array(pos.count * 3)
    for (let i = 0; i < pos.count; i++) {
      c.set(paint(pos.getX(i), pos.getY(i), pos.getZ(i), L)).toArray(col, i * 3)
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    o.geometry = g
    o.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0 })
  })
}

// The joint shell's hip/spine spheres bulge through a T-shirt; pull them inside the body.
function tuckHipJoint(g) {
  const pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight
  for (let i = 0; i < pos.count; i++) {
    let best = 0
    for (let k = 1; k < 4; k++) if (sw.getComponent(i, k) > sw.getComponent(i, best)) best = k
    if (si.getComponent(i, best) > 3) continue // only Hips, Spine, Spine1, Spine2
    pos.setXYZ(i, pos.getX(i) * 0.8, pos.getY(i), pos.getZ(i) * 0.8)
  }
  g.computeVertexNormals()
}

// Backpack in Spine2's local space (centimetres: the armature is scaled by 0.01).
const bagMat = (col) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 })
function addBackpack(root, color) {
  let spine
  root.traverse((o) => { if (o.isBone && o.name.endsWith('Spine2')) spine = o })
  if (!spine) return
  const m = bagMat(color)
  const trim = bagMat('#3a3d44')
  const g = new THREE.Group()
  const box = (s, p, mat = m, r, round = 0) => {
    const b = new THREE.Mesh(round ? new RoundedBoxGeometry(...s, 3, round) : new THREE.BoxGeometry(...s), mat)
    b.position.set(...p)
    if (r) b.rotation.set(...r)
    b.castShadow = true
    g.add(b)
  }
  box([30, 40, 12], [0, -8, -18], m, null, 4.5)
  box([23, 15, 5], [0, -16, -25], m, null, 2.2) // front pocket
  box([24, 1.2, 1.2], [0, -8.5, -27.6], trim) // pocket zip
  box([6, 4, 3], [0, 13, -14], trim, [0.4, 0, 0], 1) // grab handle
  for (const s of [-1, 1]) {
    box([4.5, 2, 22], [s * 9.5, 14.2, -2], m, [0.08, 0, 0], 0.9) // over the shoulder
    box([4.5, 24, 1.8], [s * 9.5, 2, 13.4], m, [-0.12, 0, 0], 0.9) // down the chest
  }
  spine.add(g)
}

// Hair volume and eyes in Head's local space (cm). Head centre sits ~9cm above the bone.
const eyeMat = new THREE.MeshStandardMaterial({ color: '#141010', roughness: 0.3 })
const eyeGeo = new THREE.SphereGeometry(1.05, 10, 8)
function addHead(root, L) {
  let head
  root.traverse((o) => { if (o.isBone && /Head$/.test(o.name)) head = o })
  if (!head) return
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(1, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.56),
    new THREE.MeshStandardMaterial({ color: L.hair, roughness: 0.85 }),
  )
  hair.scale.set(9.9, 12.4, 11.6)
  hair.position.set(0, 9.6, 0.2)
  hair.rotation.x = -0.42 // fringe up front, more coverage at the back
  hair.castShadow = true
  head.add(hair)
  if (L.longHair) {
    const tail = new THREE.Mesh(new THREE.CapsuleGeometry(5.5, 12, 4, 12), hair.material)
    tail.position.set(0, 0, -9)
    tail.rotation.x = 0.2
    head.add(tail)
  }
  const brow = new THREE.MeshStandardMaterial({ color: L.hair, roughness: 0.9 })
  for (const s of [-1, 1]) {
    const e = new THREE.Mesh(eyeGeo, eyeMat)
    e.position.set(s * 3.2, 8.4, 12.9)
    e.scale.set(1, 1.25, 0.6)
    head.add(e)
    const b = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.7, 1), brow)
    b.position.set(s * 3.2, 10.6, 12.9)
    b.rotation.z = s * -0.12
    head.add(b)
  }
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.35, 6, 12, Math.PI), new THREE.MeshStandardMaterial({ color: '#7a3b32' }))
  mouth.position.set(0, 2.6, 13.2)
  mouth.rotation.z = Math.PI // a small smile
  head.add(mouth)
}

export function Character({ id, p, yaw = 0, look = LOOKS.student, talk = 0 }) {
  const { scene, animations } = useGLTF(MODEL)
  const group = useRef()
  const obj = useMemo(() => {
    const o = clone(scene)
    dress(o, look)
    if (look.bag) addBackpack(o, look.bag)
    addHead(o, look)
    return o
  }, [scene, look])

  useLayoutEffect(() => {
    const mixer = new THREE.AnimationMixer(obj)
    const clip = (n) => animations.find((a) => a.name === n)
    const act = (n) => mixer.clipAction(clip(n))
    const add = (n) => {
      const a = mixer.clipAction(THREE.AnimationUtils.makeClipAdditive(clip(n).clone()))
      a.blendMode = THREE.AdditiveAnimationBlendMode
      return a
    }
    const idle = act('idle'), walk = act('walk'), run = act('run'), nodA = add('agree'), shakeA = add('headShake')
    ;[idle, walk, run, nodA, shakeA].forEach((a) => a.play())
    walk.timeScale = run.timeScale = 0 // gait time is driven by distance travelled: no foot sliding, and scrolling back reverses it
    idle.time = Math.random() * idle.getClip().duration // de-sync the crowd
    nodA.time = Math.random() * nodA.getClip().duration
    CH[id] = { group: group.current, mixer, idle, walk, run, nodA, shakeA, prev: group.current.position.clone(), w: 0, r: 0, rm: { v: 0 }, nod: { v: talk }, shake: { v: 0 } }
    return () => { mixer.stopAllAction(); delete CH[id] }
  }, [obj, animations, id, talk])

  return (
    <group ref={group} position={p} rotation-y={yaw}>
      <primitive object={obj} />
    </group>
  )
}

const wrap = (t, d) => ((t % d) + d) % d
export function updateCharacters(delta) {
  const k = Math.min(1, delta * 7)
  for (const ch of Object.values(CH)) {
    const g = ch.group
    const dx = g.position.x - ch.prev.x
    const dz = g.position.z - ch.prev.z
    const s = dx * Math.sin(g.rotation.y) + dz * Math.cos(g.rotation.y) // signed distance along facing
    ch.prev.copy(g.position)
    const speed = Math.abs(s) / Math.max(delta, 1e-3)
    const wd = ch.walk.getClip().duration, rd = ch.run.getClip().duration
    ch.walk.time = wrap(ch.walk.time + (s / STRIDE) * wd, wd)
    ch.run.time = wrap(ch.run.time + (s / RUN_STRIDE) * rd, rd)
    ch.w += ((speed > 0.2 ? 1 : 0) - ch.w) * k
    ch.r = ch.rm.v // run is chosen by the timeline, not inferred from scrubbed speed
    ch.idle.setEffectiveWeight(1 - ch.w)
    ch.walk.setEffectiveWeight(ch.w * (1 - ch.r))
    ch.run.setEffectiveWeight(ch.w * ch.r)
    ch.nodA.setEffectiveWeight(ch.nod.v)
    ch.shakeA.setEffectiveWeight(ch.shake.v)
    ch.mixer.update(delta)
  }
}
