import { useEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import { Check, Copy, Download as DownloadIcon, FileCode2, Folder, Maximize2, Minus, Plus, Terminal, WrapText, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { CodeBlock as FumaCodeBlock, Pre } from 'fumadocs-ui/components/codeblock'
import { Files, Folder as SourceFolder } from 'fumadocs-ui/components/files'

const sources = import.meta.glob<string>('../../content/**/examples/**/*.java', { query: '?url&no-inline', import: 'default', eager: true })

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
    {state === 'copied' ? <Check size={15} /> : <Copy size={15} />}<span className="sr-only" aria-live="polite">{state==='error'?'Copy failed. Select and copy the code manually.':state==='copied'?'Code copied.':''}</span>
  </button>
}

type PreProps = ComponentProps<'pre'> & { 'data-source'?: string; 'data-language'?: string; 'data-meta'?: string }

function CodeViewer({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [size,setSize] = useState(100)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return createPortal(<dialog className="code-viewer" aria-label={title} ref={ref} onClose={close}
    onClick={event => { if (event.target === event.currentTarget) ref.current?.close() }}>
    <div className="code-zoom-body" style={{'--code-size':size/100+'rem'} as CSSProperties}>{children}</div>
    <div className="code-scale">
      <span>Text size</span>
      <button className="icon-button" type="button" aria-label="Decrease code size" disabled={size===80} onClick={()=>setSize(size-10)}><Minus size={15}/></button>
      <button type="button" title="Reset text size" aria-label="Reset code size" onClick={()=>setSize(100)}>{size}%</button>
      <button className="icon-button" type="button" aria-label="Increase code size" disabled={size===180} onClick={()=>setSize(size+10)}><Plus size={15}/></button>
    </div>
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

const fileRoles:Record<string,string>={
  'Def1.java':'Declares package-private a, protected b, public c and private d in p1.',
  'Def3.java':'This unrelated caller in p2 can read only the public field c through Def1.',
  'Def4.java':'This subclass in p2 can read inherited b and public c through a Def4 reference.',
  'bin':'Run bin/java to launch a class or bin/javac to compile source.',
  'conf':'The JDK reads runtime settings such as security properties from this directory.',
  'include':'Native code that calls Java can include jni.h from here.',
  'jmods':'jlink can assemble a custom runtime from these platform modules.',
  'legal':'Check license notices for each module before redistributing it.',
  'lib':'The runtime loads implementation libraries from this directory.',
  'Home.java':'Compile with javac Home.java. One compilation unit can declare several classes.',
  'Home.class':'Run java Home from the directory containing this file.',
  'Student.class':'The compiler emits separate bytecode for Student.',
  'Teacher.class':'Teacher gets its own class file even when declared inside Home.java.',
  'Main.class':'The JVM loads this class when the application starts.',
  'Main.java':'The entry point connects the model to the application.',
  'mysql-connector-j.jar':'Include the driver JAR on the runtime classpath to discover the MySQL driver.',
  'pom.xml':'Maven reads dependencies, plugins and build settings here.',
  'Application.java':'Construct the objects and pass an engine into the car here.',
  'Car.java':'The constructor accepts an Engine dependency.',
  'Engine.java':'The interface declares the operations Car can call.',
  'PetrolEngine.java':'This concrete implementation supplies the behavior of Engine.',
  'Student.java':'A domain type representing one student.',
  'Teacher.java':'A domain type representing one teacher.',
  'StudentService.java':'Coordinate the rules for student operations.',
  'AttendanceService.java':'Keep attendance rules separate from general student operations.',
  'StudentRepository.java':'Isolate student storage and retrieval.',
  'StudentController.java':'Accept incoming requests and call the service.',
  'DatabaseConfig.java':'Configure database access for the application.'
}
type SelectedFile={path:string;hint:string}
function childrenList(nodes: Map<string, Node>,selected:string,select:(f:SelectedFile)=>void,parent=''):ReactNode {
  return [...nodes.values()].map(node => {
    const path=parent+node.name+(node.directory?'/':'')
    const name=node.name+(node.directory?'/':'')+(node.detail?' · '+node.detail:'')
    if(node.children.size) return <SourceFolder key={path} className="file-folder" defaultOpen name={name}>
      {childrenList(node.children,selected,select,path)}
    </SourceFolder>
    const hint=path.startsWith('out/')?'Class name '+path.slice(4,-6).replaceAll('/','.')+' · use out as the classpath root.'
      :fileRoles[node.name]||node.detail||'Select the enclosing package to see its contents.'
    return <div className="file-leaf" key={path}>
      {node.directory?<Folder size={15}/>:<FileCode2 size={15}/>}
      <button aria-pressed={selected===path} onClick={()=>select({path,hint})}>{name}</button>
    </div>
  })
}

export function FileTree({ entries }: { entries: string[] }) {
  const [selected,select]=useState<SelectedFile>()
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
  return <figure className="file-tree"><figcaption><Folder size={16} /> Project files</figcaption><Files className="project-tree">{childrenList(root,selected?.path??'',select)}</Files>
    <div className="project-insight" role="status">{selected?<><strong key={selected.path}>{selected.path}</strong>{selected.hint}</>:'Select a file or a listed directory to inspect its path and purpose.'}</div>
  </figure>
}

const homeCode = ['public class Home {', '    public static void main(String[] args) {', '        System.out.println("Hello Java");', '    }', '}']
const homeDetails = [
  { label: 'Class declaration', text: 'public makes the class accessible subject to package and module rules. class declares a class named Home.' },
  { label: 'Application entry point', text: 'The Java 17 launcher recognizes public static void main(String[] args). static means no Home instance is needed. String[] args receives command-line arguments.' },
  { label: 'Print a line', text: 'The field System.out supplies a reference to the current standard output stream. Java calls println(String) on that PrintStream object, which writes Hello Java and a line separator to its configured destination.' },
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
