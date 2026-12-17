import { useEffect, useState, type ComponentProps, type ReactNode } from 'react'
import { Check, Copy, Download as DownloadIcon, FileCode2, Folder, Terminal } from 'lucide-react'

const sources = import.meta.glob<string>('../../content/**/examples/**/*.java', { query: '?url', import: 'default', eager: true })

function CopyButton({ source }: { source: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle')
  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 2000)
    return () => clearTimeout(timer)
  }, [state])
  return <button type="button" className={`icon-button copy-code${state === 'copied' ? ' copied' : ''}`} onClick={async () => {
    try { await navigator.clipboard.writeText(source); setState('copied') }
    catch { setState('error') }
  }} aria-label={state === 'copied' ? 'Copied code' : 'Copy code'} title={state === 'copied' ? 'Copied!' : 'Copy code'}>
    {state === 'copied' ? <Check size={15} /> : <Copy size={15} />}{state === 'error' && <span className="sr-only" role="status">Copy failed. Select and copy the code manually.</span>}
  </button>
}

type PreProps = ComponentProps<'pre'> & { 'data-source'?: string; 'data-language'?: string; 'data-meta'?: string }

export function CodeBlock({ children, 'data-source': source, 'data-language': lang = 'text', 'data-meta': meta = '' }: PreProps) {
  const filename = /(?:^|\s)filename=(?:"([^"]+)"|([^\s]+))/.exec(meta)
  const lineSpec = /(?:^|\s)lines=([^\s]+)/.exec(meta)?.[1]
  const lineNumbers = lineSpec?.split(',').flatMap(value => {
    const [start, end = start] = value.split('-').map(Number)
    return Number.isInteger(start) && Number.isInteger(end) && end >= start && end - start < 1000 ? Array.from({ length: end - start + 1 }, (_, i) => start + i) : []
  })
  const count = source?.split('\n').length ?? 0
  const label = ({ text: 'Output / text', bash: 'Terminal', java: 'Java' } as Record<string, string>)[lang] || lang
  const block = <figure className={`code-block ${lang === 'text' ? 'terminal-block' : ''}`}>
    <figcaption>{lang === 'bash' || lang === 'text' ? <Terminal size={15} /> : <FileCode2 size={15} />}<span>{filename?.[1] || filename?.[2] || label}</span>{filename && <small>{label}</small>}
      {source !== undefined && <CopyButton source={source} />}
    </figcaption>
    <div className="code-scroll" tabIndex={0} aria-label={`${label} code`}>
      {lang !== 'text' && <span className="line-numbers" aria-hidden="true">{Array.from({ length: count }, (_, i) => <span key={i} className={lineNumbers?.includes(i + 1) ? 'active' : undefined}>{i + 1}</span>)}</span>}
      <pre>{children}</pre>
    </div>
  </figure>
  return count > 36 ? <details className="long-code"><summary>Show {count} lines of {label}</summary>{block}</details> : block
}

export function Download({ id, folder }: { id: string; folder?: string }) {
  const files = Object.entries(sources).filter(([path]) => path.includes(`/${id}/`) && (!folder || path.includes(`/content/${folder}/`)))
  if (!files.length) throw new Error(`Download source missing: ${id}`)
  return <div className="download-line">{files.map(([path, url]) => {
    const filename = path.split('/').at(-1)!
    return <a key={path} className="button" href={url} download={filename}><DownloadIcon size={15} /> Download {filename}</a>
  })}</div>
}

type Node = { name: string; detail: string; directory: boolean; children: Map<string, Node> }

function childrenList(nodes: Map<string, Node>): ReactNode {
  return <ul>{[...nodes.values()].map(node => <li key={node.name}>
    {node.directory ? <details open><summary><Folder size={15} /><code>{node.name}/</code>{node.detail && <small>{node.detail}</small>}</summary>{node.children.size > 0 && childrenList(node.children)}</details> :
      <div><FileCode2 size={15} /><code>{node.name}</code>{node.detail && <small>{node.detail}</small>}</div>}
  </li>)}</ul>
}

export function FileTree({ entries }: { entries: string[] }) {
  const root = new Map<string, Node>()
  const parents: Map<string, Node>[] = [root]
  for (const entry of entries) {
    const [path, detail = ''] = entry.trim().split(' · ')
    const indent = Math.floor((entry.length - entry.trimStart().length) / 2)
    const parts = path.split('/').filter(Boolean)
    let children = parents[indent] ?? root
    for (const [index, part] of parts.entries()) {
      let node = children.get(part)
      if (!node) {
        node = { name: part, detail: index === parts.length - 1 ? detail : '', directory: index < parts.length - 1 || path.endsWith('/'), children: new Map() }
        children.set(part, node)
      }
      children = node.children
    }
    parents[indent + 1] = children
  }
  return <figure className="file-tree"><figcaption><Folder size={15} /> File tree</figcaption>{childrenList(root)}</figure>
}

const homeCode = ['public class Home {', '    public static void main(String[] args) {', '        System.out.println("Hello Java");', '    }', '}']
const homeDetails = [
  { label: 'Class declaration', text: 'public makes the class accessible subject to package and module rules. class declares a class named Home.' },
  { label: 'Application entry point', text: 'The Java 17 launcher recognizes public static void main(String[] args). static means no Home instance is needed. String[] args receives command-line arguments.' },
  { label: 'Print a line', text: 'System.out is a PrintStream. Calling println writes Hello Java followed by a line separator.' },
]
export function Walkthrough({ id }: { id: string }) {
  const [active, setActive] = useState(0)
  if (id !== 'home') throw new Error(`Unknown walkthrough: ${id}`)
  return <div className="code-walkthrough">
    <div className="code-block"><div className="walkthrough-caption"><FileCode2 size={16} /> Home.java<CopyButton source={homeCode.join('\n')} /></div>
    <div className="walkthrough-lines">{homeCode.map((line, i) => i < homeDetails.length
      ? <button type="button" key={i} className={i === active ? 'active' : ''} onClick={() => setActive(i)} aria-pressed={i === active} aria-label={`Line ${i + 1}: ${homeDetails[i].label}`}><span>{i + 1}</span><code>{line}</code></button>
      : <div key={i}><span>{i + 1}</span><code>{line}</code></div>)}</div></div>
    <div className="sim-stage" aria-live="polite"><strong>{homeDetails[active].label}</strong><p>{homeDetails[active].text}</p></div>
  </div>
}
