import express from 'express'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const index = path.join(dist, 'index.html')
const port = Number(process.env.PORT || 4173)
if (!existsSync(index)) {
  console.error('Run npm run build before starting the production server.')
  process.exit(1)
}
const app = express()
app.disable('x-powered-by')
app.use(express.static(dist, { index: false, setHeaders(res, file) {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (file.startsWith(path.join(dist, 'assets') + path.sep)) {
    const hashed = /-[a-zA-Z0-9_-]{8}\.[a-z0-9]+$/.test(path.basename(file))
    if (hashed) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
  }
} }))
app.get('/{*page}', (req, res) => {
  if (path.extname(req.path) || !req.accepts('html')) return res.sendStatus(404)
  return res.sendFile(index, { headers: { 'Cache-Control': 'no-cache' } })
})
app.listen(port, process.env.HOST || '127.0.0.1', () => {
  console.log(`Knowledge library listening on port ${port}`)
})
