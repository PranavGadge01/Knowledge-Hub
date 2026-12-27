import { useEffect, useMemo, useState, useRef, useCallback, type ReactNode } from 'react'
import { progressContext, type ProgressContext } from './context'
import { decodeProgress, empty, readProgress, withoutChapter, writeProgress, type Progress } from './model'

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(() => {
    if (typeof window === 'undefined') return { progress: empty(), issue: '' }
    try { return readProgress(window.localStorage) }
    catch { return { progress: empty(), issue: 'Browser storage is unavailable.' } }
  })
  const [data, setData] = useState(initial.progress)
  const [issue, setIssue] = useState(initial.issue)
  const current=useRef(initial.progress)
  const protectedCopy=useRef(!!initial.issue)
  const commit=useCallback((update:(v:Progress)=>Progress,replace=false)=>{
    if(protectedCopy.current&&!replace){
      setIssue('Existing progress could not be read. Changes are paused. Recover a backup or reset progress in this browser.')
      return false
    }
    const next=update(current.current)
    try {
      if(writeProgress(window.localStorage,next)){
        current.current=next
        protectedCopy.current=false
        setData(next)
        setIssue('')
        return true
      }
    } catch { /* Blocked storage can throw on access. */ }
    setIssue('This change was not saved. Allow site storage or free space, then try again.')
    return false
  },[])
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
    toggle: (field, id) => commit(previous => ({
      ...previous,
      [field]: previous[field].includes(id) ? previous[field].filter(entry => entry !== id) : [...previous[field], id],
    })),
    setTheme: theme => commit(previous => ({ ...previous, theme })),
    saveVisit: visit => commit(previous => ({
      ...previous, visits: [visit, ...previous.visits.filter(entry => entry.chapterId !== visit.chapterId)].slice(0, 1000),
    })),
    saveAttempt: attempt => commit(previous => ({ ...previous, attempts: [attempt, ...previous.attempts].slice(0, 5000) })),
    resetChapter: id => commit(previous => withoutChapter(previous, id)),
    resetAll: () => commit(previous => ({ ...empty(), theme: previous.theme }),true),
    importBackup: input => commit(()=>decodeProgress(input),true),
  }), [data, issue, commit])
  return <progressContext.Provider value={context}>{children}</progressContext.Provider>
}
