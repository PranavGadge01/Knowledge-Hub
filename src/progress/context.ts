import { createContext, useContext } from 'react'
import type { Attempt, Progress, Theme, Visit } from './model'

export type ToggleField = 'bookmarks' | 'sections' | 'chapters' | 'assignments' | 'interviews' | 'challenges'
export type ProgressContext = {
  data: Progress; issue: string
  toggle: (field: ToggleField, id: string) => void
  setTheme: (theme: Theme) => void
  saveVisit: (visit: Visit) => void
  saveAttempt: (attempt: Attempt) => void
  resetChapter: (id: string) => void
  resetAll: () => void
  importBackup: (text: string) => void
}
export const progressContext = createContext<ProgressContext | null>(null)
export function useProgress() {
  const state = useContext(progressContext)
  if (!state) throw new Error('Progress provider is missing.')
  return state
}
