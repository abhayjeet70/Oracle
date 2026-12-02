import { useLayoutEffect, useRef } from 'react'

// Rigged SVG people. Origin is between the feet, facing +x; one unit ≈ 1cm at scale 1.
// The journey timeline tweens each person's state; renderPeople() turns state into transforms.
export const PEOPLE = {}

const darken = (hex, k = 0.82) => {
  const n = parseInt(hex.slice(1), 16)
  const c = (v) => Math.round(v * k).toString(16).padStart(2, '0')
  return '#' + c(n >> 16) + c((n >> 8) & 255) + c(n & 255)
}

export const LOOKS = {
  aarav: { skin: '#c68a5e', hair: '#1d1612', hairStyle: 'short', top: '#ece2d0', bottom: '#3f6596', shoes: '#f5f5f3', bag: '#22252b', hood: true },
  counsellor: { skin: '#ad7350', hair: '#1b1411', hairStyle: 'bun', top: '#2c3e66', bottom: '#2b2f3a', shoes: '#3a2a20', blazer: true, lanyard: '#b3203a' },
  professor: { skin: '#d3a37d', hair: '#d6d6d6', hairStyle: 'bald', top: '#f3efe6', vest: '#7d5b3c', bottom: '#4a4f5c', shoes: '#2e2420', glasses: true, beard: '#c9c9c9' },
  officer: { skin: '#b07650', hair: '#16110e', hairStyle: 'long', top: '#2a9d8f', bottom: '#efe6d8', shoes: '#6b3e2e', tunic: true, dupatta: '#f2c14e' },
  registrar: { skin: '#8d5a3b', hair: '#0f0f0f', hairStyle: 'short', top: '#9cc3e6', bottom: '#38404d', shoes: '#231a14', lanyard: '#1f5fa8', glasses: true },
  doctor: { skin: '#c99470', hair: '#2a211c', hairStyle: 'bun', top: '#e9eef5', bottom: '#2f3a4a', shoes: '#1d1d1f', coat: true, stethoscope: true },
  peer1: { skin: '#b47a55', hair: '#1a130f', hairStyle: 'long', top: '#e76f51', bottom: '#264653', shoes: '#ffffff', bag: '#3d5a80' },
  peer2: { skin: '#9a6444', hair: '#120d0a', hairStyle: 'curly', top: '#f4d35e', bottom: '#33415c', shoes: '#ffffff', bag: '#7b2d26' },
  peer3: { skin: '#d9a77f', hair: '#2b1d14', hairStyle: 'long', top: '#8ecae6', bottom: '#5c4033', shoes: '#ffffff', tunic: true, dupatta: '#ff8fab' },
  peer4: { skin: '#a8714b', hair: '#17110d', hairStyle: 'short', top: '#6a994e', bottom: '#2d3142', shoes: '#ffffff', bag: '#e9c46a' },
  peer5: { skin: '#c48c66', hair: '#1c1410', hairStyle: 'bun', top: '#ffffff', bottom: '#3a506b', shoes: '#ffffff', coat: true, stethoscope: true },
}

const POSES = {
  stand: { armF: 6, armB: -6, lock: 0 },
  hold: { armF: -62, armB: -4, lock: 1 },
  read: { armF: -70, armB: -60, lock: 1 },
  type: { armF: -74, armB: -66, lock: 1 },
}

const HAIR = {
  short: (c) => <path d="M-15 -195 Q-17 -217 4 -215 Q22 -214 22 -199 Q15 -205 5 -203 Q-5 -201 -8 -191 Q-12 -185 -15 -195 Z" fill={c} />,
  bun: (c) => (
    <g fill={c}>
      <circle cx="-14" cy="-209" r="8.5" />
      <path d="M-16 -194 Q-17 -216 3 -215 Q21 -214 21 -200 Q12 -207 2 -205 Q-8 -203 -10 -188 Q-15 -186 -16 -194 Z" />
    </g>
  ),
  long: (c) => (
    <g fill={c}>
      <path d="M-17 -197 Q-30 -168 -21 -144 L-6 -148 Q-13 -172 -7 -196 Z" />
      <path d="M-16 -195 Q-17 -217 4 -215 Q22 -214 22 -199 Q14 -207 3 -205 Q-6 -202 -9 -190 Q-13 -186 -16 -195 Z" />
    </g>
  ),
  bald: (c) => <path d="M-17 -189 Q-20 -205 -11 -210 L-8 -201 Q-13 -196 -12 -183 Z" fill={c} />,
  curly: (c) => (
    <g fill={c}>
      {[[-12, -205, 9], [-2, -212, 9.5], [10, -212, 8], [18, -204, 6], [-15, -194, 7]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}
    </g>
  ),
}

const BOOKS = ['#b3203a', '#1f5fa8', '#e9a23b', '#2a9d8f']
const Prop = ({ kind }) => {
  if (kind === 'books') return (
    <g transform="translate(6 -96) rotate(60)">
      {BOOKS.map((c, i) => <rect key={c} x={-16 + (i % 2) * 2} y={-8 - i * 7} width="32" height="7" rx="1.5" fill={c} stroke="rgba(0,0,0,.15)" strokeWidth=".8" />)}
    </g>
  )
  if (kind === 'tablet') return (
    <g transform="translate(4 -94) rotate(64)">
      <rect x="-15" y="-21" width="30" height="40" rx="3.5" fill="#1f2a38" />
      <rect x="-12" y="-18" width="24" height="31" rx="1.5" fill="#bcd8f2" />
      <rect x="-9" y="-14" width="14" height="2.5" fill="#1f5fa8" />
      <rect x="-9" y="-9" width="18" height="2" fill="#7f98b2" />
    </g>
  )
  if (kind === 'book') return (
    <g transform="translate(14 -100) rotate(68)">
      <path d="M0 0 L-22 -6 L-22 18 L0 24 Z" fill="#fdfaf2" stroke="#c9bfa8" />
      <path d="M0 0 L22 -6 L22 18 L0 24 Z" fill="#f4efe2" stroke="#c9bfa8" />
      <path d="M-22 18 L0 24 L22 18 L22 21 L0 27 L-22 21 Z" fill="#b3203a" />
    </g>
  )
  return null
}

function Arm({ L, set, front, prop }) {
  const sleeve = L.coat ? '#fbfbf8' : L.blazer ? L.top : L.tunic ? L.top : L.top
  return (
    <g ref={set} style={front ? undefined : { filter: 'brightness(.8)' }}>
      <rect x="-8" y="-163" width="16" height={L.tunic ? 36 : 70} rx="8" fill={sleeve} />
      {L.tunic && <rect x="-6.5" y="-133" width="13" height="42" rx="6.5" fill={L.skin} />}
      <circle cx="0" cy="-90" r="7.5" fill={L.skin} />
      {front && <Prop kind={prop} />}
    </g>
  )
}

function Leg({ L, set, back }) {
  return (
    <g ref={set} style={back ? { filter: 'brightness(.8)' } : undefined}>
      <rect x="-10" y="-97" width="20" height="90" rx="9" fill={L.bottom} />
      <path d="M-12 -13 L8 -13 Q25 -11 25 -1 L-12 -1 Z" fill={L.shoes} />
      <rect x="-12" y="-3.5" width="37" height="3" rx="1.5" fill="rgba(0,0,0,.18)" />
    </g>
  )
}

export function Person({ id, x, y = 838, s = 1, dir = 1, look, prop, pose = 'stand' }) {
  const L = look
  const el = useRef({}).current
  const set = (k) => (n) => { if (n) el[k] = n }
  useLayoutEffect(() => {
    const p = POSES[pose]
    PEOPLE[id] = { el, st: { x, y, s, dir, walk: 0, hop: 0, nod: 0, cheer: 0, armF: p.armF, armB: p.armB, lock: p.lock } }
    renderOne(PEOPLE[id])
    return () => { delete PEOPLE[id] }
  }, [id, x, y, s, dir, pose, el])

  const skinShade = darken(L.skin, 0.86)
  const long = L.tunic || L.coat
  return (
    <g ref={set('root')} transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
      <ellipse ref={set('shadow')} cx="4" cy="0" rx="32" ry="5.5" fill="rgba(40,30,20,.22)" />
      <g ref={set('body')}>
        {L.bag && <g><rect x="-45" y="-162" width="28" height="64" rx="10" fill={L.bag} /><rect x="-43" y="-128" width="22" height="22" rx="6" fill={darken(L.bag, 0.75)} /></g>}
        <Arm L={L} set={set('armB')} />
        <Leg L={L} set={set('legB')} back />
        <Leg L={L} set={set('legF')} />
        {/* torso */}
        <path d={long ? 'M-26 -42 C-25 -80 -26 -150 -17 -164 Q0 -172 17 -164 C26 -150 25 -80 26 -42 Z' : 'M-21 -91 C-23 -120 -25 -151 -17 -164 Q0 -172 17 -164 C25 -151 23 -120 21 -91 Z'}
          fill={L.coat ? '#fbfbf8' : L.top} />
        {L.coat && <path d="M-2 -166 L8 -166 L6 -100 L0 -100 Z" fill={L.top} />}
        {L.coat && <path d="M-8 -166 Q3 -150 10 -166" stroke="#d9dde3" strokeWidth="2" fill="none" />}
        {L.blazer && <path d="M-1 -166 L12 -166 L9 -118 L2 -118 Z" fill="#f4f1ea" />}
        {L.vest && <path d="M-18 -162 Q0 -168 18 -162 L19 -96 L-19 -96 Z" fill={L.vest} opacity=".95" />}
        {L.hood && <path d="M-15 -166 Q-24 -176 -12 -184" stroke={darken(L.top, 0.85)} strokeWidth="9" strokeLinecap="round" fill="none" />}
        {L.hood && <path d="M-12 -118 L12 -118 L10 -100 L-10 -100 Z" fill={darken(L.top, 0.93)} />}
        {L.dupatta && <path d="M-16 -166 Q8 -140 22 -100 L14 -98 Q2 -134 -20 -156 Z" fill={L.dupatta} />}
        {L.bag && <path d="M4 -164 Q-2 -138 -4 -110" stroke={L.bag} strokeWidth="6" strokeLinecap="round" fill="none" />}
        {L.lanyard && <g><path d="M-6 -166 L1 -130 L8 -166" stroke={L.lanyard} strokeWidth="2.5" fill="none" /><rect x="-5" y="-131" width="12" height="15" rx="2" fill="#fff" stroke="#c9ced6" /></g>}
        {L.stethoscope && <path d="M-8 -166 Q-10 -130 2 -124 Q12 -130 10 -166 M2 -124 L2 -114" stroke="#2b2f36" strokeWidth="2.5" fill="none" />}
        {/* head */}
        <g ref={set('head')}>
          <rect x="-6" y="-176" width="13" height="14" rx="4" fill={skinShade} />
          <ellipse cx="3" cy="-192" rx="17" ry="19.5" fill={L.skin} />
          <ellipse cx="-6" cy="-190" rx="4" ry="5.5" fill={skinShade} />
          <ellipse cx="9" cy="-194" rx="1.9" ry="2.4" fill="#1b1b1f" />
          <ellipse cx="17.5" cy="-194" rx="1.8" ry="2.3" fill="#1b1b1f" />
          <path d="M6 -199.5 q3 -2 6 0 M14.5 -200 q3 -2 5.5 0" stroke={L.hair === '#d6d6d6' ? '#9a9a9a' : L.hair} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M20 -193 q3.5 4 -0.5 5.5" stroke={darken(L.skin, 0.75)} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M11 -183.5 q4.5 3 8.5 -0.5" stroke="#7a3b32" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="8" cy="-186" r="3" fill="#e0716b" opacity=".18" />
          {L.beard && <path d="M-4 -186 Q2 -170 14 -172 Q22 -174 21 -184 Q16 -178 8 -180 Q0 -180 -4 -186 Z" fill={L.beard} />}
          {HAIR[L.hairStyle](L.hair)}
          {L.glasses && <g stroke="#2b2f36" strokeWidth="1.4" fill="rgba(255,255,255,.15)"><circle cx="9" cy="-194" r="4.6" /><circle cx="18.5" cy="-194" r="4.3" /><path d="M13.6 -194.5 L14.2 -194.5 M4.5 -194 L-3 -196" /></g>}
        </g>
        <Arm L={L} set={set('armF')} front prop={prop} />
      </g>
    </g>
  )
}

function renderOne({ st, el }) {
  if (!el.root) return
  const ph = st.x / 30 // gait phase from distance: scrubbing back plays the walk backwards
  const sw = Math.sin(ph) * st.walk
  const lift = Math.abs(Math.cos(ph)) * 4 * st.walk + st.hop * 70
  const cheer = st.cheer * 150
  el.root.setAttribute('transform', `translate(${st.x.toFixed(1)} ${st.y}) scale(${st.dir * st.s} ${st.s})`)
  el.body.setAttribute('transform', `translate(0 ${(-lift).toFixed(2)})`)
  el.shadow.setAttribute('transform', `scale(${(1 - st.hop * 0.45).toFixed(3)} 1)`)
  el.legF.setAttribute('transform', `rotate(${(sw * 28).toFixed(2)} 0 -95)`)
  el.legB.setAttribute('transform', `rotate(${(-sw * 28).toFixed(2)} 0 -95)`)
  el.armF.setAttribute('transform', `rotate(${(st.armF - sw * 24 * (1 - st.lock) - cheer).toFixed(2)} 0 -156)`)
  el.armB.setAttribute('transform', `rotate(${(st.armB + sw * 24 * (1 - st.lock) - cheer * 0.92).toFixed(2)} 0 -156)`)
  el.head.setAttribute('transform', `rotate(${(st.nod * 9).toFixed(2)} 0 -172)`)
}
export function renderPeople() {
  for (const p of Object.values(PEOPLE)) renderOne(p)
}
