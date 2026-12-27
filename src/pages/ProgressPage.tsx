import { chapterActivity, learningStates, matchesChapter } from '../progress/chapterActivity'
import { TopicIndex } from '../components/TopicIndex'
import { StudyOverview } from '../components/StudyOverview'
import { Fragment, useLayoutEffect, useRef, useState } from 'react'
import { decodeProgress } from '../progress/model'
import { Check, Download, RotateCcw, Upload } from 'lucide-react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { chapterOf, chapters, subjectOf } from '../content/library'
import { useProgress } from '../progress/context'

export default function ProgressPage() {
  const { data, resetChapter, resetAll, importBackup, setTheme } = useProgress()
  const { hash } = useLocation()
  const [filters] = useSearchParams()
  const navigate = useNavigate()
  const direct = hash.startsWith('#track-') || hash.startsWith('#progress-')
  const query = direct ? '' : filters.get('topic') ?? ''
  const status = direct ? '' : filters.get('learn') ?? ''
  const [historyLimit, setHistoryLimit] = useState(20)
  const records = chapters.filter(c => matchesChapter(c, query)).map(c => chapterActivity(c, data))
  const visible = records.filter(row => !status || row.state === status)
  function filter(topic: string, learn: string) {
    const params = new URLSearchParams()
    if (topic) params.set('topic', topic)
    if (learn) params.set('learn', learn)
    navigate({search: params.toString(), hash: hash ? '#chapters' : ''}, {replace: true, preventScrollReset: true})
  }
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
  }, [hash])
  const [message, setMessage] = useState('')
  const confirm=useRef<HTMLDialogElement>(null)
  const [pending,request]=useState<{title:string;detail:string;label:string;action:()=>boolean;success:string}>()
  function ask(options:NonNullable<typeof pending>){
    setMessage('')
    request(options)
    confirm.current?.showModal()
    confirm.current?.querySelector('button')?.focus()
  }
  const fileInput = useRef<HTMLInputElement>(null)
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'javerium-progress.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setMessage('Progress backup downloaded.')
  }
  const totals = [
    { label: 'Chapters completed', value: chapters.filter(c=>data.chapters.includes(c.id)).length, total: chapters.length },
    { label: 'Sections completed', value: chapters.reduce((n,c)=>n+c.sections.filter(i=>data.sections.includes(i.id)).length,0), total: chapters.reduce((n,c)=>n+c.sections.length,0) },
    { label: 'Quizzes taken', value: data.attempts.length },
    { label: 'Bookmarks', value: data.bookmarks.length },
  ]
  return <div className="page progress-page">
    <header className="subpage-intro"><h1>Learning progress</h1><p>Your progress is saved in this browser. Export a backup to continue on another device.</p></header>
    <StudyOverview/>
    <dl className="progress-totals">{totals.map(({label,value,total}) => <div key={label}><dt>{label}</dt><dd>{value}{total && <span> / {total}</span>}</dd></div>)}</dl>
    <nav className="progress-jumps" aria-label="Progress sections"><a href="#chapters">Chapters</a><a href="#history">Quiz history</a><a href="#preferences">Preferences</a><a href="#backup">Backup and reset</a></nav>
    <section className="settings" id="chapters"><h2>Chapter progress</h2>
      <p className="tracking-help">Check off topics as you study. Chapter completion is tracked separately.</p>
      <div className="tracker-tools">
        <input type="search" value={query} placeholder="Chapter, topic or number" aria-label="Find a chapter or topic" onChange={e=>filter(e.target.value,status)}/>
        <div role="group" aria-label="Chapter status">
          {[['','All'], ...Object.entries(learningStates)].map(([key,label])=>
            <button key={key} aria-pressed={status===key} onClick={()=>filter(query,key)}>{label}
              <span>{key ? records.filter(row=>row.state===key).length : records.length}</span>
            </button>)}
        </div>
      </div>
      <div className="tracker-results">
        <span aria-live="polite" aria-atomic="true">{visible.length===1?'1 chapter':visible.length+' chapters'}{visible.length?' shown':' found'}</span>
        {(query||status)&&<button onClick={()=>filter('','')}>Clear filters</button>}
      </div>
      {visible.map(({chapter, done, visit, quiz, assignments, challenges, interviews, state},index) => {
        const volume=subjectOf(chapter.subjectId)?.volumes.find(v=>v.id===chapter.volumeId)
        const first=visible[index-1]?.chapter.volumeId!==chapter.volumeId
        const completed=state==='completed'
        const practice=chapter.path+'?mode=practice#'
        return <Fragment key={chapter.id}>
        {first&&<h3 className="progress-volume" id={'progress-'+chapter.volumeId}>{volume?.title}</h3>}
        <div className="progress-row" id={'track-'+chapter.id}>
          <span className="index-number">{completed ? <Check size={17} aria-label="Chapter complete"/> : String(chapter.number).padStart(2,'0')}</span>
          <div className="progress-info">
            <Link to={chapter.path}>{chapter.title}</Link>
            <div className="chapter-activity">
              <span data-state={state}>{learningStates[state]}</span>
              {quiz && <Link to={practice+'quiz'}>Latest quiz {quiz.score}/{quiz.total}</Link>}
              {!!assignments && <Link to={practice+'assignments'}>{assignments} {assignments===1?'assignment':'assignments'} done</Link>}
              {!!interviews && <Link to={practice+'interview'}>{interviews} interview {interviews===1?'question':'questions'} revised</Link>}
              {!!challenges && chapter.challenges && <Link to={practice+'challenges'}>{challenges} {challenges===1?'challenge':'challenges'} revised</Link>}
            </div>
          </div>
          <div className="progress-measure">
            <p>{done} / {chapter.sections.length} sections complete</p>
            <progress className="meter" max={chapter.sections.length} value={done} aria-label={chapter.title+' sections completed'} />
          </div>
          <div className="settings-actions">{visit && <Link className="text-link" to={chapter.path+'?resume=1'}>Resume</Link>}
            <button type="button" className="icon-button" title={'Reset progress for '+chapter.title} aria-label={'Reset progress for '+chapter.title} onClick={()=>ask({title:'Reset chapter progress?',detail:chapter.title+' · Remove reading position, completion, quiz history and exercise progress. Bookmarks stay saved.',label:'Reset chapter',action:()=>resetChapter(chapter.id),success:'Chapter progress reset.'})}><RotateCcw size={15}/></button>
        </div>
        <TopicIndex key={query+hash} chapter={chapter} query={query} manage defaultOpen={hash==='#track-'+chapter.id}/>
        </div></Fragment>
      })}
    </section>
    <section className="settings" id="history"><h2>Quiz history</h2>
      {data.attempts.length ? <ul className="attempt-list">{data.attempts.slice(0, historyLimit).map((attempt, i) => <li key={`${attempt.at}-${i}`}><span>{chapterOf(attempt.chapterId)?<Link to={chapterOf(attempt.chapterId)!.path+'?mode=practice#quiz'}>{chapterOf(attempt.chapterId)!.title}</Link>:attempt.chapterId}</span><strong>{attempt.score} / {attempt.total}</strong><time dateTime={new Date(attempt.at).toISOString()}>{new Date(attempt.at).toLocaleDateString()}</time></li>)}</ul> : <p>Submitted quiz attempts will appear here.</p>}
      {data.attempts.length>historyLimit && <button className="button" onClick={()=>setHistoryLimit(historyLimit+20)}>Show older attempts</button>}
    </section>
    <section className="settings" id="preferences"><h2>Reading preferences</h2><label className="theme-choice">Theme <select value={data.theme} onChange={event => setTheme(event.target.value as typeof data.theme)}><option value="system">Follow system</option><option value="light">Light</option><option value="dark">Dark</option></select></label></section>
    <section className="settings" id="backup"><h2>Backup and reset</h2><p>Importing a backup replaces the progress currently stored in this browser.</p>
      <div className="settings-actions">
        <button type="button" className="button" onClick={download}><Download size={16} /> Export progress</button>
        <button type="button" className="button" onClick={() => fileInput.current?.click()}><Upload size={16} /> Import progress</button>
        <input type="file" accept=".json,application/json" hidden ref={fileInput} onChange={async event => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (!file) return
          if (file.size > 2_000_000) { setMessage('The backup exceeds the 2 MB import limit.'); return }
          try {
            const text=await file.text()
            const backup=decodeProgress(text)
            ask({title:'Replace browser progress?',detail:'This backup contains '+backup.bookmarks.length+' bookmarks and '+backup.attempts.length+(backup.attempts.length===1?' quiz attempt.':' quiz attempts.')+' Importing will replace progress and preferences in this browser.',label:'Replace progress',action:()=>importBackup(text),success:'Progress imported.'})
          }
          catch (error) { setMessage(error instanceof Error ? `Could not import backup. ${error.message}` : 'Could not import backup.') }
        }} />
        <button type="button" className="button danger" onClick={()=>ask({title:'Reset all progress?',detail:'Remove all reading history, completed work, quiz attempts and bookmarks in this browser. Keep the theme preference.',label:'Confirm reset',action:resetAll,success:'All learning progress reset.'})}><RotateCcw size={16} /> Reset all progress</button>
      </div><p role="status">{message}</p>
    </section>
    <dialog ref={confirm} className="confirm-dialog" aria-labelledby="confirm-title" aria-describedby="confirm-detail" onClose={()=>request(undefined)}>
      <h2 id="confirm-title">{pending?.title}</h2><p id="confirm-detail">{pending?.detail}</p>
      <div className="settings-actions">
        <button className="button" onClick={()=>confirm.current?.close()}>Cancel</button>
        <button className="button" onClick={download}>Export first</button>
        <button className="button danger" onClick={()=>{
          if(pending)setMessage(pending.action()?pending.success:'Could not save changes. Existing progress was kept.')
          confirm.current?.close()
        }}>{pending?.label}</button>
      </div>
    </dialog>
  </div>
}
