// Runs after `vite build`: writes dist/sw.js from scripts/sw.js, precaching
// every file in dist/ (including the lazy Progress chunk) so the whole app
// works offline. VERSION hashes all of it, so any change ships a new worker.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((d) => d.isFile() && !d.name.startsWith('.') && d.name !== 'sw.js')
  .map((d) => `${d.parentPath}/${d.name}`.slice('dist/'.length))
  .sort()

const hash = createHash('sha256')
for (const f of files) hash.update(f).update(readFileSync(`dist/${f}`))

const urls = ['./', ...files.filter((f) => f !== 'index.html').map((f) => `./${f}`)]
const sw = readFileSync('scripts/sw.js', 'utf8')
  .replace('__VERSION__', hash.digest('hex').slice(0, 12))
  .replace('__FILES__', JSON.stringify(urls, null, 2))
writeFileSync('dist/sw.js', sw)
console.log(`sw.js: ${urls.length} files precached`)
