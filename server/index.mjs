import express from 'express'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const dist = path.resolve(fileURLToPath(new URL('../dist/', import.meta.url)))
const index = path.join(dist, 'index.html')
const port = Number(process.env.PORT || 4173)
if (!existsSync(index)) {
  console.error('Run npm run build before starting the production server.')
  process.exit(1)
}
const app = express()
app.disable('x-powered-by')
app.use(express.static(dist, { index: false, redirect: false, setHeaders(res, file) {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (file.startsWith(path.join(dist, 'assets') + path.sep)) {
    const hashed = /-[a-zA-Z0-9_-]{8}\.[a-z0-9]+$/.test(path.basename(file))
    if (hashed) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
  }
} }))
app.get('/{*page}', (req, res) => {
  let pathname
  try { pathname = decodeURIComponent(req.path) } catch { return res.sendStatus(400) }
  const page = path.resolve(dist, `.${pathname}`, 'index.html')
  if (page.startsWith(dist + path.sep) && existsSync(page)) {
    return res.sendFile(page, { headers: { 'Cache-Control': 'no-cache' } })
  }
  if (req.accepts('html')) return res.status(404).sendFile(path.join(dist, '404.html'))
  return res.sendStatus(404)
})
app.listen(port, process.env.HOST || '127.0.0.1', () => {
  console.log(`Knowledge library listening on port ${port}`)
})
