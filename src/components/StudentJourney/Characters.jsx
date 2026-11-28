import { useLayoutEffect, useMemo, useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { AdditiveAnimationBlendMode, AnimationMixer, AnimationUtils } from 'three'

// Rigged, motion-captured mannequin (three.js example asset, Mixamo animations).
const MODEL = '/models/Xbot.glb'
useGLTF.preload(MODEL)

export const CH = {} // id -> { group, mixer, idle, walk, agree, prev, w, nod }
const STRIDE = 1.55 // metres covered by one full walk cycle

export function Character({ id, p, yaw = 0, body, joints }) {
  const { scene, animations } = useGLTF(MODEL)
  const group = useRef()
  const obj = useMemo(() => {
    const c = clone(scene)
    c.traverse((o) => {
      if (!o.isMesh) return
      o.castShadow = o.receiveShadow = true
      o.material = o.material.clone()
      o.material.color.set(o.material.name.includes('Joints') ? joints : body)
      o.material.roughness = 0.5
      o.material.metalness = 0.05
    })
    return c
  }, [scene, body, joints])

  useLayoutEffect(() => {
    const mixer = new AnimationMixer(obj)
    const clip = (n) => animations.find((a) => a.name === n)
    const idle = mixer.clipAction(clip('idle'))
    const walk = mixer.clipAction(clip('walk'))
    const agree = mixer.clipAction(AnimationUtils.makeClipAdditive(clip('agree').clone()))
    agree.blendMode = AdditiveAnimationBlendMode
    ;[idle, walk, agree].forEach((a) => a.play())
    walk.timeScale = 0 // walk time is driven by distance travelled, so feet never slide and scrolling back reverses the gait
    walk.setEffectiveWeight(0)
    agree.setEffectiveWeight(0)
    CH[id] = { group: group.current, mixer, idle, walk, agree, prev: group.current.position.clone(), w: 0, nod: { v: 0 } }
    return () => { mixer.stopAllAction(); delete CH[id] }
  }, [obj, animations, id])

  return (
    <group ref={group} position={p} rotation-y={yaw}>
      <primitive object={obj} />
    </group>
  )
}

export function updateCharacters(delta) {
  for (const c of Object.values(CH)) {
    const g = c.group
    const dx = g.position.x - c.prev.x
    const dz = g.position.z - c.prev.z
    const s = dx * Math.sin(g.rotation.y) + dz * Math.cos(g.rotation.y) // signed distance along facing
    c.prev.copy(g.position)
    const dur = c.walk.getClip().duration
    c.walk.time = (((c.walk.time + (s / STRIDE) * dur) % dur) + dur) % dur
    const moving = Math.abs(s) / Math.max(delta, 1e-3) > 0.2 ? 1 : 0
    c.w += (moving - c.w) * Math.min(1, delta * 7)
    c.walk.setEffectiveWeight(c.w)
    c.idle.setEffectiveWeight(1 - c.w)
    c.agree.setEffectiveWeight(c.nod.v)
    c.mixer.update(delta)
  }
}
