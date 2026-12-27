import { Component, lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Pause, Play, RotateCcw, House, ArrowRight, Bookmark, ChartNoAxesColumn, Check, ChevronRight, Library, Map, Menu, Moon, PanelLeftClose, PanelLeftOpen, Search, Sun, X, Keyboard, BookOpenText, Layers } from 'lucide-react'
import { MotionPaused, useMotionPreference } from '../home/motion'
import { Wordmark } from './Brand'
import { chapters, subjectOf, subjectPath, subjects } from '../../content/library'
import { useProgress } from '../../progress/context'

class SearchFailure extends Component<{children:ReactNode;close:()=>void}>{
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){
    return this.state.failed?<div className="search-loading" role="alert">Search could not load. Check your connection and reload. <button className="button" onClick={this.props.close}>Close</button></div>:this.props.children
  }
}
const SearchDialog=lazy(()=>import('../search/SearchDialog'))
const mac=typeof navigator!=='undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
const root=subjectPath(subjects[0].id)
const nav=[['/','Home',House],['/library','Library',Library],[root+'/roadmap','Roadmap',Map],['/progress','Progress',ChartNoAxesColumn],['/bookmarks','Bookmarks',Bookmark]] as const
const guide=root+'/handbook-guide'

function TopicHeadings({anchor,number,close}:{anchor:string;number:string;close?:()=>void}) {
  const [items,setItems]=useState<HTMLElement[]>([])
  const [active,setActive]=useState(-1)
  useEffect(()=>{
    // The reader resolves the selected MDX file asynchronously, after the sidebar mounts.
    const main=document.getElementById('main-content')
    if(!main)return
    const observer=new MutationObserver(collect)
    function collect(){
      const article=document.getElementById(anchor)?.querySelector(':scope > .article')
      if(!article)return
      observer.disconnect()
      const headings=Array.from(article.querySelectorAll<HTMLElement>(':scope > h2,:scope > h3,:scope > h4'))
      setItems(headings.filter(el=>el.textContent?.trim()&&!el.textContent.trim().startsWith(number+' ·')))
    }
    observer.observe(main,{childList:true,subtree:true})
    collect()
    return ()=>observer.disconnect()
  },[anchor,number])
  useEffect(()=>{
    if(!items.length)return
    function track(){
      let index=-1
      for(const [i,item] of items.entries()){
        if(item.getBoundingClientRect().top>154)break
        index=i
      }
      setActive(index)
    }
    track()
    window.addEventListener('scroll',track,{passive:true})
    return ()=>window.removeEventListener('scroll',track)
  },[items])
  if(!items.length)return null
  return <ul className="course-headings" aria-label="Subtopics">
    {items.map((heading,i)=><li key={i}>
      <button type="button" aria-current={active===i?'location':undefined} onClick={()=>{
        close?.()
        requestAnimationFrame(()=>{
          if(!heading.isConnected)return
          heading.tabIndex=-1
          heading.focus({preventScroll:true})
          heading.scrollIntoView({block:'start'})
        })
      }}>{heading.textContent}</button>
    </li>)}
  </ul>
}

function CourseIndex({close}:{close?:()=>void}){
  const {pathname,hash,search}=useLocation()
  const {data}=useProgress()
  const subject=subjectOf(pathname.split('/')[2])??subjects[0]
  const chapter=chapters.find(c=>c.path===pathname.replace(/\/$/,''))
  const params=new URLSearchParams(search)
  const saved=params.get('resume')==='1' && data.visits.find(v=>v.chapterId===chapter?.id)
  const requested=hash.slice(1)||(saved && saved.anchor)
  const topic=chapter && !params.has('mode')
    ? chapter.sections.find(section=>section.anchor===requested)??chapter.sections[0] : undefined
  const route=pathname+search+hash
  const [allTopics,showTopics]=useState(false)
  const [tree,setTree]=useState(()=>({
    route,volumes:chapter?[chapter.volumeId]:[] as string[],branch:chapter?.id
  }))
  if(tree.route!==route){
    const volumes=chapter&&!tree.volumes.includes(chapter.volumeId)?[...tree.volumes,chapter.volumeId]:tree.volumes
    setTree({route,volumes,branch:chapter?.id})
  }
  const ref=useRef<HTMLElement>(null)
  useLayoutEffect(()=>{
    const scroll=ref.current!
    function reveal(){
      const current=scroll.querySelector<HTMLElement>('.course-row [aria-current=page]')
      const item=scroll.querySelector<HTMLElement>('.course-topic[aria-current]')??current
      if(!item||!scroll.clientHeight)return
      const y=item.getBoundingClientRect().top-scroll.getBoundingClientRect().top
      if(y<85||y+item.offsetHeight>scroll.clientHeight*.55)scroll.scrollTop+=y-Math.max(70,scroll.clientHeight*.32)
    }
    const observer=new ResizeObserver(reveal)
    observer.observe(scroll)
    reveal()
    return ()=>observer.disconnect()
  },[route,topic?.id])
  const completed=new Set(data.sections)
  return <nav className="course-index" aria-label="Chapter library" ref={ref}>
    <Link to={subjectPath(subject.id)} className="course-name">{subject.name}<ArrowRight size={14}/></Link>
    {subject.volumes.map((volume,i)=>{
      const entries=chapters.filter(item=>item.subjectId===subject.id&&item.volumeId===volume.id)
      if(!entries.length)return null
      const expanded=tree.volumes.includes(volume.id)
      return <div key={volume.id} className="course-group">
        <button className="course-toggle" aria-expanded={expanded} onClick={()=>setTree({...tree,volumes:expanded?tree.volumes.filter(id=>id!==volume.id):[...tree.volumes,volume.id]})}>
          <small>Vol. {String(i+1).padStart(2,'0')}</small> {volume.title}<ChevronRight size={15}/>
        </button>
        {expanded&&<div className="course-lessons">{entries.map(c=>{
          const open=tree.branch===c.id
          const current=chapter?.id===c.id
          const count=c.sections.filter(s=>completed.has(s.id)).length
          return <div className="course-chapter" key={c.id}>
            <div className="course-row" data-open={open}>
              <NavLink to={c.path}><span>{String(c.number).padStart(2,'0')}</span>{c.title}{data.chapters.includes(c.id)&&<Check size={13}/>}</NavLink>
              <button type="button" aria-label={'Topics in '+c.title} aria-expanded={open}
                onClick={event=>{
                  const row=event.currentTarget.parentElement!
                  setTree({...tree,branch:open?undefined:c.id})
                  if(!open)requestAnimationFrame(()=>{
                    const scroll=ref.current
                    if(!scroll)return
                    const y=row.getBoundingClientRect().top-scroll.getBoundingClientRect().top
                    if(y<0||y>scroll.clientHeight*.45)scroll.scrollTop+=y-40
                  })
                }}><ChevronRight size={15}/></button>
            </div>
            {open&&<div className="course-branch" data-compact={!!(current&&topic&&!close&&!allTopics)}>
              {current&&topic&&!close&&<button type="button" className="course-expand" aria-pressed={allTopics}
                onClick={()=>showTopics(!allTopics)}>{allTopics?'Current topic only':'Show all '+c.sections.length+' topics'}</button>}
              <Link className="course-count" to={'/progress#track-'+c.id}>
                <progress aria-hidden="true" value={count} max={c.sections.length}/>
                {count} / {c.sections.length} complete<span className="sr-only"> · Open Chapter {c.number} checklist</span><ArrowRight size={12}/>
              </Link>
              <ol aria-label={c.title+' topics'}>
                {c.sections.map(section=>{
                  const selected=current&&topic?.id===section.id
                  return <li key={section.id}>
                    <Link className="course-topic" to={c.path+'#'+section.anchor} aria-current={selected?'location':undefined}
                      onClick={()=>{if(selected)document.getElementById(section.anchor)?.scrollIntoView()}}>
                      <span>{section.number}</span>{section.title}
                      {data.bookmarks.includes(section.id)&&<Bookmark size={12} aria-label="Bookmarked"/>}
                      {completed.has(section.id)&&<Check size={13} aria-label="Completed"/>}
                    </Link>
                    {selected&&<TopicHeadings anchor={section.anchor} number={section.number} close={close}/>}
                  </li>
                })}
              </ol>
            </div>}
          </div>
        })}
        {volume.chapters.length>entries.length&&<Link to={subjectPath(subject.id)+'/roadmap#'+volume.id}>{volume.chapters.length-entries.length} upcoming <ChevronRight size={13}/></Link>}
        </div>}
      </div>
    })}
  </nav>
}

function Navigation({menu,shortcuts,close}:{menu:()=>void;shortcuts:()=>void;close?:()=>void}){
  const {pathname}=useLocation()
  const item=(entry:typeof nav[number])=>{
    const [url,label,Icon]=entry
    const active=pathname===url||url==='/library'&&pathname===root
    return <Link key={url} to={url} aria-current={active?'page':undefined} aria-label={url==='/progress'?'Learning progress':label} title={label}><Icon size={17}/><span>{label}</span></Link>
  }
  return <>
    <div className="drawer-header"><Wordmark/>{close&&<button className="icon-button" onClick={close} aria-label="Close navigation"><X size={19}/></button>}</div>
    <nav className="side-links" aria-label="Main navigation">{nav.slice(0,3).map(item)}</nav>
    <nav className="side-links" aria-label="Quick links">{nav.slice(3).map(item)}</nav>
    {!close&&<button className="compact-courses" onClick={menu} aria-label="Open chapter navigation" title="Chapters"><Layers size={18}/></button>}
    <CourseIndex close={close}/>
    <div className="side-links nav-bottom">
      <NavLink to={guide} title="Handbook guide" aria-label="Handbook guide"><BookOpenText size={17}/><span>Handbook guide</span></NavLink>
      <button title="Keyboard shortcuts" aria-label="Keyboard shortcuts" onClick={shortcuts}><Keyboard size={17}/><span>Shortcuts</span><kbd>?</kbd></button>
    </div>
  </>
}

function ContextPath(){
  const {pathname}=useLocation()
  const chapter=chapters.find(c=>c.path===pathname)
  const current=nav.find(n=>n[0]===pathname)?.[1]??(pathname===guide?'Handbook guide':pathname==='/search'?'Search':pathname===root?subjects[0].name:'Page unavailable')
  const volume=subjects[0].volumes.find(v=>v.id===chapter?.volumeId)
  return <nav className="context-path" aria-label="Breadcrumb">
    {chapter?<><Link to={root}>{subjects[0].name}</Link><ChevronRight size={13}/><Link to={root+'#'+volume?.id}>{volume?.title}</Link><ChevronRight size={13}/><span>Chapter {String(chapter.number).padStart(2,'0')}</span></>:
      <>{pathname!=='/'&&<><Link to="/">Home</Link><ChevronRight size={13}/></>}<span aria-current="page">{current}</span></>}
  </nav>
}

export function Layout({children}:{children:ReactNode}){
  const [compact,setCompact]=useState(false)
  const [overlay,show]=useState<'search'|'menu'|'keys'|null>(null)
  const dialog=useRef<HTMLDialogElement>(null)
  const {pathname,hash}=useLocation()
  const {data,setTheme,issue}=useProgress()
  const [dark,setDark]=useState(()=>typeof document!=='undefined'&&document.documentElement.dataset.theme==='dark')
  useEffect(()=>{
    const previous=window.history.scrollRestoration
    window.history.scrollRestoration='manual'
    const observer=new MutationObserver(()=>setDark(document.documentElement.dataset.theme==='dark'))
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
    const shortcut=(e:KeyboardEvent)=>{
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
        if(document.querySelector('dialog[open]:not(.mobile-drawer,.search-dialog,.key-dialog)'))return
        e.preventDefault()
        show(s=>s==='search'?null:'search')
      }else if(e.key==='?'&&!document.querySelector('dialog[open]')&&!(e.target as HTMLElement)?.closest('input,textarea,[contenteditable]'))show('keys')
    }
    window.addEventListener('keydown',shortcut)
    return ()=>{observer.disconnect();window.removeEventListener('keydown',shortcut);window.history.scrollRestoration=previous}
  },[])
  useLayoutEffect(()=>{
    if(!chapters.some(c=>c.path===pathname)&&!hash)window.scrollTo(0,0)
  },[pathname,hash])
  useLayoutEffect(()=>{
    const el=dialog.current
    if(!el)return
    const opener=document.activeElement instanceof HTMLElement?document.activeElement:null
    el.showModal()
    el.querySelector<HTMLElement>('.icon-button')?.focus()
    return ()=>{
      el.close()
      if(opener?.isConnected)opener.focus({preventScroll:true})
    }
  },[overlay])
  const menu=()=>show('menu')
  const close=()=>show(null)
  const nextTheme=(data.theme==='system'?dark:data.theme==='dark')?'light':'dark'
  const home=pathname==='/'
  const [paused,setPaused]=useMotionPreference()
  const motionLabel=paused?'Enable motion':'Pause motion'
  const motionButton=<button id="motion" className={home?'icon':'icon-button'} title={motionLabel} aria-label={paused?'Play · '+motionLabel:motionLabel} onClick={()=>setPaused(!paused)}>{paused?<><Play size={16}/><span>Play</span></>:<Pause size={16}/>}</button>
  const reading=chapters.some(c=>c.path===pathname)
  return <div data-motion={paused?'off':'on'} className={home?'arctic'+(paused?' paused':''):'app-shell'+(reading?' reading':'')+(compact?' rail-collapsed':'')}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    {home?<header className="arctic-header">
      <div className="bar shell">
        <Wordmark symbolOnly/>
        <nav aria-label="Main navigation">{nav.slice(1).map(([url,label])=><Link key={url} to={url}>{label}</Link>)}</nav>
        <div className="utilities">
          <button className="find" title="Search the library" aria-keyshortcuts="Control+k Meta+k" onClick={()=>show('search')}><Search size={17}/><span>Search the library</span><kbd>{mac?'⌘':'Ctrl'} K</kbd></button>
          <button className="icon" title={'Switch to '+nextTheme+' theme'} aria-label={'Switch to '+nextTheme+' theme'} onClick={()=>setTheme(nextTheme)}>{dark?<Sun size={17}/>:<Moon size={17}/>}</button>
          <button id="replay-intro" className="icon" hidden={paused} title="Replay intro" aria-label="Replay intro"><RotateCcw size={16}/></button>
          {motionButton}
          <button className="icon hamburger" aria-label="Open navigation" aria-expanded={overlay==='menu'} onClick={menu}><Menu size={20}/></button>
        </div>
      </div>
    </header>:<>
    <aside className="sidebar"><Navigation menu={menu} shortcuts={()=>show('keys')}/></aside>
    <header className="topbar">
      <button className="icon-button mobile-nav" aria-label="Open navigation" onClick={menu}><Menu size={19}/></button>
      <Wordmark/>
      <button className="icon-button rail-toggle" onClick={()=>setCompact(!compact)} title={compact?'Expand sidebar':'Collapse sidebar'} aria-label={compact?'Expand sidebar':'Collapse sidebar'}>{compact?<PanelLeftOpen size={17}/>:<PanelLeftClose size={17}/>}</button>
      <ContextPath/>
      <button className="global-search" title="Search the library" onClick={()=>show('search')} aria-keyshortcuts="Control+k Meta+k"><Search size={16}/><span>Search the library</span><kbd>{mac?'⌘':'Ctrl'} K</kbd></button>
      {motionButton}
      <button className="icon-button" title={'Switch to '+nextTheme+' theme'} aria-label={'Switch to '+nextTheme+' theme'} onClick={()=>setTheme(nextTheme)}>{dark?<Sun size={17}/>:<Moon size={17}/>}</button>
    </header></>}
    <main id="main-content" tabIndex={-1}>{issue&&<div className="storage-warning" role="alert">{issue} <Link to="/progress">Check progress</Link></div>}<MotionPaused.Provider value={paused}>{children}</MotionPaused.Provider></main>
    {(overlay==='keys'||overlay==='menu')&&<dialog className={overlay==='keys'?'key-dialog':'mobile-drawer'} ref={dialog} aria-description={overlay==='menu'?'Navigate the library and chapters.':'Keyboard actions in Javerium.'} aria-label={overlay==='keys'?'Keyboard shortcuts':'Library menu'} onCancel={event=>{event.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget||(e.target as Element).closest('a'))close()}}>
      {overlay==='menu'?<div className="drawer-inner"><Navigation menu={menu} close={close} shortcuts={()=>show('keys')}/></div>:
      <div><button className="icon-button" onClick={close} aria-label="Close shortcuts"><X size={17}/></button><h2>Keyboard shortcuts</h2>
        <p>Search the library <kbd>{mac?'⌘':'Ctrl'} K</kbd></p><p>Move between results <kbd>↑ ↓</kbd></p><p>Open a result <kbd>Enter</kbd></p><p>Close or leave focus mode <kbd>Esc</kbd></p><p>Show shortcuts <kbd>?</kbd></p></div>}
    </dialog>}
    {overlay==='search'&&<SearchFailure close={close}><Suspense fallback={<div className="search-loading" role="status">Loading search…</div>}><SearchDialog close={close}/></Suspense></SearchFailure>}
  </div>
}
