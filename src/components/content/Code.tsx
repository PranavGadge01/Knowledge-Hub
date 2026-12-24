import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { Check, Copy, Download as DownloadIcon, FileCode2, Folder, Maximize2, Terminal, WrapText, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { CodeBlock as FumaCodeBlock, Pre } from 'fumadocs-ui/components/codeblock'
import { File, Files, Folder as SourceFolder } from 'fumadocs-ui/components/files'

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

function CodeViewer({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return createPortal(<dialog className="code-viewer" aria-label={title} ref={ref} onClose={close}
    onClick={event => { if (event.target === event.currentTarget) ref.current?.close() }}>
    {children}
  </dialog>, document.body)
}

export function CodeBlock({ children, 'data-source': source, 'data-language': lang = 'text', 'data-meta': meta = '' }: PreProps) {
  const filename = /(?:^|\s)filename=(?:"([^"]+)"|([^\s]+))/.exec(meta)
  const lineSpec = /(?:^|\s)lines=([^\s]+)/.exec(meta)?.[1]
  const lineNumbers = lineSpec?.split(',').flatMap(value => {
    const [start, end = start] = value.split('-').map(Number)
    return Number.isInteger(start) && Number.isInteger(end) && end >= start && end - start < 1000 ? Array.from({ length: end - start + 1 }, (_, i) => start + i) : []
  })
  const count = source?.split('\n').length ?? 0
  const label = ({ text: 'Output / text', bash: 'Terminal', java: 'Java' } as Record<string, string>)[lang] || lang
  const [wrap, setWrap] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 600px)').matches)
  const [zoom, setZoom] = useState(false)
  const title = filename?.[1] || filename?.[2] || label
  const terminal = ['text', 'bash', 'shell','powershell'].includes(lang)
  function renderBlock(full = false) {
    return <FumaCodeBlock className={'code-block lesson-code' + (terminal ? ' terminal-block' : '')}
      data-wrap={wrap} allowCopy={false}
      icon={terminal ? <Terminal size={16} /> : <FileCode2 size={16} />}
      title={<><span>{title}</span>{filename && <small>{label}</small>}</>}
      viewportProps={{ className: 'code-scroll', 'aria-label': label+' code' }}
      Actions={() => <div className="code-actions">
        <button type="button" className="icon-button" title="Wrap lines" aria-label="Wrap lines" aria-pressed={wrap} onClick={() => setWrap(!wrap)}><WrapText size={16}/></button>
        {source !== undefined && <CopyButton source={source} />}
        {full ? <button type="button" className="icon-button" title="Close code viewer" aria-label="Close code viewer" onClick={e => e.currentTarget.closest('dialog')?.close()}><X size={17}/></button> :
          <button type="button" className="icon-button" aria-label="Expand code" title="Expand code" onClick={() => setZoom(true)}><Maximize2 size={14}/></button>}
      </div>}>
      {lang !== 'text' && <span className="line-numbers" aria-hidden="true">{Array.from({ length: count }, (_, i) =>
        <span key={i} className={lineNumbers?.includes(i + 1) ? 'active' : undefined}>{i + 1}</span>)}</span>}
      <Pre>{children}</Pre>
    </FumaCodeBlock>
  }
  const block = <>{renderBlock()}{zoom && <CodeViewer title={title} close={() => setZoom(false)}>{renderBlock(true)}</CodeViewer>}</>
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
  return [...nodes.values()].map(node => {
    const name = node.name + (node.directory ? '/' : '') + (node.detail ? ' · '+node.detail : '')
    return node.directory
      ? <SourceFolder key={node.name} className="file-folder" defaultOpen name={name}>{childrenList(node.children)}</SourceFolder>
      : <File key={node.name} className="file-leaf" icon={<FileCode2 size={15}/>} name={name}/>
  })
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
  return <figure className="file-tree"><figcaption><Folder size={16} /> Project files</figcaption><Files className="project-tree">{childrenList(root)}</Files></figure>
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
