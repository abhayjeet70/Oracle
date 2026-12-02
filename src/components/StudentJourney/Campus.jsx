// Illustrated medical-college campus, drawn as parallax SVG layers on a 1000-unit-tall stage.
// Ground line: grass from y=770, walkway 806–876, people stand at y≈838.
export const WORLD = 9600
const GY = 800 // building base

let seed = 7
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
const pick = (a) => a[Math.floor(rnd() * a.length)]
const SPINES = ['#b3203a', '#1f5fa8', '#e9a23b', '#2a9d8f', '#6d597a', '#f4d35e', '#3d405b', '#e76f51', '#81b29a']

/* ---------- shared defs ---------- */
export function Defs() {
  return (
    <defs>
      <pattern id="brick" width="44" height="22" patternUnits="userSpaceOnUse">
        <rect width="44" height="22" fill="#c4643f" />
        <rect x="1" y="1" width="20" height="9" fill="#cb6d47" />
        <rect x="23" y="12" width="20" height="9" fill="#bb5a38" />
        <path d="M0 11H44M0 0H44M22 0V11M0 11V22M44 11V22" stroke="#a9502f" strokeWidth="1.6" />
      </pattern>
      <pattern id="brickFar" width="30" height="15" patternUnits="userSpaceOnUse">
        <rect width="30" height="15" fill="#d6896a" />
        <path d="M0 7.5H30M15 0V7.5M0 7.5V15" stroke="#c97a5c" strokeWidth="1" />
      </pattern>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#a9cbe8" /><stop offset=".55" stopColor="#6f97c0" /><stop offset="1" stopColor="#4f7399" />
      </linearGradient>
      <linearGradient id="glassWarm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe7b3" /><stop offset="1" stopColor="#f2c27a" />
      </linearGradient>
      <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8cc063" /><stop offset="1" stopColor="#5f9a44" />
      </linearGradient>
      <linearGradient id="walk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#efe3cc" /><stop offset="1" stopColor="#e1d0b2" />
      </linearGradient>
      <linearGradient id="shadeUp" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity=".18" /><stop offset=".25" stopColor="#000" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#bfe3f5" /><stop offset="1" stopColor="#6fb1d6" />
      </linearGradient>
    </defs>
  )
}

/* ---------- small pieces ---------- */
function Win({ x, y, w = 70, h = 120, arch, books, warm }) {
  const top = arch ? `M${x} ${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}` : ''
  const shelves = []
  if (books) {
    for (let r = 0; r < Math.floor((h - 20) / 30); r++) {
      let bx = x + 6
      const by = y + (arch ? w / 2 : 10) + r * 30 + 4
      shelves.push(<rect key={'s' + r} x={x + 4} y={by + 24} width={w - 8} height="3" fill="#7a5137" />)
      while (bx < x + w - 12) {
        const bw = 4 + Math.floor(rnd() * 5)
        const bh = 16 + Math.floor(rnd() * 8)
        shelves.push(<rect key={r + ':' + bx} x={bx} y={by + 24 - bh} width={bw} height={bh} fill={pick(SPINES)} />)
        bx += bw + 1
      }
    }
  }
  return (
    <g>
      <rect x={x - 6} y={y + (arch ? w / 2 : 0) - 6} width={w + 12} height={h - (arch ? w / 2 : 0) + 12} fill="#f3e7d3" />
      {arch && <path d={`M${x - 6} ${y + w / 2} A${w / 2 + 6} ${w / 2 + 6} 0 0 1 ${x + w + 6} ${y + w / 2} Z`} fill="#f3e7d3" />}
      <rect x={x} y={y + (arch ? w / 2 : 0)} width={w} height={h - (arch ? w / 2 : 0)} fill={books ? '#f6e9cf' : warm ? 'url(#glassWarm)' : 'url(#glass)'} />
      {arch && <path d={top + ' Z'} fill={books ? '#f6e9cf' : warm ? 'url(#glassWarm)' : 'url(#glass)'} />}
      {shelves}
      {!books && <path d={`M${x + w * 0.15} ${y + h} L${x + w * 0.75} ${y + (arch ? w / 2 : 0)}`} stroke="#fff" strokeOpacity=".35" strokeWidth="6" />}
      <path d={`M${x + w / 2} ${y + (arch ? 0 : 0)} V${y + h} M${x} ${y + h * 0.55} H${x + w}`} stroke="#f3e7d3" strokeWidth="4" opacity={books ? 0.6 : 1} />
      <rect x={x - 10} y={y + h + 4} width={w + 20} height="9" fill="#e2d2b8" />
    </g>
  )
}

export function Tree({ x, s = 1, kind = 'round', y = 790 }) {
  if (kind === 'gulmohar') return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-9 0 C-6 -60 -12 -110 -4 -150 L6 -150 C10 -110 8 -60 11 0 Z" fill="#7a5137" />
      <path d="M0 -120 Q-40 -150 -70 -160 M2 -125 Q40 -150 72 -158" stroke="#7a5137" strokeWidth="7" fill="none" />
      {[[-80, -175, 58, 30], [0, -195, 85, 40], [80, -172, 60, 30], [-40, -205, 50, 26], [45, -208, 52, 26]].map(([cx, cy, rx, ry], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={i % 2 ? '#4f8a3c' : '#5f9e48'} />
      ))}
      {Array.from({ length: 70 }, (_, i) => (
        <circle key={i} cx={(rnd() - 0.5) * 230} cy={-160 - rnd() * 70} r={3 + rnd() * 3.5} fill={pick(['#e63946', '#f3722c', '#f94144', '#f8961e'])} />
      ))}
    </g>
  )
  if (kind === 'ashoka') return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="-30" width="8" height="30" fill="#6b4630" />
      <path d="M0 -300 C30 -240 34 -120 22 -30 L-22 -30 C-34 -120 -30 -240 0 -300 Z" fill="#2f6b3a" />
      <path d="M0 -300 C14 -240 18 -120 12 -30 L0 -30 Z" fill="#3c8048" />
    </g>
  )
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-10 0 C-6 -50 -8 -90 -3 -120 L5 -120 C9 -90 8 -50 12 0 Z" fill="#7a5137" />
      <circle cx="-38" cy="-130" r="48" fill="#5f9e48" />
      <circle cx="34" cy="-138" r="52" fill="#5f9e48" />
      <circle cx="0" cy="-178" r="58" fill="#6fae52" />
      <circle cx="-12" cy="-196" r="34" fill="#86c26a" opacity=".8" />
    </g>
  )
}

const Lamp = ({ x, y = 806 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-4" y="-200" width="8" height="200" fill="#2b2f36" />
    <rect x="-10" y="-8" width="20" height="8" fill="#2b2f36" />
    <path d="M-16 -200 L16 -200 L10 -226 L-10 -226 Z" fill="#2b2f36" />
    <rect x="-9" y="-224" width="18" height="22" fill="#ffe6a8" />
    <path d="M-18 -228 L18 -228 L0 -244 Z" fill="#2b2f36" />
  </g>
)
const Bench = ({ x, y = 806 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-55" y="-46" width="110" height="9" rx="3" fill="#8a5a3b" />
    <rect x="-55" y="-30" width="110" height="9" rx="3" fill="#9c6744" />
    <rect x="-48" y="-22" width="6" height="22" fill="#2b2f36" /><rect x="42" y="-22" width="6" height="22" fill="#2b2f36" />
  </g>
)
const BookPile = ({ x, y, n = 4 }) => (
  <g>{Array.from({ length: n }, (_, i) => <rect key={i} x={x + (i % 2) * 3 - 14} y={y - 7 - i * 7} width={28 + (i % 3) * 3} height="6.5" rx="1" fill={SPINES[(i * 3 + Math.abs(Math.round(x))) % SPINES.length]} />)}</g>
)
function Flowers({ x, w, y = 790 }) {
  return (
    <g>
      <path d={`M${x} ${y} Q${x + w / 2} ${y - 34} ${x + w} ${y} Z`} fill="#4f8a3c" />
      {Array.from({ length: Math.floor(w / 6) }, (_, i) => (
        <circle key={i} cx={x + 8 + rnd() * (w - 16)} cy={y - 4 - rnd() * 22} r={3 + rnd() * 2.5} fill={pick(['#e63946', '#ffb703', '#ff6fa3', '#ffffff', '#9b5de5', '#fb8500'])} />
      ))}
    </g>
  )
}
const Hedge = ({ x, w, y = 790 }) => <rect x={x} y={y - 34} width={w} height="34" rx="17" fill="#4f8a3c" />

/* ---------- buildings on the main street ---------- */
function Gate({ x }) {
  return (
    <g>
      {[-1, 1].map((s) => (
        <g key={s}>
          <rect x={x + s * 175 - 28} y={GY - 280} width="56" height="280" fill="url(#brick)" />
          <rect x={x + s * 175 - 36} y={GY - 292} width="72" height="16" fill="#f3e7d3" />
          <path d={`M${x + s * 175 - 24} ${GY - 292} L${x + s * 175} ${GY - 318} L${x + s * 175 + 24} ${GY - 292} Z`} fill="#f3e7d3" />
          {/* boundary wall with railings */}
          <rect x={s < 0 ? x - 1000 : x + 203} y={GY - 70} width="797" height="70" fill="url(#brick)" />
          <rect x={s < 0 ? x - 1000 : x + 203} y={GY - 78} width="797" height="10" fill="#f3e7d3" />
          {Array.from({ length: 40 }, (_, i) => <rect key={i} x={(s < 0 ? x - 990 : x + 213) + i * 20} y={GY - 130} width="4" height="54" fill="#2b2f36" />)}
          <rect x={s < 0 ? x - 1000 : x + 203} y={GY - 128} width="797" height="5" fill="#2b2f36" />
          {/* open gate leaves */}
          <g transform={`translate(${x + s * 147} ${GY}) skewY(${s * 18})`}>
            <rect x={s < 0 ? 0 : -60} y="-210" width="60" height="6" fill="#2b2f36" />
            <rect x={s < 0 ? 0 : -60} y="-40" width="60" height="6" fill="#2b2f36" />
            {Array.from({ length: 6 }, (_, i) => <rect key={i} x={(s < 0 ? 4 : -56) + i * 10} y="-210" width="3.5" height="176" fill="#2b2f36" />)}
          </g>
        </g>
      ))}
      <path d={`M${x - 150} ${GY - 270} Q${x} ${GY - 380} ${x + 150} ${GY - 270}`} stroke="#2b2f36" strokeWidth="8" fill="none" />
      <rect x={x - 130} y={GY - 352} width="260" height="46" rx="4" fill="#b3203a" />
      <text x={x} y={GY - 322} textAnchor="middle" fontFamily="'Source Serif 4', Georgia, serif" fontWeight="600" fontSize="22" fill="#fff" letterSpacing="2">MEDICAL COLLEGE</text>
    </g>
  )
}

function Library({ x }) {
  const w = 1100
  return (
    <g>
      <rect x={x} y={GY - 400} width={w} height="400" fill="url(#brick)" />
      <rect x={x} y={GY - 400} width={w} height="400" fill="url(#shadeUp)" />
      <rect x={x - 14} y={GY - 420} width={w + 28} height="26" fill="#f3e7d3" />
      <rect x={x - 6} y={GY - 440} width={w + 12} height="22" fill="#e2d2b8" />
      <rect x={x + w / 2 - 170} y={GY - 392} width="340" height="40" fill="#f3e7d3" />
      <text x={x + w / 2} y={GY - 363} textAnchor="middle" fontFamily="'Source Serif 4', Georgia, serif" fontWeight="600" fontSize="26" fill="#3a2a20" letterSpacing="4">CENTRAL LIBRARY</text>
      {[0, 1, 2, 4, 5, 6].map((i) => <Win key={i} x={x + 50 + i * 150} y={GY - 330} w={86} h={230} arch books />)}
      {/* entrance */}
      <rect x={x + w / 2 - 70} y={GY - 250} width="140" height="250" fill="#5a3a28" />
      <rect x={x + w / 2 - 60} y={GY - 240} width="120" height="240" fill="url(#glassWarm)" />
      <path d={`M${x + w / 2} ${GY - 240} V${GY}`} stroke="#5a3a28" strokeWidth="5" />
      {[-1, 1].map((s) => <rect key={s} x={x + w / 2 + s * 90 - 12} y={GY - 270} width="24" height="270" fill="#f6efe2" />)}
      <path d={`M${x + w / 2 - 120} ${GY - 270} H${x + w / 2 + 120} L${x + w / 2} ${GY - 320} Z`} fill="#f3e7d3" />
      <rect x={x + w / 2 - 130} y={GY - 14} width="260" height="14" fill="#e2d2b8" />
    </g>
  )
}

function Admissions({ x }) {
  const w = 1000
  return (
    <g>
      <rect x={x} y={GY - 360} width="330" height="360" fill="url(#brick)" />
      <rect x={x + w - 330} y={GY - 360} width="330" height="360" fill="url(#brick)" />
      {[0, 1].map((r) => [0, 1, 2].map((c) => <Win key={r + ':' + c} x={x + 34 + c * 100} y={GY - 320 + r * 160} w={62} h={110} />))}
      {[0, 1].map((r) => [0, 1, 2].map((c) => <Win key={'b' + r + ':' + c} x={x + w - 296 + c * 100} y={GY - 320 + r * 160} w={62} h={110} />))}
      {/* glass atrium */}
      <rect x={x + 330} y={GY - 400} width="340" height="400" fill="url(#glass)" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={x + 330 + i * 68} y={GY - 400} width="4" height="400" fill="#e9eef3" />)}
      {[0, 1, 2, 3].map((i) => <rect key={'h' + i} x={x + 330} y={GY - 400 + i * 100} width="340" height="4" fill="#e9eef3" />)}
      <path d={`M${x + 360} ${GY} L${x + 620} ${GY - 380}`} stroke="#fff" strokeOpacity=".3" strokeWidth="26" />
      {/* inside: a desk and a few silhouettes */}
      <rect x={x + 420} y={GY - 70} width="160" height="50" fill="#3b4c63" opacity=".55" />
      {[440, 520, 600].map((px) => <g key={px} opacity=".4" fill="#2b3a52"><circle cx={x + px} cy={GY - 128} r="11" /><rect x={x + px - 12} y={GY - 116} width="24" height="46" rx="10" /></g>)}
      <rect x={x + 310} y={GY - 430} width="380" height="40" fill="#f3e7d3" />
      <text x={x + w / 2} y={GY - 402} textAnchor="middle" fontFamily="'Source Serif 4', Georgia, serif" fontWeight="600" fontSize="24" fill="#1f2d44" letterSpacing="3">ADMISSIONS OFFICE</text>
      <rect x={x + 300} y={GY - 150} width="400" height="14" fill="#2b2f36" />
      <rect x={x - 6} y={GY - 372} width="342" height="14" fill="#f3e7d3" />
      <rect x={x + w - 336} y={GY - 372} width="342" height="14" fill="#f3e7d3" />
    </g>
  )
}

function MainHall({ x }) {
  const w = 1500, cx = x + w / 2
  return (
    <g>
      {/* clock tower */}
      <rect x={cx - 90} y={GY - 720} width="180" height="320" fill="url(#brick)" />
      <rect x={cx - 100} y={GY - 730} width="200" height="20" fill="#f3e7d3" />
      <circle cx={cx} cy={GY - 640} r="52" fill="#fdfaf2" stroke="#2b2f36" strokeWidth="6" />
      <path d={`M${cx} ${GY - 640} V${GY - 676} M${cx} ${GY - 640} L${cx + 24} ${GY - 628}`} stroke="#2b2f36" strokeWidth="5" strokeLinecap="round" />
      <rect x={cx - 70} y={GY - 800} width="140" height="70" fill="#f3e7d3" />
      {[-45, -15, 15, 45].map((d) => <rect key={d} x={cx + d - 6} y={GY - 796} width="12" height="62" fill="#d8c7aa" />)}
      <path d={`M${cx - 80} ${GY - 800} Q${cx} ${GY - 900} ${cx + 80} ${GY - 800} Z`} fill="#5f8f7f" />
      <rect x={cx - 3} y={GY - 935} width="6" height="40" fill="#5f8f7f" />
      {/* body */}
      <rect x={x} y={GY - 440} width={w} height="440" fill="url(#brick)" />
      <rect x={x} y={GY - 440} width={w} height="440" fill="url(#shadeUp)" />
      <rect x={x - 16} y={GY - 462} width={w + 32} height="26" fill="#f3e7d3" />
      <rect x={x - 8} y={GY - 230} width={w + 16} height="12" fill="#f3e7d3" />
      {[0, 1, 2, 3, 7, 8, 9, 10].map((i) => (
        <g key={i}>
          <Win x={x + 40 + i * 132} y={GY - 410} w={70} h={150} arch />
          <Win x={x + 40 + i * 132} y={GY - 200} w={70} h={150} warm={i % 3 === 0} />
        </g>
      ))}
      {/* portico */}
      <path d={`M${cx - 290} ${GY - 500} L${cx + 290} ${GY - 500} L${cx} ${GY - 600} Z`} fill="#f6efe2" />
      <path d={`M${cx - 250} ${GY - 505} L${cx + 250} ${GY - 505} L${cx} ${GY - 585} Z`} fill="#ebdfca" />
      <circle cx={cx} cy={GY - 540} r="18" fill="#f6efe2" stroke="#d8c7aa" strokeWidth="3" />
      <rect x={cx - 300} y={GY - 512} width="600" height="44" fill="#f6efe2" />
      <rect x={cx - 220} y={GY - 504} width="440" height="30" fill="#b3203a" />
      <text x={cx} y={GY - 482} textAnchor="middle" fontFamily="'Source Serif 4', Georgia, serif" fontWeight="600" fontSize="19" fill="#fff" letterSpacing="2">WELCOME, BATCH OF 2026</text>
      <rect x={cx - 260} y={GY - 468} width="520" height="440" fill="#7a3a2a" />
      <rect x={cx - 70} y={GY - 300} width="140" height="272" fill="#5a3a28" />
      <rect x={cx - 60} y={GY - 290} width="120" height="262" fill="url(#glassWarm)" />
      {[-235, -150, -65, 65, 150, 235].map((d) => (
        <g key={d}>
          <rect x={cx + d - 20} y={GY - 468} width="40" height="430" fill="#fbf6ec" />
          <rect x={cx + d - 12} y={GY - 468} width="6" height="430" fill="#e7dcc8" />
          <rect x={cx + d - 26} y={GY - 474} width="52" height="12" fill="#efe5d2" />
          <rect x={cx + d - 26} y={GY - 50} width="52" height="12" fill="#efe5d2" />
        </g>
      ))}
      {/* steps */}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={cx - 300 - i * 22} y={GY - 40 + i * 10} width={600 + i * 44} height="12" fill={i % 2 ? '#e8dcc6' : '#f3e9d6'} />)}
      {/* flag */}
      <rect x={x + w + 60} y={GY - 520} width="7" height="520" fill="#8a8f98" />
      <g className="j-flag" transform={`translate(${x + w + 67} ${GY - 512})`}>
        <rect width="96" height="21" fill="#ff9933" /><rect y="21" width="96" height="21" fill="#fff" /><rect y="42" width="96" height="21" fill="#138808" />
        <circle cx="48" cy="31.5" r="8" fill="none" stroke="#000080" strokeWidth="2" />
      </g>
    </g>
  )
}

function Fountain({ x }) {
  return (
    <g>
      <ellipse cx={x} cy={GY + 2} rx="210" ry="26" fill="#d9ccb2" />
      <rect x={x - 200} y={GY - 40} width="400" height="42" fill="#efe3cc" />
      <ellipse cx={x} cy={GY - 40} rx="200" ry="22" fill="#f6eddc" />
      <ellipse cx={x} cy={GY - 40} rx="180" ry="16" fill="url(#water)" />
      <rect x={x - 14} y={GY - 140} width="28" height="100" fill="#efe3cc" />
      <ellipse cx={x} cy={GY - 140} rx="70" ry="12" fill="#f6eddc" />
      <ellipse cx={x} cy={GY - 142} rx="58" ry="7" fill="url(#water)" />
      <g className="j-water" stroke="#cfeaf8" strokeWidth="5" fill="none" strokeLinecap="round">
        <path d={`M${x} ${GY - 150} Q${x - 50} ${GY - 230} ${x - 120} ${GY - 46}`} />
        <path d={`M${x} ${GY - 150} Q${x + 50} ${GY - 230} ${x + 120} ${GY - 46}`} />
        <path d={`M${x} ${GY - 150} V${GY - 215}`} />
      </g>
    </g>
  )
}

const NoticeBoard = ({ x }) => (
  <g transform={`translate(${x} 806)`}>
    <rect x="-4" y="-150" width="8" height="150" fill="#5a3a28" /><rect x="96" y="-150" width="8" height="150" fill="#5a3a28" />
    <rect x="-12" y="-190" width="124" height="96" fill="#b5835a" stroke="#5a3a28" strokeWidth="6" />
    {[['#fff', 0, 0], ['#f4d35e', 38, 4], ['#8ecae6', 74, -2], ['#ffafcc', 6, 46], ['#b9fbc0', 52, 44]].map(([c, dx, dy], i) => (
      <rect key={i} x={-4 + dx} y={-182 + dy} width="32" height="38" fill={c} transform={`rotate(${(i % 2 ? 4 : -4)} ${8 + dx} ${-164 + dy})`} />
    ))}
  </g>
)
const BookCart = ({ x }) => (
  <g transform={`translate(${x} 806)`}>
    <rect x="-50" y="-96" width="100" height="8" fill="#7a5137" /><rect x="-50" y="-52" width="100" height="8" fill="#7a5137" />
    <rect x="-50" y="-100" width="6" height="88" fill="#7a5137" /><rect x="44" y="-100" width="6" height="88" fill="#7a5137" />
    {Array.from({ length: 13 }, (_, i) => <rect key={i} x={-44 + i * 7} y={-122 + (i % 3) * 2} width="6" height={26 - (i % 3) * 2} fill={SPINES[i % SPINES.length]} />)}
    {Array.from({ length: 12 }, (_, i) => <rect key={'b' + i} x={-44 + i * 7.5} y={-76 + (i % 2) * 3} width="6.5" height={24 - (i % 2) * 3} fill={SPINES[(i + 4) % SPINES.length]} />)}
    <circle cx="-38" cy="-6" r="7" fill="#2b2f36" /><circle cx="38" cy="-6" r="7" fill="#2b2f36" />
  </g>
)
const Bike = ({ x, c }) => (
  <g transform={`translate(${x} 806)`} stroke="#2b2f36" strokeWidth="4" fill="none">
    <circle cx="-30" cy="-26" r="24" /><circle cx="34" cy="-26" r="24" />
    <path d={`M-30 -26 L-4 -26 L18 -62 L-12 -62 Z M18 -62 L34 -26 M-12 -62 L-16 -72 M18 -62 L16 -80 L28 -82`} stroke={c} strokeWidth="5" />
  </g>
)
const Standee = ({ x }) => (
  <g transform={`translate(${x} 806)`}>
    <rect x="-3" y="-60" width="6" height="60" fill="#2b2f36" />
    <rect x="-50" y="-210" width="100" height="160" rx="4" fill="#1f3f6e" />
    <rect x="-50" y="-210" width="100" height="10" fill="#e9b866" />
    <text x="0" y="-172" textAnchor="middle" fontFamily="'Source Serif 4', Georgia, serif" fontWeight="600" fontSize="15" fill="#fff">Admission</text>
    <text x="0" y="-154" textAnchor="middle" fontFamily="'Source Serif 4', Georgia, serif" fontWeight="600" fontSize="15" fill="#fff">Help Desk</text>
    {['NEET UG · PG', 'Choice filling', 'Scholarships'].map((t, i) => <text key={t} x="0" y={-126 + i * 18} textAnchor="middle" fontFamily="'Source Sans 3', Arial" fontSize="11" fill="#cfe0f5">{t}</text>)}
  </g>
)

/* desks drawn in front of the people standing behind them */
export function GroundFront() {
  return (
    <g>
      {/* counselling table */}
      <g transform="translate(2420 838)">
        <rect x="-90" y="-80" width="180" height="10" rx="3" fill="#f6efe2" />
        <rect x="-84" y="-70" width="168" height="70" fill="#b3203a" />
        <rect x="-84" y="-70" width="168" height="8" fill="#8f1426" />
        <BookPile x={-50} y={-80} n={4} />
        <rect x="-6" y="-86" width="28" height="5" fill="#fff" transform="rotate(-6 8 -84)" />
        <rect x="26" y="-87" width="26" height="5" fill="#f4d35e" transform="rotate(5 39 -84)" />
      </g>
      {/* verification desk */}
      <g transform="translate(4000 838)">
        <rect x="-110" y="-96" width="220" height="12" rx="3" fill="#7a5137" />
        <rect x="-102" y="-84" width="204" height="84" fill="#8a5a3b" />
        <rect x="-102" y="-84" width="204" height="84" fill="url(#shadeUp)" />
        <rect x="-70" y="-104" width="40" height="8" fill="#fdfaf2" /><rect x="-66" y="-112" width="40" height="8" fill="#fdfaf2" />
        <rect x="10" y="-112" width="22" height="16" rx="3" fill="#b3203a" /><rect x="17" y="-122" width="8" height="12" fill="#2b2f36" />
        <BookPile x={70} y={-96} n={3} />
      </g>
      {/* registration kiosk */}
      <g transform="translate(5395 838)">
        <rect x="-10" y="-124" width="20" height="124" fill="#2b2f36" />
        <rect x="-46" y="-8" width="92" height="8" fill="#2b2f36" />
        <rect x="-56" y="-132" width="112" height="10" rx="3" fill="#f3e7d3" />
        <path d="M-40 -132 L-36 -186 L30 -186 L34 -132 Z" fill="#c9d2dc" transform="skewX(-10)" />
        <rect x="-36" y="-182" width="62" height="44" fill="#bcd8f2" transform="skewX(-10)" />
        <rect x="-30" y="-176" width="30" height="5" fill="#1f5fa8" transform="skewX(-10)" />
        <rect x="-30" y="-166" width="44" height="3" fill="#7f98b2" transform="skewX(-10)" />
        <rect x="-30" y="-158" width="38" height="3" fill="#7f98b2" transform="skewX(-10)" />
      </g>
      {/* registrar counter */}
      <g transform="translate(5640 838)">
        <rect x="-100" y="-104" width="200" height="12" rx="3" fill="#f3e7d3" />
        <rect x="-92" y="-92" width="184" height="92" fill="#1f3f6e" />
        <text x="0" y="-40" textAnchor="middle" fontFamily="'Source Sans 3', Arial" fontWeight="700" fontSize="15" fill="#e9b866" letterSpacing="2">REGISTRATION</text>
      </g>
    </g>
  )
}

export function GroundBack() {
  seed = 7
  return (
    <g>
      <rect x="0" y="770" width={WORLD} height="230" fill="url(#grass)" />
      <rect x="0" y="806" width={WORLD} height="70" fill="url(#walk)" />
      <rect x="0" y="806" width={WORLD} height="3" fill="#d4c2a2" />
      <rect x="0" y="873" width={WORLD} height="3" fill="#cdb99a" />
      {Array.from({ length: WORLD / 80 }, (_, i) => <rect key={i} x={i * 80} y="809" width="2" height="64" fill="#dccbab" />)}

      {/* 1 · gate */}
      <Tree x={160} s={1.1} /><Tree x={420} kind="ashoka" s={0.9} />
      <Gate x={820} />
      <Tree x={1260} kind="gulmohar" s={1.1} />
      <Lamp x={1080} /><Flowers x={1120} w={220} /><Lamp x={1560} />
      <Bench x={1700} /><Tree x={1900} s={0.95} />

      {/* 2 · counselling under the gulmohar */}
      <Tree x={2440} kind="gulmohar" s={1.45} />
      <Standee x={2560} />
      <Hedge x={2140} w={180} /><Flowers x={2640} w={260} />
      <Lamp x={2960} /><Tree x={3120} kind="ashoka" />

      {/* 3 · library and verification */}
      <Library x={3250} />
      <BookCart x={3330} />
      <NoticeBoard x={4400} />
      <Bike x={4620} c="#e63946" /><Bike x={4700} c="#2a9d8f" /><Bike x={4780} c="#f4a261" />

      {/* 4 · admissions office */}
      <Admissions x={4870} />
      <Flowers x={4880} w={300} /><Flowers x={5570} w={300} />
      <Tree x={6020} s={1.05} /><Lamp x={6200} />

      {/* 5 · main hall */}
      <MainHall x={6350} />
      <Flowers x={6380} w={260} /><Flowers x={7560} w={260} />
      <Tree x={8100} kind="ashoka" s={1.05} />

      {/* 6 · fountain quad at golden hour */}
      <Tree x={8250} kind="gulmohar" s={1.25} />
      <Fountain x={8620} />
      <Bench x={8920} /><Lamp x={9040} /><Tree x={9220} s={1.15} /><Flowers x={9300} w={260} /><Tree x={9500} kind="ashoka" />
    </g>
  )
}

/* ---------- parallax layers ---------- */
export function MidLayer() {
  seed = 99
  const blocks = []
  for (let i = 0; i < 18; i++) {
    const x = 120 + i * 470 + rnd() * 80, w = 240 + rnd() * 160, h = 240 + rnd() * 200
    blocks.push(
      <g key={i}>
        <rect x={x} y={GY - h} width={w} height={h} fill="url(#brickFar)" />
        <rect x={x - 6} y={GY - h - 12} width={w + 12} height="14" fill="#efe3cf" />
        {Array.from({ length: Math.floor(h / 70) }, (_, r) => Array.from({ length: Math.floor(w / 60) }, (_, c) => (
          <rect key={r + ':' + c} x={x + 18 + c * 60} y={GY - h + 26 + r * 70} width="32" height="42" fill="#a9c3dc" />
        )))}
      </g>,
    )
    blocks.push(<Tree key={'t' + i} x={x + w + 60} s={0.8 + rnd() * 0.3} kind={i % 3 ? 'round' : 'ashoka'} />)
  }
  return <g opacity=".92">{blocks}</g>
}
export function FarLayer() {
  seed = 3
  return (
    <g>
      <path d={`M0 760 ${Array.from({ length: 30 }, (_, i) => `Q${i * 200 + 100} ${560 + rnd() * 120} ${(i + 1) * 200} ${700 + rnd() * 40}`).join(' ')} L6000 800 L0 800 Z`} fill="#b7cfa4" />
      {Array.from({ length: 22 }, (_, i) => {
        const x = i * 260 + rnd() * 60, h = 120 + rnd() * 180, w = 80 + rnd() * 90
        return <rect key={i} x={x} y={780 - h} width={w} height={h} fill="#c9d6e0" />
      })}
      <path d="M2380 700 Q2440 600 2500 700 Z" fill="#c9d6e0" /><rect x="2380" y="700" width="120" height="80" fill="#c9d6e0" />
      <path d="M0 790 L6000 790 L6000 800 L0 800 Z" fill="#9fbf86" />
    </g>
  )
}
export function Clouds() {
  seed = 21
  return (
    <g fill="#fff">
      {Array.from({ length: 16 }, (_, i) => {
        const x = i * 260 + rnd() * 120, y = 90 + rnd() * 200, s = 0.6 + rnd() * 0.8
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity=".85">
            <ellipse cx="0" cy="0" rx="70" ry="26" /><ellipse cx="-34" cy="-14" rx="36" ry="26" /><ellipse cx="22" cy="-24" rx="42" ry="32" />
          </g>
        )
      })}
    </g>
  )
}
export function ForeLayer() {
  seed = 55
  return (
    <g>
      {Array.from({ length: 34 }, (_, i) => {
        const x = i * 380 + rnd() * 200
        return (
          <g key={i}>
            <ellipse cx={x} cy="1000" rx={110 + rnd() * 60} ry={70 + rnd() * 30} fill={i % 2 ? '#3f7a34' : '#4b8a3d'} />
            {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={x + (rnd() - 0.5) * 170} cy={950 + rnd() * 40} r={4 + rnd() * 3} fill={pick(['#e63946', '#ffb703', '#ff6fa3', '#ffffff'])} />)}
          </g>
        )
      })}
    </g>
  )
}
