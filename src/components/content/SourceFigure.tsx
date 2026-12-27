import { Inspect } from './Inspect'
import { sourceCases, pathStates } from './source-examples'
import { useState } from 'react'
import { ImageZoom } from 'fumadocs-ui/components/image-zoom'
import { ChartLine, ChevronDown, CircleHelp, Image, Layers, Network, Rows3 } from 'lucide-react'
import { figureLessons } from './figure-lessons'
import { Compaction, StringSlice } from './StorageExamples'
import { Flow } from './VisualFlow'

const icons = { compare: Layers, slots: Rows3, path: Network, chart: ChartLine, tool: Image }

function HeapChart({ page }: {page:string}) {
  const bounded = page==='129'
  const rising = page==='68'
  const [at,setAt] = useState(bounded ? 80 : 5)
  const x = 28 + (bounded ? at / 80 : (at-1)/4)*392
  const low = (i:number) => 121 - (rising?i*13:0)
  const curve = Array.from({length:5},(_,i)=>`L${28+i*98} ${low(i)}${i===4?'':` L${112+i*98} ${low(i)-63}`}`).join(' ')
  return <div className="memory-chart">
    <svg viewBox="0 0 448 154" role="img" aria-label={bounded?'Growing and bounded payload in MiB by allocation count': 'Illustrative heap usage over time with '+(rising?'rising':'stable')+' post-collection levels'}>
      {bounded && <g fontSize="12" fill="var(--muted)">
        {[0,10,20].map(mib=><text key={mib} x="23" y={134-mib*5.5} textAnchor="end">{mib}</text>)}
        {[0,20,40,60,80].map(n=><text key={n} x={28+n*4.9} y="151" textAnchor="middle">{n}</text>)}
      </g>}
      {(bounded?[20,75,130]:[18,55,92,129]).map(y=><path key={y} d={`M28 ${y}h392`} stroke="var(--line)" strokeDasharray="4 4"/>)}
      <path d="M28 10V136H426" fill="none" stroke="var(--strong-line)" strokeWidth="1.5"/>
      <path d={bounded?'M28 130L420 20':'M28 121 '+curve} stroke="var(--accent)" strokeWidth="3" fill="none" strokeLinejoin="round"/>
      <path d={bounded?'M28 130L67.2 119H420':`M28 121L420 ${low(4)}`} stroke="var(--sand)" strokeWidth="2" strokeDasharray={bounded?undefined:'5 5'} fill="none"/>
      <path d={`M${x} 12v124`} stroke="var(--muted)" strokeDasharray="4 3"/>
      <circle cx={x} cy={bounded?130-at*1.375:low(at-1)} r="5" fill="var(--accent)" stroke="var(--surface)" strokeWidth="2"/>
      {bounded && <circle cx={x} cy={130-Math.min(at,8)*1.375} r="5" fill="var(--sand)" stroke="var(--surface)" strokeWidth="2"/>}
    </svg>
    <label>{bounded?'Allocations':'Collection'} {at}
      <input type="range" min={bounded?0:1} max={bounded?80:5} value={at} onChange={e=>setAt(+e.target.value)}/>
    </label>
    <div aria-live="polite">{bounded ? <><b>Growing · {at/4} MiB</b><strong>Bounded · {Math.min(at,8)/4} MiB</strong></> :
      <><b>Heap use over time</b><strong>After GC · {at===1?'starting level':rising?'above the previous low':'back at the starting level'}</strong></>}
    </div>
  </div>
}

function Slots({rows,page,active}:{rows:string[];page:string;active:number}) {
  if (page === '43') return <Compaction rows={rows}/>
  if (page === '178') return <StringSlice text={rows[0]}/>
  if (page === '81' || page === '190') {
    const capacity = page === '81' ? 128 : 16
    return <div className="memory-slots">{rows.map((line,i)=>{
      const [label,used,free] = line.split('|')
      if (label === 'Used') return <b data-spot={i===active} key={label}>Contents · {line.split('|').slice(1).join('')}</b>
      const count = parseInt(used,10)
      return <div key={label} data-spot={i===active}><b>{label}</b>
        <div className="storage-gauge" aria-hidden="true">
          <i style={{width:100*count/capacity+'%'}}/>
        </div>
        <div className="storage-key">{used} · {free}</div>
      </div>
    })}</div>
  }
  return <div className="memory-slots">{rows.map((line,i)=>{
    const [label,...cells]=line.split('|')
    return <div key={i} data-spot={i===active} data-format={label}><b>{label}{page==='163' && (i===0?' · 8 bytes':' · 4 bytes')}</b><div>{cells.map((cell,col)=>
      <span key={col} data-spot={page==='20' && col===active} data-empty={cell==='·'||cell==='–'} aria-label={cell==='·'?'Free':undefined}>{cell}</span>)}</div></div>
  })}</div>
}

// Derive both representations from the same character, including after a mode switch.
function UnicodeStorage() {
  const [point,setPoint]=useState('😀')
  const hex=(value:number)=>value.toString(16).toUpperCase().padStart(4,'0')
  const code='U+'+hex(point.codePointAt(0)!)
  const units=Array.from({length:point.length},(_,i)=>hex(point.charCodeAt(i)))
  const rows=['Code point|'+point+' · '+code,'UTF-16|'+(units.length===2
    ? units[0]+' · high|'+units[1]+' · low' : units[0])]
  const items=units.length===2 ? sourceCases['195'] : [
    ['codePointCount','One UTF-16 unit represents this Unicode code point.'],
    ['length()','Java reports one char position. This character fits in a single UTF-16 unit.'],
  ] as const
  return <Inspect items={items} label="Inspect storage">{active=><>
    <Slots page="195" rows={rows} active={active}/>
    <div className="case-demonstration" data-case="195">
      <div className="machine">
        <label>Character<select value={point} onChange={e=>setPoint(e.target.value)}>
          {['😀','A','Ω','🚀'].map(p=><option key={p}>{p}</option>)}
        </select></label>
        <div className="utf-split" key={point+active}>
          {active===0 ? <div><small>codePointAt(0)</small><b>{code}</b></div> :
            units.map((unit,i)=><div key={i}><small>charAt({i})</small><b>{unit}</b></div>)}
        </div>
        <small>{point} is one code point · length() = {point.length}</small>
      </div>
    </div>
  </>}</Inspect>
}

function Compare({rows,active}:{rows:string[];active:number}) {
  return <dl className="model-comparison">{rows.map((line,i)=>{
    const [subject,detail]=line.split('|')
    return <div key={subject} data-spot={i===active}><dt>{subject}</dt><dd>{detail}</dd></div>
  })}</dl>
}

export function SourceFigure({ src, description, width, height }: { src: string; description: string; width: number; height: number }) {
  const page = src.split('/').pop()!.replace(/^page-/, '').replace('.webp','').replace('-figure-1','').replace('-figure-2','-2')
  const lesson = figureLessons[page]
  const original = <ImageZoom src={src} alt={description} width={width} height={height} loading="lazy"/>
  if (!lesson) return <figure className="source-figure">{original}</figure>
  const [title,view,labels,question,answer] = lesson
  const Icon = icons[view]
  return <figure className="source-figure diagram" aria-label={title}>
    <header><Icon size={19} aria-hidden="true"/><strong>{title}</strong></header>
    {view==='path' && <Flow experiment={'page-'+page} steps={labels} states={pathStates[page]}/>}
    {view==='compare' && <Inspect id={page} items={sourceCases[page]}>{i=><Compare rows={labels} active={i}/>}</Inspect>}
    {view==='slots' && (page==='195' ? <UnicodeStorage/> : sourceCases[page] ? <Inspect id={page} items={sourceCases[page]} label="Inspect storage">
      {i=><Slots rows={labels} page={page} active={i}/>}
    </Inspect> : <Slots rows={labels} page={page} active={-1}/> )}
    {view==='chart' && <HeapChart page={page}/>}
    {view==='tool' && <>{original}<Inspect id={page} items={sourceCases[page]} label="Investigate"/></>}
    <details className="visual-question">
      <summary><CircleHelp size={17}/>{question}<ChevronDown className="push" size={16}/></summary>
      <p>{answer}</p>
    </details>
    {view!=='tool' && <details className="source-original">
      <summary><Image size={15}/>Original diagram · p. {page.split('-')[0]}<ChevronDown size={14}/></summary>
      {original}
    </details>}
  </figure>
}
