// Joins the journey clips (media/journey) into one film with cross-fades rendered in, for the
// scroll-scrubbed <video>. Run: npm run film
//   SEGMENTS are in play order; step = the journey step (1 Arrival … 6 Campus) that begins with
//   that segment. A step without a segment is covered by the one before it.
//   ss/to trim seconds; fx = where to centre the phone crop (0 left … 1 right).
// Writes public/journey/film-d.mp4 (1280x720), film-m.mp4 (9:16 crop), a still per step, and film.json:
// the film time at which each step begins.
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import ffmpeg from 'ffmpeg-static'
import { path as ffprobe } from 'ffprobe-static'

const SEGMENTS = [
  { step: 1, src: '1.mp4' },
  { step: 2, src: '2.mp4', fx: 0.4 },
  { step: 3, src: '3.mp4', fx: 0.55 },
  { step: 5, src: '5-6.mp4', to: 5 }, // celebration; hard cut at 5.0s
  { step: 6, src: '5-6.mp4', ss: 5.05 }, // up the steps, dissolve to the sunset wide
]
const SRC = 'media/journey', OUT = 'public/journey', FADE = 1.1, FPS = 24
const SIZES = { d: { vf: 'scale=1280:720', crf: 25 }, m: { vf: (fx) => `crop=406:720:max(0\\,min(iw-406\\,iw*${fx}-203)):0`, crf: 27 } }

const length = (f) => +execFileSync(ffprobe, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString()
const segs = SEGMENTS.map((s) => ({ ...s, dur: (s.to ?? length(`${SRC}/${s.src}`)) - (s.ss ?? 0) }))

// each segment starts FADE before the previous one ends; a step begins half-way through its fade
const marks = {}
let at = 0
segs.forEach((s, i) => {
  s.start = i ? at - FADE : 0
  marks[s.step] = +(i ? s.start + FADE / 2 : 0).toFixed(3)
  at = s.start + s.dur
})

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
for (const [size, { vf, crf }] of Object.entries(SIZES)) {
  const inputs = segs.flatMap((s) => [...(s.ss ? ['-ss', s.ss] : []), ...(s.to ? ['-to', s.to] : []), '-i', `${SRC}/${s.src}`].map(String))
  const prep = segs.map((s, i) => `[${i}:v]${typeof vf === 'function' ? vf(s.fx ?? 0.5) : vf},fps=${FPS},format=yuv420p,setsar=1,settb=AVTB[v${i}]`)
  let last = 'v0'
  const fades = segs.slice(1).map((s, i) => {
    const out = `x${i + 1}`
    const f = `[${last}][v${i + 1}]xfade=transition=fade:duration=${FADE}:offset=${s.start.toFixed(3)}[${out}]`
    last = out
    return f
  })
  const file = `${OUT}/film-${size}.mp4`
  execFileSync(ffmpeg, ['-v', 'error', '-y', ...inputs, '-filter_complex', [...prep, ...fades].join(';'), '-map', `[${last}]`, '-an',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-g', '4', '-bf', '0', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', file])
  // one still per step (just past its fade), shown on phones until the video paints
  for (const [step, t] of Object.entries(marks)) execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', String(+t + (+step > 1 ? FADE / 2 : 0.2)), '-i', file, '-frames:v', '1', '-q:v', '4', `${OUT}/still-${size}-${step}.jpg`])
  console.log(`${file}: ${length(file).toFixed(2)}s`)
}
writeFileSync('src/components/StudentJourney/film.json', JSON.stringify({ marks, end: +at.toFixed(3) }) + '\n')
console.log(marks, at)
