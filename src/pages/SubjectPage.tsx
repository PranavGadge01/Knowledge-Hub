import { useLayoutEffect, useState } from 'react'
import { BookOpen, Check, ChevronRight, Map, Search, X } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { NotFound } from '../app/App'
import { Breadcrumbs } from '../components/layout/Layout'
import { chapters, subjectOf, subjectPath } from '../content/library'
import { useProgress } from '../progress/context'

export default function SubjectPage() {
  const subject = subjectOf(useParams().subject ?? '')
  const { hash } = useLocation()
  const { data } = useProgress()
  const [query, setQuery] = useState('')
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])
  if (!subject) return <NotFound />
  const path = subjectPath(subject.id)
  const live = chapters.filter(c => c.subjectId === subject.id)
  const matches = live.filter(c => [c.title, ...c.tags, ...c.sections.map(s=>s.title)].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return <div className="page contents-page">
    <Breadcrumbs items={[{ label: 'Library', to: '/library' }, { label: subject.name }]}/>
    <header className="subpage-intro"><h1>{subject.name}</h1><p>{subject.description}</p>
      <div className="subject-links">
        <Link to={path+'/roadmap'} className="text-link"><Map size={17}/>View roadmap</Link>
        <Link to={path+'/handbook-guide'} className="text-link"><BookOpen size={17}/>Handbook guide</Link>
      </div>
    </header>
    <div className="catalog-filter"><h2>Chapters <small>{matches.length}</small></h2>
      <label><Search size={17}/><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Filter by topic" aria-label="Filter chapters by topic"/>
        {query && <button type="button" onClick={()=>setQuery('')} aria-label="Clear filter"><X size={16}/></button>}</label>
    </div>
    {!matches.length && <p className="empty">No matching chapters. Try another topic.</p>}
    {subject.volumes.map((v,i) => {
      const list = matches.filter(c => c.volumeId === v.id)
      return list.length > 0 && <section className={'chapter-directory tone-'+i} key={v.id} id={v.id}>
        <h3><span className="micro">Vol. {String(i+1).padStart(2,'0')}</span>{v.title}</h3>
        {list.map(c => {
          const complete=data.chapters.includes(c.id)
          const count=c.sections.filter(s=>data.sections.includes(s.id)).length
          return <Link key={c.id} to={c.path}>
            <span className="index-number">{String(c.number).padStart(2,'0')}</span>
            <span><strong>{c.title}</strong><small>{c.description}</small></span>
            <span className="chapter-count">{complete ? <><Check size={15}/> Completed</> : (count ? count+' / ' : '')+c.sections.length+' sections'}</span><ChevronRight size={17}/>
          </Link>
        })}
      </section>
    })}
  </div>
}
