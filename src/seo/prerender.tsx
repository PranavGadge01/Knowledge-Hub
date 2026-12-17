import type { Readable } from 'node:stream'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { App } from '../app/App'
import { ProgressProvider } from '../progress/Provider'

export { publicPages, utilityPages, canonicalOrigin, pageUrl, structuredData } from './metadata'
export { site } from '../app/config'

export async function renderPage(path: string): Promise<string> {
  let error: unknown
  const { prelude, postponed } = await prerenderToNodeStream(
    <StaticRouter location={path}><ProgressProvider><App /></ProgressProvider></StaticRouter>,
    { progressiveChunkSize: Infinity, onError(cause) { error = cause } },
  )
  if (error) throw error
  if (postponed) throw new Error(`Prerender postponed for ${path}`)
  const chunks: Buffer[] = []
  for await (const chunk of prelude as Readable) chunks.push(Buffer.from(chunk))
  return Buffer.concat(chunks).toString('utf8')
}
