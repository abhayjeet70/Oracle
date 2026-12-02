import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Campus life: flowers, flags, banners, books, notice board, bikes, café. All procedural.
const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...o })
const iron = std('#22262b', { metalness: 0.5, roughness: 0.45 })
const wood = std('#6b4428')
const white = std('#f6f3ec')
const BOOKS = ['#c0392b', '#2e86de', '#f39c12', '#27ae60', '#8e44ad', '#16a085', '#e84393', '#f1c40f', '#34495e'].map((c) => std(c, { roughness: 0.6 }))

const canvasTex = (w, h, draw) => {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}
const serif = (px) => `600 ${px}px "Fraunces", "Libre Caslon Text", Georgia, serif`

const B = ({ p, s, m, rot }) => (
  <mesh position={p} rotation={rot} material={m} castShadow receiveShadow><boxGeometry args={s} /></mesh>
)

/* flowers: one instanced mesh for every bloom on campus */
const BLOOM = ['#e63946', '#ffb703', '#ff6fa3', '#9b5de5', '#ffffff', '#fb8500', '#f15bb5']
function Flowers({ beds }) {
  const ref = useRef()
  const pts = useMemo(() => {
    let s = 11
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    const out = []
    for (const [x, z, w, d, n] of beds) for (let i = 0; i < n; i++) out.push([x + (r() - 0.5) * w, 0.4 + r() * 0.16, z + (r() - 0.5) * d, 0.032 + r() * 0.028, BLOOM[Math.floor(r() * BLOOM.length)]])
    return out
  }, [beds])
  useLayoutEffect(() => {
    const m = new THREE.Matrix4(), c = new THREE.Color()
    pts.forEach(([x, y, z, sc, col], i) => {
      ref.current.setMatrixAt(i, m.makeScale(sc, sc * 0.55, sc).setPosition(x, y, z)) // flattened: reads as a bloom, not a ball
      ref.current.setColorAt(i, c.set(col))
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.instanceColor.needsUpdate = true
  }, [pts])
  return (
    <group>
      {beds.map(([x, z, w, d], i) => (
        <group key={i}>
          <B p={[x, 0.14, z]} s={[w + 0.3, 0.28, d + 0.3]} m={std('#b9ab95')} />
          <B p={[x, 0.29, z]} s={[w, 0.04, d]} m={std('#4a3426', { roughness: 1 })} />
          <mesh position={[x, 0.33, z]} scale={[w * 0.5, 0.2, d * 0.5]} material={std('#2f5f2c', { roughness: 0.95 })}><sphereGeometry args={[1, 12, 6]} /></mesh>
        </group>
      ))}
      <instancedMesh ref={ref} args={[null, null, pts.length]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial roughness={0.55} />
      </instancedMesh>
    </group>
  )
}

function Flag({ p, h = 9 }) {
  const cloth = useRef()
  const tex = useMemo(() => canvasTex(300, 200, (g, w, hh) => {
    ;[['#ff9933', 0], ['#ffffff', 1], ['#138808', 2]].forEach(([c, i]) => { g.fillStyle = c; g.fillRect(0, (i * hh) / 3, w, hh / 3) })
    g.strokeStyle = '#000080'; g.lineWidth = 4
    g.beginPath(); g.arc(w / 2, hh / 2, 28, 0, Math.PI * 2); g.stroke()
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; g.beginPath(); g.moveTo(w / 2, hh / 2); g.lineTo(w / 2 + Math.cos(a) * 28, hh / 2 + Math.sin(a) * 28); g.lineWidth = 1.5; g.stroke() }
  }), [])
  const geo = useMemo(() => new THREE.PlaneGeometry(2.4, 1.6, 16, 6).translate(1.2, 0, 0), [])
  const base = useMemo(() => geo.attributes.position.array.slice(), [geo])
  useFrame(({ clock }) => {
    const a = geo.attributes.position.array, t = clock.elapsedTime
    for (let i = 0; i < a.length; i += 3) a[i + 2] = Math.sin(base[i] * 2.2 - t * 3.2) * 0.12 * (base[i] / 2.4)
    geo.attributes.position.needsUpdate = true
  })
  return (
    <group position={p}>
      <B p={[0, 0.3, 0]} s={[1.4, 0.6, 1.4]} m={white} />
      <mesh position={[0, h / 2, 0]} material={iron} castShadow><cylinderGeometry args={[0.06, 0.09, h, 10]} /></mesh>
      <mesh position={[0, h + 0.05, 0]} material={std('#d4a72c', { metalness: 0.7, roughness: 0.3 })}><sphereGeometry args={[0.14, 12, 8]} /></mesh>
      <mesh ref={cloth} geometry={geo} position={[0.05, h - 0.95, 0]} castShadow>
        <meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.8} />
      </mesh>
    </group>
  )
}

// Big banner across the portico + vertical pennants on lamp posts.
function Banners() {
  const welcome = useMemo(() => canvasTex(1600, 260, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0)
    gr.addColorStop(0, '#8f1426'); gr.addColorStop(0.5, '#b3203a'); gr.addColorStop(1, '#8f1426')
    g.fillStyle = gr; g.fillRect(0, 0, w, h)
    g.fillStyle = '#f2c14e'; g.fillRect(0, 14, w, 6); g.fillRect(0, h - 20, w, 6)
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'
    g.font = serif(96); g.fillText('Welcome, Batch of 2026', w / 2, h / 2 - 14)
    g.font = '600 34px "Plus Jakarta Sans", Arial, sans-serif'; g.fillStyle = '#ffe3a1'
    g.fillText('MBBS  ·  BDS  ·  BAMS  ·  BHMS  ·  MD / MS', w / 2, h / 2 + 72)
  }), [])
  const pennant = useMemo(() => ['#b3203a', '#1f5fa8', '#f2a541', '#2a9d8f'].map((c, i) => canvasTex(120, 300, (g, w, h) => {
    g.fillStyle = c; g.fillRect(0, 0, w, h)
    g.fillStyle = 'rgba(255,255,255,.9)'; g.textAlign = 'center'
    g.font = serif(64); g.fillText(['O', '✚', '★', '♥'][i], w / 2, 120)
    g.font = '700 22px Arial'; g.fillText(['ORACLE', 'HEALTH', 'MERIT', 'CARE'][i], w / 2, 200)
  })), [])
  // pennants only on the avenue lamps: the others sit right in front of journey cameras
  const lamps = [34, 26].flatMap((z, i) => [[-3.3, z, i], [3.3, z, i + 1]])
  return (
    <group>
      <mesh position={[0, 9.15, -20.82]}><planeGeometry args={[13, 2.1]} /><meshStandardMaterial map={welcome} roughness={0.7} /></mesh>
      {lamps.map(([x, z, i]) => (
        <group key={x + ':' + z} position={[x + (x < 0 ? 0.32 : -0.32), 2.75, z]}>
          <mesh rotation-y={x < 0 ? Math.PI / 2 : -Math.PI / 2} castShadow>
            <planeGeometry args={[0.55, 1.4]} />
            <meshStandardMaterial map={pennant[i % 4]} side={THREE.DoubleSide} roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

const BookStack = ({ p, n = 4, rot = 0 }) => (
  <group position={p} rotation-y={rot}>
    {Array.from({ length: n }, (_, i) => (
      <B key={i} p={[((i * 7) % 3 - 1) * 0.015, 0.025 + i * 0.05, 0]} s={[0.26 - (i % 2) * 0.03, 0.045, 0.19]} m={BOOKS[(i * 4 + Math.round(p[0] * 3) + 9) % BOOKS.length]} rot={[0, (i % 3) * 0.12, 0]} />
    ))}
  </group>
)

// Help desk by the fountain: table, brochures, books, a standee.
function HelpDesk({ p, rot = 0 }) {
  const sign = useMemo(() => canvasTex(300, 520, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1f5fa8'); gr.addColorStop(1, '#13355f')
    g.fillStyle = gr; g.fillRect(0, 0, w, h)
    g.fillStyle = '#f2c14e'; g.fillRect(0, 0, w, 12)
    g.fillStyle = '#fff'; g.textAlign = 'center'
    g.font = serif(44); g.fillText('Admission', w / 2, 120); g.fillText('Help Desk', w / 2, 175)
    g.font = '500 24px Arial'; g.fillStyle = '#d6e6ff'
    ;['NEET UG · PG', 'Choice filling', 'Documents', 'Scholarships'].forEach((t, i) => g.fillText(t, w / 2, 270 + i * 48))
  }), [])
  return (
    <group position={p} rotation-y={rot}>
      <B p={[0, 0.74, 0]} s={[1.9, 0.06, 0.8]} m={white} />
      <B p={[0, 0.37, 0.37]} s={[1.9, 0.72, 0.04]} m={std('#b3203a')} />
      {[-0.85, 0.85].map((x) => <B key={x} p={[x, 0.37, -0.3]} s={[0.05, 0.72, 0.05]} m={iron} />)}
      <BookStack p={[-0.6, 0.77, 0]} n={5} />
      <BookStack p={[0.55, 0.77, -0.1]} n={3} rot={0.4} />
      {[0, 1, 2].map((i) => <B key={i} p={[-0.05 + i * 0.2, 0.78, 0.15]} s={[0.15, 0.01, 0.21]} m={BOOKS[i + 3]} rot={[0, 0.2 * i - 0.2, 0]} />)}
      <group position={[1.4, 0, 0.1]}>
        <mesh position={[0, 0.95, 0]} castShadow><planeGeometry args={[0.6, 1.04]} /><meshStandardMaterial map={sign} side={THREE.DoubleSide} /></mesh>
        <B p={[0, 0.03, 0]} s={[0.4, 0.06, 0.3]} m={iron} />
        <B p={[0, 0.2, -0.02]} s={[0.04, 0.4, 0.04]} m={iron} />
      </group>
    </group>
  )
}

function NoticeBoard({ p, rot = 0 }) {
  const tex = useMemo(() => canvasTex(640, 400, (g, w, h) => {
    g.fillStyle = '#b5835a'; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 2500; i++) { g.fillStyle = i % 2 ? '#a4744d' : '#c2916a'; g.fillRect(Math.random() * w, Math.random() * h, 2, 2) }
    const posters = [['#ffffff', 'NEET UG', 'Round 2 results'], ['#f2c14e', 'Anatomy', 'Dissection lab: Mon'], ['#ff8fab', 'Fresher’s', 'Welcome eve 6 pm'], ['#8ecae6', 'Library', 'Open till 10 pm'], ['#b9fbc0', 'Blood', 'Donation camp'], ['#ffd6a5', 'Hostel', 'Allotment list']]
    posters.forEach(([c, t, s], i) => {
      const x = 24 + (i % 3) * 205, y = 24 + Math.floor(i / 3) * 190
      g.save(); g.translate(x + 90, y + 80); g.rotate((i % 2 ? 1 : -1) * 0.04); g.fillStyle = c; g.fillRect(-90, -80, 180, 160)
      g.fillStyle = '#c0392b'; g.beginPath(); g.arc(0, -70, 6, 0, 7); g.fill()
      g.fillStyle = '#1e2a3a'; g.textAlign = 'center'; g.font = serif(30); g.fillText(t, 0, -18)
      g.font = '18px Arial'; g.fillText(s, 0, 20); g.restore()
    })
  }), [])
  return (
    <group position={p} rotation-y={rot}>
      <B p={[0, 1.55, 0]} s={[2.5, 1.65, 0.1]} m={wood} />
      <mesh position={[0, 1.55, 0.056]}><planeGeometry args={[2.3, 1.45]} /><meshStandardMaterial map={tex} /></mesh>
      <B p={[0, 2.46, 0.08]} s={[2.7, 0.12, 0.3]} m={std('#2f3a47')} />
      {[-1.1, 1.1].map((x) => <B key={x} p={[x, 0.4, 0]} s={[0.1, 0.8, 0.1]} m={wood} />)}
    </group>
  )
}

function Bike({ p, rot = 0, color }) {
  const frame = std(color, { metalness: 0.3, roughness: 0.4 })
  return (
    <group position={p} rotation-y={rot}>
      {[-0.52, 0.52].map((z) => (
        <mesh key={z} position={[0, 0.34, z]} rotation-y={Math.PI / 2} material={iron} castShadow><torusGeometry args={[0.32, 0.03, 8, 24]} /></mesh>
      ))}
      <B p={[0, 0.5, 0]} s={[0.05, 0.05, 1.0]} m={frame} rot={[0.15, 0, 0]} />
      <B p={[0, 0.62, -0.18]} s={[0.05, 0.55, 0.05]} m={frame} rot={[-0.3, 0, 0]} />
      <B p={[0, 0.66, 0.45]} s={[0.05, 0.6, 0.05]} m={frame} rot={[0.3, 0, 0]} />
      <B p={[0, 0.9, -0.24]} s={[0.12, 0.05, 0.24]} m={iron} />
      <B p={[0, 0.96, 0.53]} s={[0.55, 0.04, 0.04]} m={iron} />
    </group>
  )
}

function Cafe({ p }) {
  const cols = ['#e63946', '#f4a261', '#2a9d8f', '#457b9d']
  return (
    <group position={p}>
      {[[-2.2, -2], [2.2, -1.6], [-1.8, 2.4], [2.4, 2.6]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 2.35, 0]} castShadow material={std(cols[i], { side: THREE.DoubleSide })}><coneGeometry args={[1.5, 0.6, 8, 1, true]} /></mesh>
          <mesh position={[0, 1.2, 0]} material={white}><cylinderGeometry args={[0.03, 0.03, 2.4, 6]} /></mesh>
          <mesh position={[0, 0.72, 0]} material={white} castShadow><cylinderGeometry args={[0.5, 0.5, 0.04, 20]} /></mesh>
          <mesh position={[0, 0.36, 0]} material={iron}><cylinderGeometry args={[0.04, 0.2, 0.72, 8]} /></mesh>
          <BookStack p={[0.15, 0.74, 0.1]} n={2 + (i % 2)} rot={i} />
          <mesh position={[-0.2, 0.8, -0.1]} material={std('#ffffff')}><cylinderGeometry args={[0.04, 0.035, 0.1, 10]} /></mesh>
          {[0, 1, 2].map((k) => {
            const a = (k / 3) * Math.PI * 2 + i
            return <B key={k} p={[Math.cos(a) * 0.85, 0.42, Math.sin(a) * 0.85]} s={[0.4, 0.05, 0.4]} m={std(cols[(i + k + 1) % 4])} />
          })}
        </group>
      ))}
      <group position={[0, 0, -5]}>
        <B p={[0, 1.2, 0]} s={[3.2, 2.4, 1.6]} m={std('#f1faee')} />
        <B p={[0, 2.55, 0.2]} s={[3.6, 0.3, 2.2]} m={std('#e63946')} />
        <B p={[0, 1.1, 0.82]} s={[2.6, 0.9, 0.04]} m={std('#2b2d42', { roughness: 0.2 })} />
      </group>
    </group>
  )
}

export function Details() {
  const beds = useMemo(() => [
    [-6.5, 22, 1.4, 30, 700], [6.5, 22, 1.4, 30, 700], // hedges become flower borders
    [-11, -18.4, 7, 1.6, 240], [11, -18.4, 7, 1.6, 240], // in front of the main hall
    [-9, 6, 2.2, 2.2, 110], [9, 6, 2.2, 2.2, 110],
    [-21.8, -6.8, 1.6, 4, 140], [-21.8, -17.2, 1.6, 4, 140], [21.8, -6.8, 1.6, 4, 140], [21.8, -17.2, 1.6, 4, 140],
  ], [])
  return (
    <group>
      <Flowers beds={beds} />
      <Flag p={[-9.5, 0, -19.6]} />
      <Banners />
      <HelpDesk p={[-6.8, 0, 9.4]} rot={Math.PI / 2} />
      <NoticeBoard p={[-20.8, 0, -2.5]} rot={Math.PI / 2} />
      <NoticeBoard p={[20.8, 0, -2.5]} rot={-Math.PI / 2} />
      {['#e63946', '#2a9d8f', '#f4a261', '#457b9d', '#9b5de5'].map((c, i) => <Bike key={c} p={[8 + i * 0.7, 0, 36]} rot={0.15} color={c} />)}
      <Cafe p={[16, 0, 20]} />
      {[[-5.4, 3.6], [5.4, 8.4]].map(([x, z]) => <BookStack key={x} p={[x, 0.49, z]} n={3} rot={0.3} />)}
      <BookStack p={[-5.4, 0.49, 8.0]} n={2} />
    </group>
  )
}
