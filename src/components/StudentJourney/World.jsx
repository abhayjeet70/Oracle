import { RoundedBox } from '@react-three/drei'

// Architectural-model cutaway: rooms in a row along +x, camera looks toward -z.
// Every animated object registers itself in R so the GSAP director can reach it.
export const R = {}
const reg = (k) => (o) => { if (o) R[k] = o }

export const C = {
  crimson: '#a51c30', crimsonDeep: '#7d1424', ink: '#1e2a3a', wall: '#f1f0ed', wall2: '#e7e5e0',
  oak: '#c4a07c', walnut: '#5e4232', stone: '#d6d3cc', paving: '#cbc6bc', lawn: '#9fae8a',
  metal: '#2b2f36', skin: '#a8714f', hair: '#1a1411', glass: '#b9cdd8',
}
// Room centres. Partitions sit halfway between them.
export const X = { forecourt: 0, counsel: 12, docs: 24, register: 36, office: 48, campus: 66 }
const PARTS = [6, 18, 30, 42, 54]
const DOOR_Z = [0, 1.4] // doorway opening along z in every partition

function Box({ p = [0, 0, 0], s = [1, 1, 1], c, r = 0.03, rot, name, rough = 0.85, metal = 0 }) {
  const radius = Math.min(r, ...s.map((v) => v / 2 - 0.001))
  return (
    <RoundedBox ref={name ? reg(name) : undefined} args={s} radius={radius} smoothness={3} position={p} rotation={rot} castShadow receiveShadow>
      <meshStandardMaterial color={c} roughness={rough} metalness={metal} />
    </RoundedBox>
  )
}

/* ---------- people ---------- */
export function Person({ id, p, ry = 0, shirt, pants, bag, seated }) {
  const mat = (c, r = 0.9) => <meshStandardMaterial color={c} roughness={r} />
  return (
    <group ref={reg(id)} position={p} rotation-y={ry}>
      <group ref={reg(id + 'Body')} position-y={seated ? -0.42 : 0}>
        {['L', 'R'].map((s, i) => (
          <group key={s} ref={reg(id + 'Leg' + s)} position={[i ? 0.1 : -0.1, 0.9, 0]} rotation-x={seated ? -Math.PI / 2 : 0}>
            <mesh position={[0, -0.42, 0]} castShadow>
              <capsuleGeometry args={[0.085, 0.62, 4, 12]} />
              {mat(pants)}
            </mesh>
            <Box p={[0, -0.86, 0.05]} s={[0.12, 0.08, 0.26]} c="#2a2522" r={0.03} />
          </group>
        ))}
        <mesh position={[0, 1.2, 0]} scale={[1.12, 1, 0.72]} castShadow>
          <capsuleGeometry args={[0.19, 0.36, 4, 16]} />
          {mat(shirt)}
        </mesh>
        {['L', 'R'].map((s, i) => (
          <group key={s} ref={reg(id + 'Arm' + s)} position={[i ? 0.27 : -0.27, 1.43, 0]} rotation-z={i ? 0.07 : -0.07}>
            <mesh position={[0, -0.28, 0]} castShadow>
              <capsuleGeometry args={[0.058, 0.44, 4, 10]} />
              {mat(shirt)}
            </mesh>
            <mesh position={[0, -0.56, 0]}>
              <sphereGeometry args={[0.055, 12, 10]} />
              {mat(C.skin, 0.7)}
            </mesh>
          </group>
        ))}
        <mesh position={[0, 1.52, 0]}>
          <cylinderGeometry args={[0.055, 0.06, 0.12, 12]} />
          {mat(C.skin, 0.7)}
        </mesh>
        <mesh position={[0, 1.67, 0]} castShadow>
          <sphereGeometry args={[0.125, 24, 18]} />
          {mat(C.skin, 0.7)}
        </mesh>
        <mesh position={[0, 1.695, -0.015]}>
          <sphereGeometry args={[0.133, 24, 16, 0, Math.PI * 2, 0, 1.75]} />
          {mat(C.hair, 0.95)}
        </mesh>
        {bag && <Box p={[0, 1.22, -0.21]} s={[0.32, 0.42, 0.16]} c={bag} r={0.05} />}
      </group>
    </group>
  )
}

/* ---------- building ---------- */
function Partition({ x, facade }) {
  const h = facade ? 3.6 : 3
  const c = facade ? C.stone : C.wall
  return (
    <group>
      <Box p={[x, h / 2, (-4 + DOOR_Z[0]) / 2]} s={[0.24, h, 4 + DOOR_Z[0]]} c={c} r={0.01} />
      <Box p={[x, h / 2, (DOOR_Z[1] + 2.2) / 2]} s={[0.24, h, 2.2 - DOOR_Z[1]]} c={c} r={0.01} />
      <Box p={[x, (2.3 + h) / 2, 0.7]} s={[0.24, h - 2.3, 1.4]} c={c} r={0.01} />
      {/* door: hinge at z=1.4, panel spans toward z=0 */}
      <group ref={reg('door' + x)} position={[x, 0, DOOR_Z[1]]}>
        <Box p={[0, 1.15, -0.7]} s={[0.06, 2.28, 1.36]} c={facade ? C.glass : C.walnut} rough={facade ? 0.2 : 0.7} r={0.01} />
      </group>
    </group>
  )
}
function Room({ x, wall = C.wall, floor = C.oak }) {
  return (
    <group>
      <Box p={[x, -0.05, -1]} s={[12, 0.1, 6.2]} c={floor} r={0.01} rough={0.6} />
      <Box p={[x, 1.5, -4.1]} s={[12, 3, 0.2]} c={wall} r={0.01} />
      <Box p={[x, 0.06, -3.98]} s={[12, 0.12, 0.04]} c={C.wall2} r={0.005} />
    </group>
  )
}
const Plant = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Box p={[0, 0.25, 0]} s={[0.42, 0.5, 0.42]} c={C.stone} r={0.04} />
    <mesh position={[0, 0.95, 0]} castShadow>
      <icosahedronGeometry args={[0.45, 1]} />
      <meshStandardMaterial color="#5c7553" roughness={0.9} flatShading />
    </mesh>
  </group>
)
const Chair = ({ p, ry = 0, c = C.crimson }) => (
  <group position={p} rotation-y={ry}>
    <Box p={[0, 0.46, 0]} s={[0.5, 0.08, 0.5]} c={c} r={0.03} />
    <Box p={[0, 0.82, -0.23]} s={[0.5, 0.65, 0.07]} c={c} r={0.03} />
    {[[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].map(([a, b], i) => (
      <Box key={i} p={[a, 0.21, b]} s={[0.04, 0.42, 0.04]} c={C.metal} r={0.01} />
    ))}
  </group>
)
const Desk = ({ p, s = [1.8, 0.75, 0.85] }) => (
  <group position={p}>
    <Box p={[0, s[1], 0]} s={[s[0], 0.05, s[2]]} c={C.walnut} r={0.02} rough={0.55} />
    <Box p={[-s[0] / 2 + 0.25, s[1] / 2, 0]} s={[0.4, s[1], s[2] - 0.05]} c={C.walnut} r={0.02} />
    <Box p={[s[0] / 2 - 0.04, s[1] / 2, 0]} s={[0.05, s[1], s[2] - 0.05]} c={C.walnut} r={0.01} />
  </group>
)
const Shelf = ({ p }) => (
  <group position={p}>
    <Box p={[0, 1.1, 0]} s={[1.6, 2.2, 0.36]} c={C.wall2} r={0.02} />
    {[0.45, 1.05, 1.65].map((y, i) => (
      <group key={y}>
        {Array.from({ length: 9 }).map((_, b) => (
          <Box key={b} p={[-0.62 + b * 0.15, y + 0.17, 0.04]} s={[0.1, 0.32 - (b % 3) * 0.04, 0.24]}
            c={[C.crimson, C.ink, '#8a8577', '#3f5560', '#c9c3b5'][(b + i * 2) % 5]} r={0.01} />
        ))}
      </group>
    ))}
  </group>
)
const Tree = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <mesh position={[0, 1, 0]} castShadow>
      <cylinderGeometry args={[0.1, 0.14, 2, 8]} />
      <meshStandardMaterial color="#5a4636" />
    </mesh>
    <mesh position={[0, 2.6, 0]} castShadow>
      <icosahedronGeometry args={[1.2, 1]} />
      <meshStandardMaterial color="#56704d" roughness={0.95} flatShading />
    </mesh>
  </group>
)

/* ---------- campus ---------- */
function Campus() {
  const cx = X.campus
  return (
    <group>
      <Box p={[cx, -0.06, -2]} s={[24, 0.1, 16]} c={C.lawn} r={0.01} rough={1} />
      <Box p={[cx - 2, 0.0, 0.7]} s={[20, 0.04, 1.8]} c={C.paving} r={0.01} />
      <Box p={[cx + 4, 0.0, -3]} s={[1.8, 0.04, 7]} c={C.paving} r={0.01} />
      {/* gate */}
      <Box p={[59, 1.7, -0.5]} s={[0.5, 3.4, 0.5]} c={C.stone} r={0.02} />
      <Box p={[59, 1.7, 2.1]} s={[0.5, 3.4, 0.5]} c={C.stone} r={0.02} />
      <Box p={[59, 3.55, 0.8]} s={[0.6, 0.4, 3.2]} c={C.crimson} r={0.02} />
      {['A', 'B'].map((k, i) => (
        <group key={k} ref={reg('gate' + k)} position={[59, 0, i ? 1.85 : -0.25]}>
          {Array.from({ length: 6 }).map((_, b) => (
            <Box key={b} p={[0, 1.2, (i ? -1 : 1) * (0.1 + b * 0.19)]} s={[0.04, 2.2, 0.04]} c={C.metal} r={0.01} metal={0.4} />
          ))}
          <Box p={[0, 2.25, (i ? -1 : 1) * 0.55]} s={[0.05, 0.06, 1.05]} c={C.metal} r={0.01} />
          <Box p={[0, 0.25, (i ? -1 : 1) * 0.55]} s={[0.05, 0.06, 1.05]} c={C.metal} r={0.01} />
        </group>
      ))}
      {/* academic hall with colonnade */}
      <group position={[cx + 4, 0, -8]}>
        <Box p={[0, 0.2, 0]} s={[14, 0.4, 5]} c={C.stone} r={0.02} />
        <Box p={[0, 3.2, -1]} s={[13, 5.6, 3]} c="#ece7de" r={0.02} />
        {Array.from({ length: 10 }).map((_, i) => (
          <mesh key={i} position={[-5.4 + i * 1.2, 2.9, 1.2]} castShadow>
            <cylinderGeometry args={[0.18, 0.2, 5, 16]} />
            <meshStandardMaterial color="#f6f3ee" roughness={0.7} />
          </mesh>
        ))}
        <Box p={[0, 5.6, 0.8]} s={[13.4, 0.6, 2.2]} c="#e2dbcf" r={0.02} />
        <mesh position={[0, 6.6, 0.4]} rotation-y={Math.PI / 4} scale={[1, 0.25, 1]} castShadow>
          <coneGeometry args={[9.6, 4, 4]} />
          <meshStandardMaterial color="#8d8a84" roughness={0.8} />
        </mesh>
        <mesh position={[0, 8.2, -1]} castShadow>
          <sphereGeometry args={[1.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#7a8a86" roughness={0.6} />
        </mesh>
        <Box p={[0, 7.4, -1]} s={[3.2, 1.4, 3.2]} c="#ece7de" r={0.02} />
      </group>
      <Box p={[cx - 8, 2.2, -8]} s={[4, 4.4, 4]} c="#e4ddd2" r={0.02} />
      <Box p={[cx + 14, 2.2, -7]} s={[4, 4.4, 5]} c="#e4ddd2" r={0.02} />
      <Tree p={[61, 0, -3]} s={0.9} />
      <Tree p={[71, 0, -3.5]} />
      <Tree p={[76, 0, 1]} s={1.2} />
      <Tree p={[63, 0, 3.5]} s={0.8} />
      <Person id="peerA" p={[62, 0, -1.4]} ry={Math.PI / 2} shirt="#c9c3b5" pants={C.ink} bag="#3f5560" />
      <Person id="peerB" p={[74, 0, 0.4]} ry={-Math.PI / 2} shirt="#7f97a8" pants="#3b3631" />
      <Person id="peerC" p={[69, 0, -4]} ry={0} shirt="#e9e6e0" pants="#4b5a46" bag={C.walnut} />
    </group>
  )
}

export function World() {
  return (
    <group>
      {/* ground + plinth */}
      <mesh rotation-x={-Math.PI / 2} position={[30, -0.12, 0]} receiveShadow>
        <planeGeometry args={[220, 120]} />
        <meshStandardMaterial color="#dcd9d2" roughness={1} />
      </mesh>
      <Box p={[24, -0.25, -1]} s={[60.6, 0.3, 6.8]} c={C.stone} r={0.02} />

      {/* forecourt */}
      <Box p={[X.forecourt, -0.04, -1]} s={[12, 0.08, 6.2]} c={C.paving} r={0.01} />
      <Box p={[X.forecourt, 0.5, -3.7]} s={[11.6, 1, 0.8]} c="#5f7656" r={0.2} />
      <Plant p={[3.6, 0, -2.4]} />
      <Plant p={[-2.4, 0, -2.6]} s={0.8} />
      <Box p={[1.2, 1.1, -3]} s={[2.6, 1.3, 0.12]} c={C.crimson} r={0.02} />
      <Box p={[1.2, 0.2, -3]} s={[0.12, 0.4, 0.12]} c={C.metal} r={0.01} />

      {PARTS.map((x) => <Partition key={x} x={x} facade={x === 6 || x === 54} />)}

      {/* counselling */}
      <Room x={X.counsel} />
      <Shelf p={[15.6, 0, -3.75]} />
      <Box p={[9.6, 1.8, -3.96]} s={[2.2, 1.4, 0.06]} c={C.glass} rough={0.15} r={0.01} />
      <Desk p={[12, 0, -0.9]} />
      <Box p={[12.3, 1.03, -1.1]} s={[0.6, 0.38, 0.04]} c={C.metal} r={0.01} />
      <Box p={[12.3, 0.85, -1.1]} s={[0.05, 0.2, 0.05]} c={C.metal} r={0.01} />
      <Chair p={[10.75, 0, -0.9]} ry={Math.PI / 2} />
      <Chair p={[13.2, 0, -0.9]} ry={-Math.PI / 2} c={C.ink} />
      <Person id="counsellor" p={[13.2, 0, -0.9]} ry={-Math.PI / 2} shirt="#3a3f47" pants="#2b2f36" seated />
      <Box name="folder" p={[12.6, 0.8, -0.9]} s={[0.34, 0.03, 0.26]} c={C.crimson} r={0.01} />

      {/* documentation */}
      <Room x={X.docs} wall="#eeece8" />
      <Box p={[24.6, 0.55, -1.7]} s={[6, 1.1, 0.8]} c={C.walnut} r={0.02} />
      <Box p={[24.6, 1.12, -1.7]} s={[6.2, 0.05, 0.95]} c={C.wall2} r={0.01} />
      <Box name="folder2" p={[22.8, 1.17, -1.6]} s={[0.34, 0.04, 0.26]} c={C.crimson} r={0.01} />
      <Box name="tray" p={[26.6, 1.2, -1.7]} s={[0.9, 0.1, 0.6]} c={C.ink} r={0.02} />
      <Box p={[24, 2.1, -3.96]} s={[3, 0.5, 0.06]} c={C.ink} r={0.01} />

      {/* registration */}
      <Room x={X.register} />
      <Box p={[38.8, 1.8, -3.96]} s={[2.2, 1.4, 0.06]} c={C.glass} rough={0.15} r={0.01} />
      <Desk p={[36.4, 0, -0.9]} s={[2.2, 0.75, 0.9]} />
      <group position={[36.4, 0.78, -0.95]}>
        <Box p={[0, 0.01, 0]} s={[0.62, 0.02, 0.42]} c="#9aa1a9" r={0.008} metal={0.5} rough={0.4} />
        <group ref={reg('lid')} position={[0, 0.02, -0.2]} rotation-x={Math.PI / 2}>
          <Box p={[0, 0.2, 0]} s={[0.62, 0.4, 0.015]} c="#9aa1a9" r={0.006} metal={0.5} rough={0.4} />
          <mesh position={[0, 0.2, 0.009]}>
            <planeGeometry args={[0.56, 0.34]} />
            <meshStandardMaterial ref={reg('screen')} color="#f4f6f8" emissive="#dfe7ee" emissiveIntensity={0} />
          </mesh>
        </group>
      </group>
      <Chair p={[36.4, 0, 0.2]} ry={Math.PI} />
      <Plant p={[40.8, 0, -3.2]} s={0.9} />

      {/* admission office */}
      <Room x={X.office} wall="#efedea" />
      <Shelf p={[45, 0, -3.75]} />
      <Desk p={[46.8, 0, -0.9]} />
      <Chair p={[46, 0, -0.9]} ry={Math.PI / 2} c={C.ink} />
      <Person id="counsellor2" p={[46, 0, -0.9]} ry={Math.PI / 2} shirt="#3a3f47" pants="#2b2f36" seated />
      <Box name="letter" p={[47.3, 0.79, -0.9]} s={[0.22, 0.01, 0.3]} c="#fbfaf7" r={0.004} />

      <Campus />

      <Person id="s" p={[-4, 0, 0.7]} ry={Math.PI / 2} shirt="#f4f4f2" pants={C.ink} bag={C.crimson} />
    </group>
  )
}
