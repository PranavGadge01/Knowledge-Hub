import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { progressContext, type ProgressContext } from './context'
import { decodeProgress, empty, readProgress, withoutChapter, writeProgress } from './model'

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(() => {
    if (typeof window === 'undefined') return { progress: empty(), issue: '' }
    try { return readProgress(window.localStorage) }
    catch { return { progress: empty(), issue: 'Browser storage is unavailable.' } }
  })
  const [data, setData] = useState(initial.progress)
  const [issue, setIssue] = useState(initial.issue)
  useEffect(() => {
    if (data === initial.progress) return
    try {
      if (writeProgress(window.localStorage, data)) return
    } catch { /* Access can fail before obtaining the storage object. */ }
    setIssue('Browser storage is unavailable. Export your progress before you leave this page.')
  }, [data, initial])
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      document.documentElement.dataset.theme = data.theme === 'system' ? (media.matches ? 'dark' : 'light') : data.theme
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [data.theme])
  const context = useMemo<ProgressContext>(() => ({
    data, issue,
    toggle: (field, id) => setData(previous => ({
      ...previous,
      [field]: previous[field].includes(id) ? previous[field].filter(entry => entry !== id) : [...previous[field], id],
    })),
    setTheme: theme => setData(previous => ({ ...previous, theme })),
    saveVisit: visit => setData(previous => ({
      ...previous, visits: [visit, ...previous.visits.filter(entry => entry.chapterId !== visit.chapterId)].slice(0, 1000),
    })),
    saveAttempt: attempt => setData(previous => ({ ...previous, attempts: [attempt, ...previous.attempts].slice(0, 5000) })),
    resetChapter: id => setData(previous => withoutChapter(previous, id)),
    resetAll: () => setData(previous => ({ ...empty(), theme: previous.theme })),
    importBackup: input => { setData(decodeProgress(input)); setIssue('') },
  }), [data, issue])
  return <progressContext.Provider value={context}>{children}</progressContext.Provider>
}
