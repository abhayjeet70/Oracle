// All six environments share one 1600x900 coordinate space so the single
// student figure (Figure, wrapped in .sj-hero) can move between them.

const SKIN = '#c68d66'
const SKIN_D = '#b87d58'
const HAIR = '#1d1612'
const INK = '#1c2a3a'
const WALL = '#efe8dc'
const FLOOR = '#d3c6b1'

// Feet at (0,0), facing right. Same proportions everywhere.
export const Figure = ({ shirt = '#8fb4dc', sleeve = '#7fa6d1', pants = '#17233a', bag = '#7b2d3b', hero }) => (
  <g>
    <ellipse className="sj-shadow" cx="0" cy="2" rx="46" ry="8" fill="#000" opacity=".14" />
    <g className="sj-leg sj-leg-b">
      <rect x="-14" y="-112" width="24" height="106" rx="11" fill={pants} />
      <path d="M-16 -8h34a6 6 0 0 1 6 6v4h-40z" fill="#2a2522" />
    </g>
    <g className="sj-leg sj-leg-f">
      <rect x="-12" y="-112" width="24" height="106" rx="11" fill={pants} style={{ filter: 'brightness(1.15)' }} />
      <path d="M-14 -8h34a6 6 0 0 1 6 6v4h-40z" fill="#332d29" />
    </g>
    {bag && (
      <g>
        <rect x="-54" y="-206" width="34" height="86" rx="13" fill={bag} />
        <rect x="-51" y="-170" width="26" height="24" rx="7" fill="#000" opacity=".18" />
      </g>
    )}
    <path d="M-30 -184q0-24 30-24t30 24v80h-60z" fill={shirt} />
    <path d="M-10 -206l10 14l10 -14" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="3" />
    {bag && <path d="M-20 -204L-4 -150" stroke="#000" strokeOpacity=".3" strokeWidth="7" strokeLinecap="round" />}
    <rect x="-8" y="-224" width="16" height="20" fill={SKIN_D} />
    <g>
      <circle cx="2" cy="-246" r="27" fill={SKIN} />
      <circle cx="-8" cy="-243" r="6" fill={SKIN_D} />
      <path d="M-26 -248q-2-34 30-34q32 0 28 26q-14-12-34-8q-10 2-16 18z" fill={HAIR} />
      <circle cx="17" cy="-249" r="2.6" fill={HAIR} />
      <path d="M12 -257q5-3 10 0" stroke={HAIR} strokeWidth="2" fill="none" strokeLinecap="round" />
      {hero ? (
        <>
          <path className="sj-mouth" d="M14 -233q6 1.5 11 0" stroke="#7a4632" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path className="sj-smile" opacity="0" d="M12 -235q8 9 15 0" stroke="#7a4632" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <path d="M13 -233q6 3 11 0" stroke="#7a4632" strokeWidth="2" fill="none" strokeLinecap="round" />
      )}
    </g>
    <g className="sj-arm">
      <rect x="-8" y="-198" width="17" height="86" rx="8.5" fill={sleeve} />
      <circle cx=".5" cy="-110" r="9" fill={SKIN} />
    </g>
  </g>
)

// Same counsellor in scenes 2 and 5. Seated: only upper body shows above the desk.
const Counsellor = ({ x, y, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <circle cx="-22" cy="-168" r="12" fill="#2b211c" />
    <path d="M-34 -10v-80q0-26 34-26t34 26v80z" fill="#2c3e5c" />
    <path d="M-9 -116l9 28l9 -28z" fill="#f3f1ec" />
    <rect x="-8" y="-134" width="16" height="20" fill="#a8714f" />
    <circle cx="2" cy="-153" r="25" fill="#b5784f" />
    <path d="M-23 -150q-2-30 26-30q28 0 26 24q-16-10-34-6q-12 4-18 12z" fill="#2b211c" />
    <circle cx="16" cy="-155" r="7" fill="none" stroke="#222" strokeWidth="2" />
    <path d="M14 -139q5 3 10 0" stroke="#6b3a28" strokeWidth="2" fill="none" strokeLinecap="round" />
    <g className="sj-c-arm">
      <rect x="-6" y="-108" width="16" height="74" rx="8" fill="#24344f" />
      <circle cx="2" cy="-34" r="8" fill="#b5784f" />
    </g>
  </g>
)

const Plant = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 -120q-30-60 10-110q10 50 30 110z" fill="#4f7a55" />
    <path d="M40 -120q30-70-15-120q-5 60-25 120z" fill="#5d8c62" />
    <path d="M0 -120q-5-90 5-140q20 70 5 140z" fill="#3f6646" />
    <path d="M-34 -120h68l-10 120h-48z" fill="#c9b79a" />
  </g>
)

const Wall = ({ fill = WALL }) => (
  <>
    <rect width="1600" height="900" fill={fill} />
    <rect y="760" width="1600" height="140" fill={FLOOR} />
    <rect y="752" width="1600" height="10" fill="#e2d8c8" />
  </>
)

const Window = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="url(#sj-sky)" stroke="#d8cfbf" strokeWidth="14" />
    <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} stroke="#d8cfbf" strokeWidth="8" />
    <path d={`M${x} ${y + h}L${x + w + 260} 900H${x - 40}z`} fill="#fff" opacity=".18" />
  </g>
)

export const Defs = () => (
  <defs>
    <linearGradient id="sj-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#cfe0ea" />
      <stop offset="1" stopColor="#f3efe6" />
    </linearGradient>
    <linearGradient id="sj-dusk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#dfe8ee" />
      <stop offset=".7" stopColor="#f6e6cb" />
    </linearGradient>
    <radialGradient id="sj-glow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#fff6df" />
      <stop offset="1" stopColor="#fff6df" stopOpacity="0" />
    </radialGradient>
  </defs>
)

/* ---------- 01 Beginning: building exterior ---------- */
export const Scene1 = () => (
  <g className="sj-scene sj-s1">
    <rect width="1600" height="900" fill="url(#sj-sky)" />
    <rect x="150" y="140" width="1300" height="620" fill="#f2ece2" />
    <rect x="150" y="140" width="1300" height="26" fill="#e0d5c3" />
    {[230, 410, 1170, 1320].map((x) =>
      [220, 450].map((y) => (
        <g key={x + '-' + y}>
          <rect x={x} y={y} width="110" height="160" fill="#c4d4de" stroke="#ddd3c2" strokeWidth="10" />
          <rect x={x + 10} y={y + 10} width="40" height="140" fill="#fff" opacity=".25" />
        </g>
      ))
    )}
    <rect x="720" y="230" width="480" height="84" rx="4" fill={INK} />
    <text x="960" y="270" textAnchor="middle" fill="#e9d7ae" fontSize="26" fontWeight="600" letterSpacing="5">ORACLE MEDICAL ADVISORY</text>
    <text x="960" y="298" textAnchor="middle" fill="#b9c3cc" fontSize="15" letterSpacing="3">ADMISSION COUNSELLING CENTRE</text>
    <rect x="845" y="372" width="230" height="390" fill="#2a3644" />
    <rect x="857" y="384" width="206" height="376" fill="#f7e9cf" />
    <circle cx="960" cy="560" r="220" fill="url(#sj-glow)" />
    <rect className="sj-door-l" x="857" y="384" width="103" height="376" fill="#a9c0cd" opacity=".95" />
    <rect className="sj-door-r" x="960" y="384" width="103" height="376" fill="#a9c0cd" opacity=".95" />
    <g className="sj-welcome" opacity="0">
      <rect x="1090" y="380" width="210" height="58" rx="29" fill="#fff" />
      <path d="M1110 432l-18 22l34-14z" fill="#fff" />
      <text x="1195" y="416" textAnchor="middle" fontSize="20" fill={INK} fontWeight="600">Welcome in!</text>
    </g>
    <rect y="760" width="1600" height="140" fill="#d6ccbb" />
    <path d="M0 800H1600M0 850H1600" stroke="#c9bea9" strokeWidth="3" />
    <Plant x={760} y={760} />
    <Plant x={1160} y={760} />
  </g>
)

/* ---------- 02 Counselling room ---------- */
const COURSES = [
  ['MBBS', 'Bachelor of Medicine'],
  ['BDS', 'Dental Surgery'],
  ['BAMS', 'Ayurvedic Medicine'],
  ['BHMS', 'Homoeopathy'],
]
export const Scene2 = () => (
  <g className="sj-scene sj-s2" opacity="0">
    <Wall />
    <Window x={120} y={150} w={330} h={360} />
    <rect x="740" y="190" width="160" height="120" fill="#fff" stroke="#b08a64" strokeWidth="8" />
    <path d="M770 230h100M770 255h80M770 280h60" stroke="#cfc6b5" strokeWidth="5" />
    <g>
      <rect x="1270" y="170" width="210" height="590" fill="#b99877" />
      {[240, 360, 480, 600].map((y, i) => (
        <g key={y}>
          <rect x="1282" y={y} width="186" height="8" fill="#8a6a4c" />
          {[0, 1, 2, 3, 4, 5].map((b) => (
            <rect key={b} x={1290 + b * 28} y={y - 70 + (b % 2) * 8} width="22" height={70 - (b % 2) * 8} fill={['#2f7a72', '#c19a4b', '#7b2d3b', INK, '#d8cfbf'][(b + i) % 5]} />
          ))}
        </g>
      ))}
    </g>
    <rect x="540" y="520" width="16" height="130" rx="6" fill="#4a3a2d" />
    <rect x="540" y="640" width="120" height="16" rx="6" fill="#5a4636" />
    <path d="M560 656v104M650 656v104" stroke="#4a3a2d" strokeWidth="8" />
    <rect x="1150" y="470" width="20" height="170" rx="6" fill="#4a3a2d" />
    <Counsellor x={1130} y={642} flip />
  </g>
)
export const Scene2Front = () => (
  <g className="sj-scene sj-s2" opacity="0">
    <rect x="820" y="470" width="160" height="104" rx="6" fill={INK} />
    <rect x="830" y="480" width="140" height="84" rx="3" fill="#2f7a72" opacity=".55" />
    <rect x="890" y="574" width="20" height="30" fill="#3a4552" />
    <rect x="650" y="604" width="440" height="20" rx="4" fill="#9b7653" />
    <rect x="670" y="624" width="400" height="136" fill="#b08a64" />
    <path d="M870 624v136" stroke="#9b7653" strokeWidth="4" />
    <g className="sj-folder2" opacity="0">
      <rect x="1000" y="540" width="96" height="66" rx="5" fill="#d8b26e" />
      <rect x="1000" y="532" width="40" height="14" rx="4" fill="#d8b26e" />
      <text x="1048" y="580" textAnchor="middle" fontSize="11" fill="#6b5230" fontWeight="600">APPLICATION</text>
    </g>
    <g className="sj-cards">
      {COURSES.map(([t, s], i) => (
        <g key={t} className={'sj-card' + (i === 0 ? ' sj-card-pick' : '')} opacity="0">
          <rect x={470 + i * 200} y="250" width="176" height="100" rx="14" fill="#fff" stroke="#e2dccf" strokeWidth="2" />
          {i === 0 && <rect className="sj-pick-ring" opacity="0" x={466} y="246" width="184" height="108" rx="17" fill="none" stroke="#c19a4b" strokeWidth="4" />}
          <text x={490 + i * 200} y="295" fontSize="28" fontFamily="Fraunces, serif" fill={INK}>{t}</text>
          <text x={490 + i * 200} y="325" fontSize="14" fill="#6b7480">{s}</text>
          {i === 0 && (
            <g className="sj-pick-check" opacity="0">
              <circle cx="618" cy="278" r="16" fill="#2f8f5b" />
              <path d="M610 278l6 6l10-12" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            </g>
          )}
        </g>
      ))}
    </g>
  </g>
)

/* ---------- 03 Documentation ---------- */
const DOCS = ['Class 10 Marksheet', 'Class 12 Marksheet', 'NEET Scorecard', 'Aadhaar / ID Proof', 'Photographs']
const Doc = ({ i, title }) => (
  <g className="sj-doc" opacity="0">
    <rect x={455 + i * 135} y="250" width="118" height="156" rx="4" fill="#fff" stroke="#ddd5c6" />
    <rect x={455 + i * 135} y="250" width="118" height="22" rx="4" fill={i === 2 ? '#2f7a72' : INK} />
    <text x={514 + i * 135} y="292" textAnchor="middle" fontSize="11" fill={INK} fontWeight="600">{title}</text>
    {i === 4 ? (
      <g>
        <rect x={489 + i * 135} y="304" width="50" height="62" fill="#dfe8ef" />
        <circle cx={514 + i * 135} cy="326" r="12" fill={SKIN} />
        <path d={`M${502 + i * 135} 324q0-14 13-14q13 0 12 12q-6-5-15-3z`} fill={HAIR} />
        <path d={`M${498 + i * 135} 366q0-22 16-22t16 22z`} fill="#8fb4dc" />
      </g>
    ) : (
      <path d={`M${467 + i * 135} 312h94M${467 + i * 135} 330h80M${467 + i * 135} 348h90M${467 + i * 135} 366h60M${467 + i * 135} 384h76`} stroke="#d9d3c7" strokeWidth="5" />
    )}
    <g className="sj-doc-check" opacity="0">
      <circle cx={562 + i * 135} cy="398" r="13" fill="#2f8f5b" />
      <path d={`M${556 + i * 135} 398l5 5l8-10`} stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  </g>
)
export const Scene3 = () => (
  <g className="sj-scene sj-s3" opacity="0">
    <Wall fill="#ece5d8" />
    <rect x="560" y="120" width="480" height="64" rx="4" fill={INK} />
    <text x="800" y="161" textAnchor="middle" fill="#e9d7ae" fontSize="22" letterSpacing="4" fontWeight="600">DOCUMENTATION DESK</text>
    <rect x="1240" y="230" width="250" height="300" rx="10" fill="#e4dccd" />
    <text x="1365" y="262" textAnchor="middle" fontSize="13" letterSpacing="3" fill="#6b7480" fontWeight="600">VERIFICATION</text>
    <rect x="1265" y="280" width="200" height="226" rx="6" fill="#f7f3ec" stroke="#d8cfbf" strokeDasharray="8 6" />
    <rect x="400" y="560" width="1150" height="22" rx="4" fill="#9b7653" />
    <rect x="420" y="582" width="1110" height="178" fill="#b08a64" />
    <path d="M790 582v178M1160 582v178" stroke="#9b7653" strokeWidth="4" />
    <g className="sj-folder3">
      <rect x="440" y="500" width="110" height="60" rx="5" fill="#d8b26e" />
      <rect x="440" y="492" width="44" height="14" rx="4" fill="#d8b26e" />
    </g>
    {DOCS.map((t, i) => <Doc key={t} i={i} title={t} />)}
    <g className="sj-vfold" opacity="0">
      <rect x="1265" y="280" width="200" height="226" rx="6" fill="#d8b26e" />
      <rect x="1265" y="270" width="80" height="20" rx="5" fill="#d8b26e" />
      <text x="1365" y="380" textAnchor="middle" fontSize="16" fill="#6b5230" fontWeight="600" letterSpacing="2">APPLICATION</text>
      <text x="1365" y="404" textAnchor="middle" fontSize="12" fill="#6b5230" letterSpacing="2">COMPLETE FILE</text>
    </g>
    <g className="sj-stamp" opacity="0">
      <rect x="1290" y="420" width="150" height="50" rx="6" fill="none" stroke="#2f8f5b" strokeWidth="4" transform="rotate(-10 1365 445)" />
      <text x="1365" y="453" textAnchor="middle" fontSize="22" fill="#2f8f5b" fontWeight="600" letterSpacing="3" transform="rotate(-10 1365 445)">VERIFIED</text>
    </g>
  </g>
)

/* ---------- 04 Registration ---------- */
const FIELDS = [
  ['Student Name', 'Aarav Sharma'],
  ['NEET Score', '642 / 720'],
  ['Category', 'General'],
  ['Preferred Course', 'MBBS'],
  ['Preferred State', 'Madhya Pradesh'],
]
export const Scene4 = () => (
  <g className="sj-scene sj-s4" opacity="0">
    <Wall fill="#ebe5da" />
    <Window x={1180} y={150} w={300} h={330} />
    <rect x="120" y="200" width="170" height="220" fill="#fff" stroke="#b08a64" strokeWidth="8" />
    <circle cx="205" cy="290" r="44" fill="#2f7a72" opacity=".25" />
  </g>
)
export const Scene4Front = () => (
  <g className="sj-scene sj-s4" opacity="0">
    <rect x="280" y="600" width="1140" height="20" rx="4" fill="#9b7653" />
    <rect x="300" y="620" width="1100" height="140" fill="#b08a64" />
    <path d="M590 600h420l40-12h-500z" fill="#9aa3ad" />
    <g className="sj-lid">
      <rect x="560" y="250" width="480" height="338" rx="12" fill={INK} />
      <rect x="572" y="262" width="456" height="314" rx="4" fill="#fbfaf7" />
      <text x="592" y="294" fontSize="15" fill={INK} fontWeight="600">Admission Application</text>
      <text x="1008" y="294" textAnchor="end" fontSize="11" fill="#8a929b">Oracle Medical Advisory</text>
      {FIELDS.map(([l, v], i) => (
        <g key={l}>
          <text x="592" y={336 + i * 40} fontSize="12" fill="#6b7480">{l}</text>
          <rect x="736" y={318 + i * 40} width="272" height="28" rx="5" fill="#fff" stroke="#dcd5c8" />
          <text x="746" y={337 + i * 40} fontSize="13" fill={INK}>{v}</text>
          <rect className="sj-cover" x="738" y={320 + i * 40} width="268" height="24" fill="#fff" />
        </g>
      ))}
      <g className="sj-submit">
        <rect x="592" y="530" width="124" height="32" rx="16" fill="#2f7a72" />
        <text x="654" y="551" textAnchor="middle" fontSize="13" fill="#fff" fontWeight="600">Submit</text>
      </g>
      <g className="sj-success" opacity="0">
        <rect x="572" y="262" width="456" height="314" rx="4" fill="#fbfaf7" />
        <circle cx="800" cy="360" r="38" fill="#2f8f5b" />
        <path d="M782 360l12 12l24-26" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
        <text x="800" y="436" textAnchor="middle" fontSize="20" fill={INK} fontFamily="Fraunces, serif">Registration Successful</text>
        <text x="800" y="470" textAnchor="middle" fontSize="12" fill="#6b7480" letterSpacing="2">APPLICATION ID</text>
        <text x="800" y="500" textAnchor="middle" fontSize="22" fill="#2f7a72" fontWeight="600" letterSpacing="2">OMA-2026-04817</text>
      </g>
    </g>
  </g>
)

/* ---------- 05 Admission confirmed ---------- */
export const Scene5 = () => (
  <g className="sj-scene sj-s5" opacity="0">
    <Wall />
    <Window x={620} y={150} w={300} h={330} />
    <rect x="1330" y="330" width="180" height="430" fill="#2a3644" />
    <rect x="1342" y="342" width="156" height="418" fill="url(#sj-dusk)" />
    <circle cx="1420" cy="560" r="200" fill="url(#sj-glow)" />
    <rect className="sj-exit-door" x="1342" y="342" width="156" height="418" fill="#8c6a4b" />
    <rect x="1360" y="290" width="120" height="30" rx="4" fill="#2f8f5b" />
    <text x="1420" y="311" textAnchor="middle" fontSize="14" fill="#fff" fontWeight="600" letterSpacing="2">CAMPUS →</text>
    <rect x="270" y="470" width="20" height="170" rx="6" fill="#4a3a2d" />
    <Counsellor x={300} y={642} />
    <rect x="160" y="604" width="380" height="20" rx="4" fill="#9b7653" />
    <rect x="180" y="624" width="340" height="136" fill="#b08a64" />
  </g>
)
export const Scene5Front = () => (
  <g className="sj-scene sj-s5" opacity="0">
    <g className="sj-toast" opacity="0">
      <rect x="1020" y="60" width="400" height="84" rx="16" fill="#fff" stroke="#e2dccf" />
      <circle cx="1066" cy="102" r="20" fill="#2f8f5b" />
      <path d="M1058 102l6 6l10-12" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <text x="1100" y="96" fontSize="16" fill={INK} fontWeight="600">Admission Confirmed</text>
      <text x="1100" y="120" fontSize="13" fill="#6b7480">Your seat allotment letter is ready</text>
    </g>
    <g className="sj-letter" opacity="0">
      <rect x="600" y="170" width="400" height="500" rx="6" fill="#fffdf8" stroke="#e2dccf" />
      <rect x="600" y="170" width="400" height="10" fill="#c19a4b" />
      <text x="800" y="240" textAnchor="middle" fontSize="13" letterSpacing="4" fill="#6b7480">LETTER OF ADMISSION</text>
      <text x="800" y="290" textAnchor="middle" fontSize="34" fontFamily="Fraunces, serif" fill={INK}>Congratulations</text>
      <text x="800" y="326" textAnchor="middle" fontSize="16" fill={INK}>Aarav Sharma</text>
      <path d="M650 370h300M650 398h260M650 426h290M650 454h220" stroke="#e4ddd0" strokeWidth="6" />
      <text x="800" y="510" textAnchor="middle" fontSize="20" fill="#2f7a72" fontWeight="600">MBBS · Session 2026–27</text>
      <circle cx="900" cy="600" r="38" fill="none" stroke="#c19a4b" strokeWidth="4" />
      <circle cx="900" cy="600" r="28" fill="#c19a4b" opacity=".2" />
      <path d="M660 610h120" stroke={INK} strokeWidth="2" />
      <text x="660" y="630" fontSize="11" fill="#8a929b">Admissions Office</text>
    </g>
  </g>
)

/* ---------- 06 Campus + classroom ---------- */
const Tree = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-8" y="-80" width="16" height="80" fill="#6b5137" />
    <circle cx="0" cy="-120" r="56" fill="#4e7a52" />
    <circle cx="-36" cy="-96" r="40" fill="#5b8a5d" />
    <circle cx="38" cy="-100" r="42" fill="#45704a" />
  </g>
)
export const Peers = () => (
  <g className="sj-peers">
    {[
      [250, 735, '#e3c27a', '#c9a862', '#3d3d3d', '#2f5b8a'],
      [1200, 760, '#b9d3c6', '#a3c3b3', '#4a3b2e', null],
      [1380, 730, '#f0e6d6', '#e2d6c2', '#22324a', '#3d6b4f'],
    ].map(([x, y, shirt, sleeve, pants, bag], i) => (
      <g key={i} className="sj-peer" transform={`translate(${x} ${y}) scale(.55)`}>
        <Figure shirt={shirt} sleeve={sleeve} pants={pants} bag={bag} />
      </g>
    ))}
  </g>
)
export const Scene6 = () => (
  <g className="sj-scene sj-s6" opacity="0">
    <rect width="1600" height="900" fill="url(#sj-dusk)" />
    <circle cx="1240" cy="260" r="260" fill="url(#sj-glow)" />
    <g className="sj-campus">
      <rect x="260" y="330" width="260" height="310" fill="#e8dcc6" />
      <rect x="1080" y="330" width="260" height="310" fill="#e8dcc6" />
      {[290, 360, 430, 1110, 1180, 1250].map((x) => [370, 470, 560].map((y) => <rect key={x + '-' + y} x={x} y={y} width="40" height="56" fill="#b7c7d1" />))}
      <circle cx="800" cy="250" r="90" fill="#d9c9ab" />
      <rect x="760" y="140" width="80" height="30" fill="#d9c9ab" />
      <rect x="520" y="250" width="560" height="390" fill="#efe4cf" />
      <path d="M500 260L800 150L1100 260z" fill="#e2d4b9" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={560 + i * 76} y="300" width="24" height="300" fill="#fbf6ec" />)}
      <rect x="520" y="600" width="560" height="40" fill="#d9c9ab" />
      <Tree x={170} y={650} s={1.3} />
      <Tree x={1440} y={650} s={1.4} />
      <Tree x={1180} y={650} s={0.9} />
      <Tree x={420} y={650} s={0.9} />
    </g>
    <rect y="640" width="1600" height="260" fill="#9cb57d" />
    <path d="M740 640h120l260 260H480z" fill="#e3d6bd" />
    <g className="sj-gate">
      <rect x="560" y="420" width="56" height="350" fill="#d9c9ab" />
      <rect x="984" y="420" width="56" height="350" fill="#d9c9ab" />
      <rect x="548" y="400" width="504" height="46" rx="4" fill={INK} />
      <text x="800" y="431" textAnchor="middle" fontSize="20" letterSpacing="5" fill="#e9d7ae" fontWeight="600">MEDICAL COLLEGE</text>
      <g className="sj-gate-l">
        <rect x="616" y="500" width="184" height="10" fill="#2c3440" />
        <rect x="616" y="740" width="184" height="10" fill="#2c3440" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((b) => <rect key={b} x={622 + b * 23} y="490" width="6" height="270" fill="#2c3440" />)}
      </g>
      <g className="sj-gate-r">
        <rect x="800" y="500" width="184" height="10" fill="#2c3440" />
        <rect x="800" y="740" width="184" height="10" fill="#2c3440" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((b) => <rect key={b} x={810 + b * 23} y="490" width="6" height="270" fill="#2c3440" />)}
      </g>
    </g>
  </g>
)
export const Scene7 = () => (
  <g className="sj-scene sj-s7" opacity="0">
    <Wall fill="#e9e4da" />
    <rect x="380" y="130" width="840" height="300" rx="6" fill="#2d4a3e" stroke="#8a6a4c" strokeWidth="12" />
    <text x="800" y="230" textAnchor="middle" fontSize="40" fontFamily="Fraunces, serif" fill="#eef1ea">Welcome, Batch of 2026</text>
    <text x="800" y="290" textAnchor="middle" fontSize="20" fill="#cfd8cf" letterSpacing="2">Human Anatomy · Lecture 01</text>
    <path d="M560 340q120-30 240 0t240 0" stroke="#cfd8cf" strokeWidth="3" fill="none" opacity=".6" />
  </g>
)
export const Scene7Front = () => (
  <g className="sj-scene sj-s7" opacity="0">
    {[180, 620, 1060].map((x) => (
      <g key={x}>
        <rect x={x} y="640" width="360" height="18" rx="4" fill="#9b7653" />
        <rect x={x + 16} y="658" width="328" height="102" fill="#b08a64" />
      </g>
    ))}
  </g>
)
