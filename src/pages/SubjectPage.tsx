import { Fragment,useLayoutEffect } from 'react'
import { BookOpen, Check, Bookmark, Map, Search, X } from 'lucide-react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { TopicIndex } from '../components/TopicIndex'
import { LibraryViews } from './LibraryHome'
import { NotFound } from '../app/App'
import { chapterActivity, matchesChapter } from '../progress/chapterActivity'
import { chapters, subjectOf, subjectPath } from '../content/library'
import { useProgress } from '../progress/context'

export default function SubjectPage() {
  const subject = subjectOf(useParams().subject ?? '')
  const { hash } = useLocation()
  const { data, toggle } = useProgress()
  const [filters,setFilters]=useSearchParams()
  const query=hash?'':filters.get('topic')||''
  const state=hash?'':filters.get('learn')||''
  const volume=hash?'':filters.get('volume')||''
  function filter(key:string,value:string){
    const next=new URLSearchParams(hash?'':filters)
    if(value)next.set(key,value)
    else next.delete(key)
    setFilters(next,{replace:true})
  }
  const setQuery=(q:string)=>filter('topic',q)
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])
  if (!subject) return <NotFound />
  const path = subjectPath(subject.id)
  const live = chapters.filter(c => c.subjectId === subject.id)
  const matches = live.filter(c => (!volume || c.volumeId === volume)
    && (!state || state === chapterActivity(c, data).state) && matchesChapter(c, query))
  return <div className="page contents-page">
    <header className="subpage-intro"><h1>{subject.name}</h1><p>{subject.description}</p>
      <div className="subject-links">
        <Link to={path+'/roadmap'} className="text-link"><Map size={17}/>View roadmap</Link>
        <Link to={path+'/handbook-guide'} className="text-link"><BookOpen size={17}/>Handbook guide</Link>
      </div>
    </header>
    <LibraryViews selected="chapters" path={path}/>
    <div className="catalog-filter"><h2>Chapters <small>{matches.length}</small></h2>
      <label><Search size={17}/><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Filter by topic" aria-label="Filter chapters by topic"/>
        {query && <button type="button" onClick={()=>setQuery('')} aria-label="Clear filter"><X size={16}/></button>}</label>
      <label>Volume<select value={volume} onChange={e=>filter('volume',e.target.value)}><option value="">All volumes</option>
        {subject.volumes.filter(v=>live.some(c=>c.volumeId===v.id)).map(v=><option key={v.id} value={v.id}>{v.title}</option>)}</select></label>
      <label>Learning state<select value={state} onChange={e=>filter('learn',e.target.value)}><option value="">All states</option><option value="new">Not started</option><option value="reading">In progress</option><option value="completed">Completed</option></select></label>
      <button className="button" disabled={!query&&!state&&!volume} onClick={()=>setFilters({},{replace:true})}>Clear filters</button>
    </div>
    {!matches.length && <p className="empty">No matching chapters. Try another topic.</p>}
    {subject.volumes.map((v,i) => {
      const list = matches.filter(c => c.volumeId === v.id)
      return list.length > 0 && <section className={'chapter-directory tone-'+i} key={v.id} id={v.id}>
        <h3><span className="micro">Vol. {String(i+1).padStart(2,'0')}</span>{v.title}</h3>
        {list.map(c => {
          const complete=data.chapters.includes(c.id)
          const count=c.sections.filter(s=>data.sections.includes(s.id)).length
          const saved=data.bookmarks.includes(c.id)
          return <Fragment key={c.id}>
          <div className="directory-row">
            <span className="index-number">{String(c.number).padStart(2,'0')}</span>
            <div><Link to={c.path}>{c.title}</Link><p>{c.description}</p></div>
            <span className="chapter-count">{complete ? <><Check size={15}/> Completed</> : (count ? count+' / ' : '')+c.sections.length+' sections'}</span>
            <button className="icon-button" aria-pressed={saved} aria-label={(saved?'Remove bookmark for ':'Bookmark ')+c.title} onClick={()=>toggle('bookmarks',c.id)}><Bookmark size={17} fill={saved?'currentColor':'none'}/></button>
          </div>
          <TopicIndex chapter={c} key={query} query={query}/>
          </Fragment>
        })}
      </section>
    })}
  </div>
}
