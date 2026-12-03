// Injects the server-rendered home page into dist/index.html.
// Run after `vite build` and `vite build --ssr src/entry-server.js --outDir dist-ssr`.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const indexPath = `${root}dist/index.html`
const { render } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`).href)

const appHtml = await render('/')
const template = await readFile(indexPath, 'utf-8')
const placeholder = '<div id="app"></div>'
if (!template.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`)
}

await writeFile(indexPath, template.replace(placeholder, `<div id="app">${appHtml}</div>`))
await rm(`${root}dist-ssr`, { recursive: true, force: true })
console.log(`prerender: injected ${(appHtml.length / 1024).toFixed(1)} KB of HTML into dist/index.html`)
