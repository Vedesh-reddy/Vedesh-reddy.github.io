// Prints resume/resume.html to an A4 PDF with headless Chrome.
// Usage: node resume/build.mjs [output.pdf]   (default: resume/Vedesh-Reddy-Janga-Resume.pdf)
import { spawn } from 'node:child_process'
import { writeFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const here = resolve(import.meta.dirname)
const out = resolve(process.argv[2] || join(here, 'Vedesh-Reddy-Janga-Resume.pdf'))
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
await send('Page.navigate', { url: pathToFileURL(join(here, 'resume.html')).href })
await sleep(2500) // let the web font load
const fonts = await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => [...document.fonts].filter(f => f.status === "loaded").length)', awaitPromise: true, returnByValue: true })
const pages = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true })
writeFileSync(out, Buffer.from(pages.result.data, 'base64'))
console.log(`Saved ${out} (fonts loaded: ${fonts.result.result.value})`)
ws.close()
chrome.kill()
process.exit(0)
