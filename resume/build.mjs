// Prints a résumé HTML file to an A4 PDF with headless Chrome.
// Usage: node resume/build.mjs [input.html] [output.pdf]
//   defaults: resume/resume.html -> resume/Vedesh-Reddy-Janga-Resume.pdf
//   node resume/build.mjs all     builds every variant listed in VARIANTS
import { spawn } from 'node:child_process'
import { writeFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const here = resolve(import.meta.dirname)
const VARIANTS = [
  ['resume.html', 'Vedesh-Reddy-Janga-Resume.pdf'],
  ['resume-ats.html', 'Vedesh-Reddy-Janga-Resume-ATS.pdf'],
  ['resume-fullstack.html', 'Vedesh-Reddy-Janga-Resume-FullStack.pdf'],
]
const jobs = process.argv[2] === 'all'
  ? VARIANTS.map(([i, o]) => [join(here, i), join(here, o)])
  : [[resolve(process.argv[2] || join(here, 'resume.html')), resolve(process.argv[3] || join(here, 'Vedesh-Reddy-Janga-Resume.pdf'))]]
const chromePath = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const port = 9700 + Math.floor(Math.random() * 200)
const profile = mkdtempSync(join(tmpdir(), 'resume-chrome-'))
const chrome = spawn(chromePath, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

let targets
for (let i = 0; i < 60; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break } catch { await sleep(200) } }
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r))
let id = 0
const pending = new Map()
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) } })
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })

await send('Page.enable')
for (const [input, out] of jobs) {
  await send('Page.navigate', { url: pathToFileURL(input).href })
  await sleep(2500) // let web fonts load
  await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true })
  const pdf = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true })
  writeFileSync(out, Buffer.from(pdf.result.data, 'base64'))
  const pages = (Buffer.from(pdf.result.data, 'base64').toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length
  console.log(`Saved ${out} (${pages} page${pages === 1 ? '' : 's'})`)
}
ws.close()
chrome.kill()
process.exit(0)
