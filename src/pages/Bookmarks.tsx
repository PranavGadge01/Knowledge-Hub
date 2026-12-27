import { useState } from 'react'
import { Bookmark, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { QuietBear } from '../components/layout/Illustrations'
import { chapters,sectionHref } from '../content/library'
import { useProgress } from '../progress/context'

export default function Bookmarks(){
  const {data,toggle}=useProgress()
  const [query,filter]=useState('')
  const [removed,remember]=useState('')
  const saved=new Set(data.bookmarks)
  const groups=chapters.map(c=>{
    const entries=[{id:c.id,title:c.title,label:'Chapter',to:c.path},...c.sections.map(s=>({id:s.id,title:s.title,label:'Section '+s.number,to:sectionHref(c,s.anchor)}))]
    const items=entries.filter(e=>saved.delete(e.id))
    return {title:'Chapter '+String(c.number).padStart(2,'0')+' · '+c.title,items}
  })
  groups.push({title:'Unavailable destinations',items:[...saved].map(id=>({id,title:id,label:'This item is no longer published.',to:''}))})
  const results=groups.map(group=>({...group,items:group.items.filter(i=>(group.title+' '+i.title+' '+i.label).toLowerCase().includes(query.toLowerCase().trim()))})).filter(group=>group.items.length)
  return <div className="page">
    <header className="subpage-intro"><h1>Bookmarks</h1>{!!data.bookmarks.length&&<p>Return to saved chapters and sections.</p>}</header>
    {removed&&!data.bookmarks.includes(removed)&&<div className="undo-save" role="status">Bookmark removed.<button className="button" onClick={()=>{toggle('bookmarks',removed);remember('')}}>Undo</button></div>}
    {!data.bookmarks.length?<section className="empty">
      <QuietBear rest/><h2>No bookmarks yet</h2><p>Save a chapter or section while you read.</p><Link className="button primary" to="/library">Browse library</Link>
    </section>:<>
      <label className="bookmark-filter"><Search size={16}/><input type="search" aria-label="Search bookmarks" placeholder="Search bookmarks" value={query} onChange={e=>filter(e.target.value)}/></label>
      {!results.length&&<p role="status">No matching bookmarks. <button className="text-link" onClick={()=>filter('')}>Clear search</button></p>}
      {results.map(group=><section key={group.title} className="bookmark-group"><h2>{group.title}</h2>
        <ul className="saved-list">{group.items.map(item=><li key={item.id}>
          <span className="tile-icon"><Bookmark size={16} fill="currentColor"/></span><span><small>{item.label}{(data.chapters.includes(item.id)||data.sections.includes(item.id))&&' · Completed'}</small>{item.to?<Link to={item.to}>{item.title}</Link>:item.title}</span>
          <button className="icon-button push" title="Remove bookmark" aria-label={'Remove bookmark for '+item.title} onClick={()=>{toggle('bookmarks',item.id);remember(item.id)}}><X size={17}/></button>
        </li>)}</ul></section>)}
    </>}
  </div>
}
