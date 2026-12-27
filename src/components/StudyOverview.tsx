import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { chapters, chapterOf, sectionHref, subjects, topicProgress } from '../content/library'
import { useProgress } from '../progress/context'

export function StudyOverview(){
  const {data}=useProgress()
  const completed=new Set(data.sections)
  const last=data.visits.find(v=>chapterOf(v.chapterId)?.sections.some(s=>s.anchor===v.anchor))
  const recent=last&&chapterOf(last.chapterId)
  const unfinished=chapters.find(c=>c.sections.some(s=>!completed.has(s.id)))
  const chapter=recent??unfinished??chapters[0]
  const section=chapter.sections.find(s=>s.anchor===last?.anchor)??chapter.sections.find(s=>!completed.has(s.id))??chapter.sections[0]
  const resume=!!recent && !!last?.anchor
  const next=chapter.sections.find(s=>!completed.has(s.id))
  return <section className="study-overview" aria-label="Reading plan">
    <div className="study-return">
      <span className="micro">{resume?'Last read':unfinished?'Start here':'Review'} · Chapter {chapter.number}</span>
      <h2>{section.number} {section.title}</h2>
      <div>
        <Link className="button primary" to={resume?chapter.path+'?resume=1':sectionHref(chapter,section.anchor)}>
          {resume?'Continue reading':'Open topic'}<ArrowRight size={15}/>
        </Link>
        {resume&&next&&next.id!==section.id&&<Link className="text-link" to={sectionHref(chapter,next.anchor)}>First unfinished · {next.number}</Link>}
        {!next&&unfinished&&<Link className="text-link" to={sectionHref(unfinished,unfinished.sections.find(s=>!completed.has(s.id))!.anchor)}>Next unfinished · Chapter {unfinished.number}</Link>}
        {!next&&<Link className="text-link" to={chapter.path+'?mode=revision'}>Review chapter</Link>}
      </div>
    </div>
    <div className="study-volumes" aria-label="Topic progress by volume">
      {subjects.flatMap(subject=>subject.volumes.map((volume,i)=>{
        const entries=chapters.filter(c=>c.subjectId===subject.id&&c.volumeId===volume.id)
        const {count,total}=topicProgress(entries,completed)
        if(!total)return null
        return <Link key={volume.id} to={'#progress-'+volume.id}>
          <small>{String(i+1).padStart(2,'0')}</small>
          <span>{volume.title}</span><strong>{count} / {total}</strong>
          <progress aria-label={volume.title+' topics complete'} className="meter" max={total} value={count}/>
        </Link>
      }))}
    </div>
  </section>
}
