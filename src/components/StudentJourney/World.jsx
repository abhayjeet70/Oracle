import { useMemo } from 'react'
import * as THREE from 'three'
import { Character, LOOKS, peer } from './Characters'
import { Details } from './Details'

const P = Array.from({ length: 12 }, (_, i) => peer(i))

// A red-brick medical college quad. +z points toward the gate, -z toward the main hall.
// Animated props register in R for the GSAP director.
export const R = {}
const reg = (k) => (o) => { if (o) R[k] = o }

/* ---------- procedural textures (no downloads) ---------- */
function canvasTex(size, draw) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  draw(c.getContext('2d'), size)
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}
const rand = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647) })()
const BRICK = canvasTex(512, (g, n) => {
  g.fillStyle = '#cbbfae'
  g.fillRect(0, 0, n, n)
  const tones = ['#9b3d2e', '#a5462f', '#8e3a2b', '#ad5037', '#963f30', '#a24a35']
  for (let r = 0; r < 32; r++) {
    for (let b = -1; b < 13; b++) {
      const x = b * 42 + (r % 2 ? 21 : 0)
      g.fillStyle = tones[Math.floor(rand() * tones.length)]
      g.globalAlpha = 0.85 + rand() * 0.15
      g.fillRect(x + 1, r * 16 + 1, 40, 14)
    }
  }
  g.globalAlpha = 1
})
const GRASS = canvasTex(256, (g, n) => {
  g.fillStyle = '#6f8f4e'
  g.fillRect(0, 0, n, n)
  for (let i = 0; i < 6000; i++) {
    g.fillStyle = ['#7a9a56', '#65844a', '#86a35f', '#5e7c44'][i % 4]
    g.fillRect(rand() * n, rand() * n, 2, 3)
  }
})
const PAVING = canvasTex(256, (g, n) => {
  g.fillStyle = '#b9aea0'
  g.fillRect(0, 0, n, n)
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    g.fillStyle = ['#d8cfc2', '#d2c8ba', '#ddd5c9', '#cfc5b6'][(x + y * 3) % 4]
    g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60)
  }
})
const tex = (t, rx, ry) => { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return c }

const std = (o) => new THREE.MeshStandardMaterial(o)
const M = {
  stone: std({ color: '#ebe4d6', roughness: 0.8 }),
  white: std({ color: '#f6f2ea', roughness: 0.6 }),
  slate: std({ color: '#4b5058', roughness: 0.75 }),
  glass: std({ color: '#26343f', roughness: 0.08, metalness: 0.7 }),
  iron: std({ color: '#1f2226', roughness: 0.5, metalness: 0.6 }),
  copper: std({ color: '#6f9585', roughness: 0.45, metalness: 0.35 }),
  wood: std({ color: '#4a2f22', roughness: 0.6 }),
  crimson: std({ color: '#a51c30', roughness: 0.6 }),
  water: std({ color: '#5f7f8c', roughness: 0.03, metalness: 0.4 }),
  lamp: std({ color: '#fff1cf', emissive: '#ffd890', emissiveIntensity: 0.8 }),
  trunk: std({ color: '#5a4434', roughness: 0.95 }),
  leaves: ['#4f6e3c', '#5d7d45', '#46663a', '#678a4c'].map((c) => std({ color: c, roughness: 0.95 })),
  laptop: std({ color: '#a2a8ae', roughness: 0.35, metalness: 0.6 }),
}

const Bx = ({ p, s, m = M.stone, rot, name }) => (
  <mesh ref={name ? reg(name) : undefined} position={p} rotation={rot} material={m} castShadow receiveShadow>
    <boxGeometry args={s} />
  </mesh>
)
const Brick = ({ p, s, rot }) => {
  const map = useMemo(() => tex(BRICK, s[0] / 2.6, s[1] / 2.4), [s])
  return (
    <mesh position={p} rotation={rot} castShadow receiveShadow>
      <boxGeometry args={s} />
      <meshStandardMaterial map={map} roughness={0.92} />
    </mesh>
  )
}
const Col = ({ p, h = 8.4, r = 0.42 }) => (
  <group position={p}>
    <Bx p={[0, 0.15, 0]} s={[r * 2.6, 0.3, r * 2.6]} />
    <mesh position={[0, 0.3 + h / 2, 0]} material={M.white} castShadow receiveShadow>
      <cylinderGeometry args={[r * 0.9, r, h, 20]} />
    </mesh>
    <Bx p={[0, 0.45 + h, 0]} s={[r * 2.6, 0.3, r * 2.6]} m={M.white} />
  </group>
)
// Gable/pediment prism: triangle of width w and height h, depth d along z.
function Prism({ p, w, h, d, m = M.stone, rot }) {
  const geo = useMemo(() => {
    const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)])
    const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false })
    g.translate(0, 0, -d / 2)
    return g
  }, [w, h, d])
  return <mesh geometry={geo} position={p} rotation={rot} material={m} castShadow receiveShadow />
}
// Window on a wall facing +z (rotate the group for other walls).
const Win = ({ p, w = 1.3, h = 2.2, arch, rot = 0 }) => (
  <group position={p} rotation-y={rot}>
    <Bx p={[0, 0, 0.02]} s={[w, h, 0.05]} m={M.glass} />
    <Bx p={[0, 0, 0.07]} s={[0.07, h, 0.05]} m={M.white} />
    <Bx p={[0, h * 0.1, 0.07]} s={[w, 0.07, 0.05]} m={M.white} />
    <Bx p={[-w / 2 - 0.06, 0, 0.06]} s={[0.12, h + 0.12, 0.12]} m={M.white} />
    <Bx p={[w / 2 + 0.06, 0, 0.06]} s={[0.12, h + 0.12, 0.12]} m={M.white} />
    <Bx p={[0, -h / 2 - 0.1, 0.1]} s={[w + 0.5, 0.16, 0.25]} />
    {arch ? (
      <>
        <mesh position={[0, h / 2, 0.02]} material={M.glass}><circleGeometry args={[w / 2, 24, 0, Math.PI]} /></mesh>
        <mesh position={[0, h / 2, 0.08]} material={M.stone} castShadow><torusGeometry args={[w / 2 + 0.08, 0.1, 8, 24, Math.PI]} /></mesh>
        <Bx p={[0, h / 2 + w / 2 + 0.08, 0.1]} s={[0.24, 0.32, 0.2]} />
      </>
    ) : (
      <Bx p={[0, h / 2 + 0.12, 0.08]} s={[w + 0.4, 0.22, 0.2]} />
    )}
  </group>
)
const Lamp = ({ p }) => (
  <group position={p}>
    <mesh position={[0, 1.8, 0]} material={M.iron} castShadow><cylinderGeometry args={[0.05, 0.08, 3.6, 8]} /></mesh>
    <mesh position={[0, 3.75, 0]} material={M.lamp}><boxGeometry args={[0.32, 0.42, 0.32]} /></mesh>
    <mesh position={[0, 4.05, 0]} material={M.iron}><coneGeometry args={[0.28, 0.25, 4]} /></mesh>
  </group>
)
function Tree({ p, s = 1 }) {
  const blobs = useMemo(() => Array.from({ length: 6 }, (_, i) => [
    (rand() - 0.5) * 2.4, 3.6 + rand() * 1.8, (rand() - 0.5) * 2.4, 1.3 + rand() * 0.9, i % 4,
  ]), [])
  return (
    <group position={p} scale={s}>
      <mesh position={[0, 1.6, 0]} material={M.trunk} castShadow><cylinderGeometry args={[0.16, 0.26, 3.2, 8]} /></mesh>
      {blobs.map(([x, y, z, r, m], i) => (
        <mesh key={i} position={[x, y, z]} material={M.leaves[m]} castShadow receiveShadow>
          <icosahedronGeometry args={[r, 2]} />
        </mesh>
      ))}
    </group>
  )
}
const Bench = ({ p, rot = 0 }) => (
  <group position={p} rotation-y={rot}>
    <Bx p={[0, 0.45, 0]} s={[1.8, 0.08, 0.5]} m={M.wood} />
    <Bx p={[0, 0.8, -0.23]} s={[1.8, 0.4, 0.06]} m={M.wood} />
    <Bx p={[-0.75, 0.22, 0]} s={[0.08, 0.45, 0.45]} m={M.iron} />
    <Bx p={[0.75, 0.22, 0]} s={[0.08, 0.45, 0.45]} m={M.iron} />
  </group>
)

/* ---------- buildings ---------- */
function MainHall() {
  const winX = [-20, -16.5, -13, -9.5, 9.5, 13, 16.5, 20]
  return (
    <group>
      <Bx p={[0, 0.6, -34]} s={[45, 1.2, 14.6]} />
      <Brick p={[0, 6.1, -34]} s={[44, 9.8, 14]} />
      <Bx p={[0, 5.6, -34]} s={[44.3, 0.3, 14.3]} />
      <Bx p={[0, 11.2, -34]} s={[45, 0.6, 15]} />
      <Bx p={[0, 11.75, -34]} s={[44.4, 0.5, 14.4]} />
      <Prism p={[0, 12, -34]} w={14} h={3} d={43} m={M.slate} rot={[0, Math.PI / 2, 0]} />
      {winX.map((x) => (
        <group key={x}>
          <Win p={[x, 3.1, -26.97]} arch />
          <Win p={[x, 8.2, -26.97]} h={2} />
        </group>
      ))}
      {/* portico */}
      <Bx p={[0, 0.75, -24]} s={[17, 1.5, 6.2]} />
      {Array.from({ length: 6 }, (_, i) => {
        const front = -17 - i * 0.65
        return <Bx key={i} p={[0, (i + 1) * 0.125, (front - 21) / 2]} s={[15, (i + 1) * 0.25, front + 21]} />
      })}
      {[-6.25, -3.75, -1.25, 1.25, 3.75, 6.25].map((x) => <Col key={x} p={[x, 1.5, -21.6]} />)}
      {[-6.25, 6.25].map((x) => <Col key={x} p={[x, 1.5, -26.2]} />)}
      <Bx p={[0, 10.95, -24]} s={[16.6, 1.1, 6.4]} m={M.white} />
      <Bx p={[0, 10.5, -20.95]} s={[16.6, 0.12, 0.2]} m={M.crimson} />
      <Prism p={[0, 11.5, -24]} w={17.4} h={3} d={6.6} m={M.white} />
      <Prism p={[0, 11.9, -20.68]} w={13.6} h={2.2} d={0.1} m={M.stone} />
      {/* doors */}
      <Bx p={[0, 3.6, -27.02]} s={[3.6, 4.4, 0.1]} m={M.white} />
      <group ref={reg('doorL')} position={[-1.4, 1.5, -26.9]}><Bx p={[0.7, 2, 0]} s={[1.4, 4, 0.12]} m={M.wood} /></group>
      <group ref={reg('doorR')} position={[1.4, 1.5, -26.9]}><Bx p={[-0.7, 2, 0]} s={[1.4, 4, 0.12]} m={M.wood} /></group>
      <Bx p={[0, 3.5, -27.2]} s={[2.8, 4, 0.05]} m={std({ color: '#f3d9a4', emissive: '#f0c674', emissiveIntensity: 0.5 })} />
      {/* clock tower */}
      <Brick p={[0, 16, -33]} s={[6, 9, 6]} />
      <Bx p={[0, 20.3, -33]} s={[6.6, 0.5, 6.6]} />
      <mesh position={[0, 17, -29.94]} material={M.white}><circleGeometry args={[1.5, 40]} /></mesh>
      <mesh position={[0, 17, -29.9]} material={M.iron}><torusGeometry args={[1.5, 0.08, 8, 40]} /></mesh>
      <Bx p={[0.32, 17.25, -29.88]} s={[0.08, 0.95, 0.03]} m={M.iron} rot={[0, 0, -0.9]} />
      <Bx p={[-0.42, 17.18, -29.88]} s={[0.1, 1.3, 0.03]} m={M.iron} rot={[0, 0, 1.1]} />
      {[[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]].map(([x, z], i) => <Bx key={i} p={[x, 22.3, -33 + z]} s={[0.9, 3.6, 0.9]} m={M.white} />)}
      <Bx p={[0, 24.35, -33]} s={[6.4, 0.5, 6.4]} />
      <mesh position={[0, 25.4, -33]} material={M.white} castShadow><cylinderGeometry args={[2.1, 2.3, 1.6, 8]} /></mesh>
      <mesh position={[0, 26.2, -33]} material={M.copper} castShadow><sphereGeometry args={[2.25, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh position={[0, 29.1, -33]} material={M.copper}><coneGeometry args={[0.18, 1.4, 8]} /></mesh>
    </group>
  )
}

function Wing({ side }) {
  const x = side * 30
  const face = side * 24 // inner façade plane, facing the quad
  const rot = side < 0 ? Math.PI / 2 : -Math.PI / 2
  const zs = [-25, -21.5, -18, -6, -2.5, 1]
  const desk = side < 0 ? 'docs' : 'register'
  return (
    <group>
      <Bx p={[x, 0.4, -12]} s={[12.6, 0.8, 30.6]} />
      <Brick p={[x, 4.6, -12]} s={[30, 8.4, 12]} rot={[0, Math.PI / 2, 0]} />
      <Bx p={[x, 4.7, -12]} s={[12.3, 0.25, 30.3]} />
      <Bx p={[x, 8.9, -12]} s={[12.8, 0.5, 30.8]} />
      <Prism p={[x, 9.15, -12]} w={12.6} h={2.6} d={30.6} m={M.slate} />
      {zs.map((z) => (
        <group key={z}>
          <Win p={[face + side * -0.03, 2.6, z]} rot={rot} arch />
          <Win p={[face + side * -0.03, 6.6, z]} rot={rot} h={1.8} />
        </group>
      ))}
      {/* entrance porch */}
      <Bx p={[face + side * -1.6, 0.2, -12]} s={[3.4, 0.4, 7]} />
      {[-14.6, -9.4].map((z) => <Col key={z} p={[face + side * -3, 0.4, z]} h={4.6} r={0.3} />)}
      <Bx p={[face + side * -1.6, 5.6, -12]} s={[3.6, 0.6, 7]} m={M.white} />
      <Prism p={[face + side * -3.2, 5.9, -12]} w={7} h={1.6} d={0.4} m={M.white} rot={[0, Math.PI / 2, 0]} />
      <Bx p={[face + side * -0.05, 2.4, -12]} s={[0.1, 3.6, 2.2]} m={M.wood} />
      {/* desk under the porch */}
      <group position={[face + side * -1.6, 0.4, -12]}>
        <Bx p={[0, 0.74, 0]} s={[0.9, 0.06, 1.8]} m={M.wood} />
        <Bx p={[0, 0.37, 0]} s={[0.8, 0.72, 1.7]} m={M.wood} />
        {desk === 'register' ? (
          <group position={[0, 0.78, 0]} rotation-y={-Math.PI / 2}>
            <Bx p={[0, 0.01, 0]} s={[0.6, 0.02, 0.42]} m={M.laptop} />
            <group ref={reg('lid')} position={[0, 0.02, -0.2]} rotation-x={Math.PI / 2}>
              <Bx p={[0, 0.2, 0]} s={[0.6, 0.4, 0.015]} m={M.laptop} />
              <mesh position={[0, 0.2, 0.009]}>
                <planeGeometry args={[0.54, 0.34]} />
                <meshStandardMaterial ref={reg('screen')} color="#f4f6f8" emissive="#dfe7ee" emissiveIntensity={0} />
              </mesh>
            </group>
          </group>
        ) : (
          <>
            <Bx p={[0, 0.8, 0.4]} s={[0.32, 0.05, 0.42]} m={M.crimson} />
            <Bx p={[0, 0.79, -0.35]} s={[0.25, 0.02, 0.33]} m={M.white} />
          </>
        )}
      </group>
    </group>
  )
}

function Gate() {
  const leaf = (k, x, dir) => (
    <group ref={reg(k)} position={[x, 0, 40]}>
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[dir * (0.12 + i * 0.24), 1.6, 0]} material={M.iron} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 2.9, 6]} />
        </mesh>
      ))}
      <Bx p={[dir * 1.45, 0.35, 0]} s={[2.9, 0.08, 0.06]} m={M.iron} />
      <Bx p={[dir * 1.45, 2.9, 0]} s={[2.9, 0.08, 0.06]} m={M.iron} />
    </group>
  )
  return (
    <group>
      {[-3.6, 3.6].map((x) => (
        <group key={x}>
          <Brick p={[x, 2.4, 40]} s={[1.3, 4.8, 1.3]} />
          <Bx p={[x, 4.95, 40]} s={[1.6, 0.3, 1.6]} />
          <Lamp p={[x, 4.9, 40]} />
        </group>
      ))}
      <mesh position={[0, 4.6, 40]} material={M.iron}><torusGeometry args={[2.95, 0.07, 8, 40, Math.PI]} /></mesh>
      <Bx p={[0, 7.25, 40]} s={[2.4, 0.5, 0.08]} m={M.crimson} />
      {leaf('gateL', -2.95, 1)}
      {leaf('gateR', 2.95, -1)}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Brick p={[s * 19.2, 0.6, 40]} s={[30, 1.2, 0.5]} />
          <Bx p={[s * 19.2, 1.27, 40]} s={[30.2, 0.14, 0.7]} />
          {Array.from({ length: 60 }, (_, i) => (
            <mesh key={i} position={[s * (4.5 + i * 0.5), 1.95, 40]} material={M.iron}><cylinderGeometry args={[0.02, 0.02, 1.2, 5]} /></mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function Grounds() {
  const grass = useMemo(() => tex(GRASS, 60, 60), [])
  const pave = (rx, ry) => tex(PAVING, rx, ry)
  const paths = useMemo(() => [
    [[0, 0.015, 12.5], [5, 0.03, 57]],
    [[0, 0.015, 6], [44, 0.03, 4]],
    [[-12.5, 0.015, -12], [21, 0.03, 3]],
    [[12.5, 0.015, -12], [21, 0.03, 3]],
    [[0, 0.015, -14.5], [26, 0.03, 5]],
  ].map(([p, s]) => ({ p, s, map: pave(s[0] / 1.5, s[2] / 1.5) })), [])
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[240, 240]} />
        <meshStandardMaterial map={grass} roughness={1} />
      </mesh>
      {paths.map(({ p, s, map }, i) => (
        <mesh key={i} position={p} receiveShadow><boxGeometry args={s} /><meshStandardMaterial map={map} roughness={0.9} /></mesh>
      ))}
      {/* fountain */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.035, 6]} receiveShadow>
        <circleGeometry args={[6.2, 48]} />
        <meshStandardMaterial map={pave(8, 8)} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.35, 6]} material={M.stone} castShadow receiveShadow><cylinderGeometry args={[3.3, 3.4, 0.7, 48]} /></mesh>
      <mesh position={[0, 0.66, 6]} material={M.water}><cylinderGeometry args={[3.0, 3.0, 0.05, 48]} /></mesh>
      <mesh position={[0, 1.1, 6]} material={M.stone} castShadow><cylinderGeometry args={[0.35, 0.5, 1.6, 16]} /></mesh>
      <mesh position={[0, 1.95, 6]} material={M.stone} castShadow><cylinderGeometry args={[1.2, 0.5, 0.35, 32]} /></mesh>
      <mesh position={[0, 2.14, 6]} material={M.water}><cylinderGeometry args={[1.05, 1.05, 0.04, 32]} /></mesh>
      <mesh position={[0, 2.5, 6]} material={M.stone}><sphereGeometry args={[0.22, 16, 12]} /></mesh>
      {[[-5.4, 3.6], [5.4, 3.6], [-5.4, 8.4], [5.4, 8.4]].map(([x, z], i) => <Bench key={i} p={[x, 0, z]} rot={x < 0 ? Math.PI / 2 : -Math.PI / 2} />)}
      {[34, 26, 18, -4, -10].map((z) => [-3.3, 3.3].map((x) => <Lamp key={x + ':' + z} p={[x, 0, z]} />))}
      {[[-10, 30], [10, 30], [-17, 21], [17, 21], [-12, -3], [12, -4], [-19, 10], [19, 11], [-40, -8, 1.3], [40, -6, 1.3], [-38, 22, 1.4], [38, 24, 1.2], [-9, 47], [9, 48], [-28, 33, 1.2], [27, 31, 1.1], [-46, 8, 1.4], [46, 10, 1.4], [-26, -40, 1.5], [26, -40, 1.5]]
        .map(([x, z, s = 1], i) => <Tree key={i} p={[x, 0, z]} s={s} />)}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Bx p={[s * 6.5, 0.45, 22]} s={[1.2, 0.9, 30]} m={M.leaves[2]} />
        </group>
      ))}
    </group>
  )
}

export function World() {
  return (
    <group>
      <Grounds />
      <MainHall />
      <Wing side={-1} />
      <Wing side={1} />
      <Gate />
      {/* people: one student throughout, plus staff and other students */}
      <Character id="s" p={[0, 0, 46]} yaw={Math.PI} look={LOOKS.student} />
      <Character id="counsellor" p={[-4.6, 0, 9]} yaw={Math.PI / 2} look={LOOKS.counsellor} />
      <Character id="officer" p={[-23.2, 0.4, -12.3]} yaw={Math.PI / 2} look={LOOKS.officer} />
      <Character id="registrar" p={[23.2, 0.4, -11.7]} yaw={-Math.PI / 2} look={LOOKS.registrar} />
      <Character id="peerA" p={[-20, 0, 6]} yaw={Math.PI / 2} look={P[0]} />
      <Character id="peerB" p={[20, 0, 5.4]} yaw={-Math.PI / 2} look={P[1]} />
      <Character id="peerC" p={[1.2, 0, -14]} yaw={0} look={P[2]} />
      <Character id="peerD" p={[-1.2, 0, 30]} yaw={Math.PI} look={P[3]} />
      {/* campus life: small groups talking, reading the notice boards, at the café */}
      {[
        [-14.2, 18, 0.9, 4, 0.5], [-12.9, 19.3, -2.3, 5, 0.35], [-14.6, 19.6, 2.6, 6, 0.45],
        [12.6, 17.6, 0.8, 7, 0.5], [13.9, 18.9, -2.2, 8, 0.4],
        [-8.6, -16, 1.2, 9, 0.45], [-7.2, -15.4, -1.9, 10, 0.35],
        [-19.4, -2.2, -Math.PI / 2, 11, 0], [19.4, -2.8, Math.PI / 2, 0, 0],
        [9.4, 33.6, -0.6, 2, 0.3], [-9, 26, 1.7, 1, 0.3],
      ].map(([x, z, yaw, look, talk], i) => (
        <Character key={i} id={'crowd' + i} p={[x, 0, z]} yaw={yaw} look={P[look]} talk={talk} />
      ))}
      <Details />
    </group>
  )
}
