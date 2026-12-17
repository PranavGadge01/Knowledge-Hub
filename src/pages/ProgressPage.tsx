import { useRef, useState } from 'react'
import { Download, RotateCcw, Upload } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../app/usePageTitle'
import { Breadcrumbs } from '../components/layout/Layout'
import { chapterOf, chapters } from '../content/library'
import { useProgress } from '../progress/context'

export default function ProgressPage() {
  usePageTitle('Learning progress')
  const { data, issue, resetChapter, resetAll, importBackup, setTheme } = useProgress()
  const [message, setMessage] = useState('')
  const fileInput = useRef<HTMLInputElement>(null)
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'knowledge-hub-progress.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setMessage('Progress backup downloaded.')
  }
  return <div className="page progress-page">
    <Breadcrumbs items={[{ label: 'Learning progress' }]} />
    <header className="subpage-intro"><h1>Learning progress</h1><p>This browser holds your reading position, completion, quiz attempts, and bookmarks. Export a backup to carry progress to another device.</p></header>
    {issue && <p className="status-note" role="alert">{issue}</p>}
    <section className="surface settings"><h2>Chapter progress</h2>
      {chapters.map(chapter => {
        const done = chapter.sections.filter(section => data.sections.includes(section.id)).length
        const visit = data.visits.find(entry => entry.chapterId === chapter.id)
        const assignments = data.assignments.filter(id => id.startsWith(`${chapter.id}:`)).length
        const revised = data.interviews.filter(id => id.startsWith(`${chapter.id}:`)).length
        return <div className="progress-row" key={chapter.id}><div><Link to={chapter.path}>{chapter.title}</Link><p>{done} / {chapter.sections.length} sections complete · {data.chapters.includes(chapter.id) ? 'Chapter complete' : 'Chapter incomplete'}</p>
          <progress className="meter" max={chapter.sections.length} value={done} aria-label={`${chapter.title} sections completed`} />
          <p>{assignments} assignments completed · {revised} interview questions revised</p>
        </div><div className="settings-actions">{visit && <Link className="button primary" to={`${chapter.path}?resume=1`}>Continue reading</Link>}
          <button type="button" className="button" onClick={() => { if (window.confirm(`Reset reading and practice progress for ${chapter.title}?`)) { resetChapter(chapter.id); setMessage('Chapter progress reset.') } }}>Reset chapter progress</button>
        </div></div>
      })}
    </section>
    <section className="surface settings"><h2>Quiz history</h2>
      {data.attempts.length ? <ul className="attempt-list">{data.attempts.slice(0, 20).map((attempt, i) => <li key={`${attempt.at}-${i}`}><span>{chapterOf(attempt.chapterId)?.title ?? attempt.chapterId}</span><strong>{attempt.score} / {attempt.total}</strong><time dateTime={new Date(attempt.at).toISOString()}>{new Date(attempt.at).toLocaleDateString()}</time></li>)}</ul> : <p>Submitted quiz attempts will appear here.</p>}
    </section>
    <section className="surface settings"><h2>Reading preferences</h2><label className="theme-choice">Theme <select value={data.theme} onChange={event => setTheme(event.target.value as typeof data.theme)}><option value="system">Follow system</option><option value="light">Light</option><option value="dark">Dark</option></select></label></section>
    <section className="surface settings"><h2>Backup and reset</h2><p>Importing a backup replaces the progress currently stored in this browser.</p>
      <div className="settings-actions">
        <button type="button" className="button" onClick={download}><Download size={16} /> Export progress</button>
        <button type="button" className="button" onClick={() => fileInput.current?.click()}><Upload size={16} /> Import progress</button>
        <input type="file" accept=".json,application/json" hidden ref={fileInput} onChange={async event => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (!file) return
          if (file.size > 2_000_000) { setMessage('The backup exceeds the 2 MB import limit.'); return }
          try { importBackup(await file.text()); setMessage('Progress imported.') }
          catch (error) { setMessage(error instanceof Error ? `Could not import backup. ${error.message}` : 'Could not import backup.') }
        }} />
        <button type="button" className="button danger" onClick={() => { if (window.confirm('Reset all reading progress, quiz attempts, assignments, and bookmarks in this browser?')) { resetAll(); setMessage('All learning progress reset.') } }}><RotateCcw size={16} /> Reset all progress</button>
      </div><p role="status">{message}</p>
    </section>
  </div>
}
