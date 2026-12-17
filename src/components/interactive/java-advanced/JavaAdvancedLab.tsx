import { lazy, Suspense } from 'react'
import type { ComponentType } from 'react'
import './advanced-labs.css'
import '../java-core-next/java-core-next.css'

const chapter10 = () => import('./chapter-10')
const chapter11 = () => import('./chapter-11')
const chapter12 = () => import('./chapter-12')
const chapter13 = () => import('./chapter-13')

const labs: Record<number, React.LazyExoticComponent<ComponentType<{ id: string }>>> = {
  10: lazy(() => chapter10().then(module => ({ default: module.Chapter10Lab }))),
  11: lazy(() => chapter11().then(module => ({ default: module.Chapter11Lab }))),
  12: lazy(() => chapter12().then(module => ({ default: module.Chapter12Lab }))),
  13: lazy(() => chapter13().then(module => ({ default: module.Chapter13Lab }))),
}

export function loadJavaAdvancedLabs(chapter: number) {
  switch (chapter) {
    case 10: return chapter10()
    case 11: return chapter11()
    case 12: return chapter12()
    case 13: return chapter13()
    default: return Promise.resolve()
  }
}

export function JavaAdvancedLab({ chapter, id }: { chapter: number; id: string }) {
  const Lab = labs[chapter]
  return Lab ? <Suspense fallback={<p role="status">Loading Advanced Java lab…</p>}><Lab id={id} /></Suspense>
    : <p role="status">No Advanced Java lab is registered for Chapter {chapter}.</p>
}
