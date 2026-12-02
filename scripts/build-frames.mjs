// Turns the journey clips in media/journey into WebP frames for the scroll-scrubbed canvas.
// Run: npm run frames
//   Keys are journey steps (1 Arrival … 6 Campus). A clip plays from its step until the next
//   clip's step, so a missing step is covered by the clip before it.
//   ss/to trim seconds; fx = where to centre the phone crop (0 left … 1 right).
//   d/ = desktop, 1280px wide    m/ = phones, 9:16 crop
import { execFileSync } from 'node:child_process'
import { readdirSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import ffmpeg from 'ffmpeg-static'

const CLIPS = {
  1: { src: '1.mp4' },
  2: { src: '2.mp4', fx: 0.4 },
  3: { src: '3.mp4', fx: 0.55 },
  5: { src: '5-6.mp4', to: 5 }, // celebration; hard cut at 5.0s
  6: { src: '5-6.mp4', ss: 5.05 }, // up the steps, dissolve to the sunset wide
}
const SRC = 'media/journey', OUT = 'public/journey', FPS = 12

rmSync(OUT, { recursive: true, force: true })
const counts = {}
for (const [id, { src, ss, to, fx = 0.5 }] of Object.entries(CLIPS)) {
  const sets = { d: 'scale=1280:-2', m: `crop=trunc(ih*9/32)*2:ih:max(0\\,min(iw-ow\\,iw*${fx}-ow/2)):0` }
  for (const [set, vf] of Object.entries(sets)) {
    const dir = `${OUT}/${set}/${id}`
    mkdirSync(dir, { recursive: true })
    const trim = [...(ss ? ['-ss', ss] : []), ...(to ? ['-to', to] : [])].map(String)
    execFileSync(ffmpeg, ['-v', 'error', ...trim, '-i', `${SRC}/${src}`, '-an', '-vf', `fps=${FPS},${vf}`, '-c:v', 'libwebp', '-quality', set === 'd' ? '62' : '58', `${dir}/%03d.webp`])
    counts[id] = readdirSync(dir).length
  }
  console.log(`clip ${id}: ${counts[id]} frames`)
}
writeFileSync('src/components/StudentJourney/frames.json', JSON.stringify(counts) + '\n')
