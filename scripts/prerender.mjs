// Injects the server-rendered page into dist/index.html so the HTML has real content
// before JavaScript runs (faster first paint, readable by link scanners and crawlers).
import { readFile, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ssrDir = path.join(root, 'dist-ssr')
const htmlPath = path.join(root, 'dist', 'index.html')

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const appHtml = render()

let html = await readFile(htmlPath, 'utf8')
const marker = '<!--app-html-->'
if (!html.includes(marker)) {
  throw new Error(`prerender: ${marker} not found in dist/index.html`)
}
html = html.replace(marker, () => appHtml)
await writeFile(htmlPath, html)
await rm(ssrDir, { recursive: true, force: true })

console.log(`prerender: wrote ${(appHtml.length / 1024).toFixed(1)} KB of HTML into dist/index.html`)
