import { lazy, Suspense } from 'react'
import type { ComponentType } from 'react'
import './java-core-next.css'

const loadChapter06 = () => import('./chapter-06')
const loadChapter07 = () => import('./chapter-07')
const loadChapter08 = () => import('./chapter-08')
const loadChapter09 = () => import('./chapter-09')

const labs: Record<number, React.LazyExoticComponent<ComponentType<{ id: string }>>> = {
  6: lazy(() => loadChapter06().then(module => ({ default: module.Chapter06Lab }))),
  7: lazy(() => loadChapter07().then(module => ({ default: module.Chapter07Lab }))),
  8: lazy(() => loadChapter08().then(module => ({ default: module.Chapter08Lab }))),
  9: lazy(() => loadChapter09().then(module => ({ default: module.Chapter09Lab }))),
}

export function loadJavaNextLabs(chapter: number) {
  switch (chapter) {
    case 6: return loadChapter06()
    case 7: return loadChapter07()
    case 8: return loadChapter08()
    case 9: return loadChapter09()
    default: return Promise.resolve()
  }
}

export function JavaNextLab({ chapter, id }: { chapter: number; id: string }) {
  const Lab = labs[chapter]
  return Lab ? <Suspense fallback={<p role="status">Loading Java lab…</p>}><Lab id={id} /></Suspense>
    : <p role="status">No Java lab is registered for Chapter {chapter}.</p>
}
