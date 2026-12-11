// Builds the "Notes" blog from Markdown files in /notes.
//   - Published posts (draft: false) become static pages at /notes/<slug>/
//   - /notes/ lists them, src/notes.json feeds the homepage section, public/sitemap.xml includes them
//   - Drafts are skipped unless NOTES_DRAFTS=1 (local preview: npm run notes:preview)
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { marked } from 'marked'

const root = resolve(import.meta.dirname, '..')
const SITE = 'https://vedesh-reddy.github.io'
const showDrafts = process.env.NOTES_DRAFTS === '1'
const clarityId = process.env.VITE_CLARITY_ID || readEnv('VITE_CLARITY_ID')

function readEnv(key) {
  try {
    const line = readFileSync(join(root, '.env'), 'utf8').split('\n').find((l) => l.startsWith(key + '='))
    return line ? line.slice(key.length + 1).trim() : ''
  } catch {
    return ''
  }
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function parse(file) {
  const raw = readFileSync(file, 'utf8')
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!m) throw new Error(`Missing front matter in ${file}`)
  const meta = {}
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, '$1')
  }
  return {
    ...meta,
    draft: meta.draft === 'true',
    tags: (meta.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
    body: m[2],
  }
}

const notesDir = join(root, 'notes')
const posts = readdirSync(notesDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => parse(join(notesDir, f)))
  .filter((p) => showDrafts || !p.draft)
  .sort((a, b) => (a.date < b.date ? 1 : -1))

const fmtDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const minutes = (body) => Math.max(1, Math.round(body.split(/\s+/).length / 220))

const clarity = clarityId
  ? `<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${esc(clarityId)}");clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});</script>`
  : ''

const css = `
:root{--orange:#ff5a1f;--ink:#c2410c;--bg:#fff;--fg:#0a0a0a;--muted:#5c5c5c;--line:#e6e6e6;--paper:#f6f6f6;--code:#111}
:root[data-theme=dark]{--bg:#0c0c0c;--fg:#f2f2f2;--muted:#a3a3a3;--line:#2a2a2a;--paper:#161616;--ink:#ff8a5c;color-scheme:dark}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:400 1.06rem/1.75 Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit}a:focus-visible,button:focus-visible{outline:2px solid var(--orange);outline-offset:3px}
.wrap{max-width:760px;margin:0 auto;padding:0 20px}
.top{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--bg) 86%,transparent);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;height:64px;max-width:1000px}
.brand{display:inline-flex;align-items:center;gap:10px;text-decoration:none;font:700 1.05rem Urbanist,sans-serif}
.brand b{width:34px;height:34px;border-radius:50%;background:var(--orange);color:#0a0a0a;display:grid;place-items:center;font:800 .85rem Urbanist,sans-serif}
.top nav{display:flex;gap:18px;font:600 .95rem Urbanist,sans-serif}.top nav a{text-decoration:none;opacity:.75}.top nav a:hover{opacity:1}
header.post{padding:56px 0 8px}
.meta{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;color:var(--muted);font-size:.92rem}
.meta .dot{width:8px;height:8px;background:var(--orange)}
h1{font:800 clamp(2rem,5vw,3rem)/1.1 Urbanist,sans-serif;letter-spacing:-.03em;margin:14px 0 14px}
.lede{font-size:1.2rem;color:var(--muted);margin:0}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin:22px 0 0;padding:0;list-style:none}.tags li{font-size:.8rem;font-weight:600;padding:4px 10px;border:1px solid var(--line)}
article{padding:20px 0 40px;border-top:1px solid var(--line);margin-top:32px}
article h2{font:700 1.6rem/1.25 Urbanist,sans-serif;letter-spacing:-.02em;margin:44px 0 10px}
article h3{font:700 1.25rem Urbanist,sans-serif;margin:30px 0 8px}
article p,article li{color:var(--fg)}article li+li{margin-top:6px}
article a{text-decoration:underline;text-decoration-color:var(--orange);text-underline-offset:3px}
article strong{font-weight:650}
article code{font:500 .88em ui-monospace,SFMono-Regular,Menlo,monospace;background:var(--paper);border:1px solid var(--line);padding:1px 6px}
article pre{background:var(--code);color:#e5e5e5;padding:18px 20px;overflow:auto;border-left:3px solid var(--orange);line-height:1.6;font-size:.86rem}
article pre code{background:none;border:0;padding:0;color:inherit}
article table{width:100%;border-collapse:collapse;margin:24px 0;font-size:.95rem;display:block;overflow-x:auto}
article th,article td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}
article th{font:700 .9rem Inter,sans-serif;border-bottom:2px solid var(--fg)}
.flow{display:flex;flex-wrap:wrap;align-items:stretch;gap:10px;margin:26px 0;padding:18px;background:var(--paper);border:1px solid var(--line)}
.flow div{flex:1 1 130px;padding:12px 14px;background:var(--bg);border:1px solid var(--line);border-top:3px solid var(--orange)}
.flow b{display:block;font:700 1rem Urbanist,sans-serif}.flow span{display:block;font-size:.86rem;color:var(--muted);line-height:1.4;margin-top:4px}
.flow i{align-self:center;font-style:normal;font-weight:700;color:var(--orange)}
@media (max-width:600px){.flow{flex-direction:column}.flow div{flex:none}.flow i{transform:rotate(90deg);align-self:center}}
article blockquote{margin:24px 0;padding:12px 18px;border-left:3px solid var(--orange);background:var(--paper)}
.end{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;padding:28px 0 64px;border-top:1px solid var(--line)}
.btn{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;font:700 1rem Urbanist,sans-serif;text-decoration:none}
.btn.o{background:var(--orange);color:#0a0a0a}.btn.o:hover{background:var(--fg);color:var(--bg)}
.btn.l{border:1.5px solid var(--fg)}.btn.l:hover{background:var(--fg);color:var(--bg)}
.list{list-style:none;margin:32px 0 64px;padding:0;border-top:1px solid var(--line)}
.list li{border-bottom:1px solid var(--line)}.list a{display:block;padding:26px 0;text-decoration:none}
.list h2{font:700 1.5rem/1.25 Urbanist,sans-serif;margin:6px 0}.list p{margin:0;color:var(--muted)}
.list a:hover h2{color:var(--ink)}
.draft{display:inline-block;background:#fde68a;color:#0a0a0a;font:700 .75rem Inter,sans-serif;padding:3px 8px;margin-left:8px}
`

const head = (title, desc, url, image) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<script>(function(){var t=null;try{t=localStorage.getItem('vr-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t})()</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="article" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(desc)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${image}" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Urbanist:wght@700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>${css}</style>
${clarity}
</head>
<body>
<div class="top"><div class="wrap"><a class="brand" href="/"><b>VR</b>Vedesh Reddy</a><nav aria-label="Notes"><a href="/notes/">Notes</a><a href="/#projects">Work</a><a href="/#contact">Contact</a></nav></div></div>
`

const outDir = join(root, 'public', 'notes')
if (existsSync(outDir)) rmSync(outDir, { recursive: true })
if (posts.length) mkdirSync(outDir, { recursive: true })

for (const p of posts) {
  const url = `${SITE}/notes/${p.slug}/`
  const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.summary, datePublished: p.date, author: { '@type': 'Person', name: 'Vedesh Reddy Janga', url: SITE }, url, image: `${SITE}/og-image.jpg` }
  const html = `${head(`${p.title} · Vedesh Reddy`, p.summary, url, `${SITE}/og-image.jpg`)}
<main class="wrap">
<header class="post">
  <p class="meta"><span class="dot" aria-hidden="true"></span><a href="/notes/">Notes</a><span>${fmtDate(p.date)}</span><span>${minutes(p.body)} min read</span>${p.draft ? '<span class="draft">DRAFT</span>' : ''}</p>
  <h1>${esc(p.title)}</h1>
  <p class="lede">${esc(p.summary)}</p>
  <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
</header>
<article>
${marked.parse(p.body)}
</article>
<div class="end"><a class="btn l" href="/notes/">← All notes</a><a class="btn o" href="/#contact">Work with me</a></div>
</main>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</body></html>
`
  mkdirSync(join(outDir, p.slug), { recursive: true })
  writeFileSync(join(outDir, p.slug, 'index.html'), html)
}

if (posts.length) writeFileSync(join(outDir, 'index.html'), `${head('Notes · Vedesh Reddy', 'Notes on Salesforce Commerce Cloud, storefront engineering and AI-assisted development by Vedesh Reddy Janga.', `${SITE}/notes/`, `${SITE}/og-image.jpg`)}
<main class="wrap">
<header class="post"><p class="meta"><span class="dot" aria-hidden="true"></span>Notes</p><h1>Notes on storefront engineering</h1><p class="lede">What I've learned building on Salesforce Commerce Cloud: integrations, SFRA patterns and shipping faster with AI tools.</p></header>
<ul class="list">
${posts.map((p) => `<li><a href="/notes/${p.slug}/"><p class="meta">${fmtDate(p.date)} · ${minutes(p.body)} min read${p.draft ? '<span class="draft">DRAFT</span>' : ''}</p><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p></a></li>`).join('\n')}
</ul>
</main></body></html>
`)

writeFileSync(join(root, 'src', 'notes.json'), JSON.stringify(posts.map(({ title, slug, date, summary, tags, draft, body }) => ({ title, slug, date, summary, tags, draft, minutes: minutes(body) })), null, 2) + '\n')

const urls = [`${SITE}/`, ...(posts.some((p) => !p.draft) ? [`${SITE}/notes/`] : []), ...posts.filter((p) => !p.draft).map((p) => `${SITE}/notes/${p.slug}/`)]
writeFileSync(join(root, 'public', 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`)

console.log(`notes: ${posts.length} built${showDrafts ? ' (including drafts)' : ''}: ${posts.map((p) => p.slug + (p.draft ? ' [draft]' : '')).join(', ') || 'none published'}`)
