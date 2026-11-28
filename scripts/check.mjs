// Post-build checks, run with `npm test` (and in CI before deploying).
// Fails if the built site is missing assets, metadata, anchors or readable contrast,
// or if long dashes slip into the content.
import { readFile, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const failures = []
const fail = (msg) => failures.push(msg)
const pass = (msg) => console.log(`  ok  ${msg}`)

// 1. Built HTML exists and is pre-rendered
const html = await readFile(path.join(root, 'dist', 'index.html'), 'utf8').catch(() => '')
if (!html) {
  fail('dist/index.html missing, run `npm run build` first')
} else if (!/<div id="root"><a /.test(html) || !html.includes('Raghav Khandelwal</h1>')) {
  fail('dist/index.html is not pre-rendered (root is empty)')
} else {
  pass('page is pre-rendered')
}

// 2. Metadata for search and link previews
const metas = {
  description: /<meta name="description" content="[^"]+"/,
  canonical: /<link rel="canonical" href="https:\/\/[^"]+"/,
  'og:title': /<meta property="og:title" content="[^"]+"/,
  'og:description': /<meta property="og:description" content="[^"]+"/,
  'og:url': /<meta property="og:url" content="https:\/\/[^"]+"/,
  'og:image (absolute)': /<meta property="og:image" content="https:\/\/[^"]+\.png"/,
  'twitter:card': /<meta name="twitter:card" content="summary_large_image"/,
  'apple-touch-icon': /<link rel="apple-touch-icon"/,
}
for (const [name, re] of Object.entries(metas)) {
  re.test(html) ? pass(`meta ${name}`) : fail(`missing meta: ${name}`)
}

// 3. Static assets referenced by the page
for (const file of ['og.png', 'apple-touch-icon.png', 'favicon.svg', 'Raghav_Khandelwal_Resume.pdf']) {
  const s = await stat(path.join(root, 'dist', file)).catch(() => null)
  s && s.size > 0 ? pass(`asset ${file}`) : fail(`missing asset: dist/${file}`)
}

// 4. Every in-page link points at an element that exists
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
const anchors = new Set([...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]))
const broken = [...anchors].filter((a) => !ids.has(a))
broken.length ? fail(`in-page links with no target: ${broken.join(', ')}`) : pass(`${anchors.size} in-page links resolve`)

// 5. External links use https
const insecure = [...html.matchAll(/href="(http:\/\/[^"]+)"/g)].map((m) => m[1])
insecure.length ? fail(`non-https links: ${insecure.join(', ')}`) : pass('external links use https')

// 6. No long dashes in the content
async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(p)
    else yield p
  }
}
const dashFiles = []
for await (const file of walk(path.join(root, 'src'))) {
  const text = await readFile(file, 'utf8')
  if (/[–—]/.test(text)) dashFiles.push(path.relative(root, file))
}
if (/[–—]/.test(await readFile(path.join(root, 'index.html'), 'utf8'))) dashFiles.push('index.html')
dashFiles.length ? fail(`long dashes found in: ${dashFiles.join(', ')}`) : pass('no long dashes in content')

// 7. Text colours meet WCAG AA (4.5:1) on the backgrounds they are used on
const css = await readFile(path.join(root, 'src', 'index.css'), 'utf8')
const color = (name) => css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`))?.[1]
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
const pairs = [
  ['body', 'page'], ['body', 'soft'], ['muted', 'page'], ['muted', 'soft'],
  ['night-body', 'night'], ['night-body', 'night-raised'],
  ['night-muted', 'night'], ['night-muted', 'night-raised'], ['night-muted', 'night-step'],
]
for (const [fg, bg] of pairs) {
  const r = ratio(color(fg), color(bg))
  r >= 4.5 ? pass(`contrast ${fg} on ${bg} ${r.toFixed(2)}:1`) : fail(`contrast ${fg} on ${bg} is ${r.toFixed(2)}:1, needs 4.5`)
}

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed:`)
  for (const f of failures) console.error(`  FAIL ${f}`)
  process.exit(1)
}
console.log('\nAll checks passed.')
