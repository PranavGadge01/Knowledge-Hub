import { lazy, Suspense } from 'react'
import type { ComponentType } from 'react'
import './core-labs.css'

const memoryIds = new Set([
  'jvm-stack','bytecode','memory-placement','class-loading','gc-reachability','gc-algorithms',
  'promotion','collector','references','cache','budget','enclosing','initialization','memory-lab',
])

const MemoryLab = lazy(async () => {
  const { memoryLabs } = await import('./MemoryLabs')
  return { default: ({ id }: { id: string }) => renderLab(memoryLabs,id) }
})

const TextLab = lazy(async () => {
  const [{ stringLabs },{ typeLabs }] = await Promise.all([import('./StringLabs'),import('./TypeLabs')])
  const labs = { ...stringLabs, ...typeLabs }
  return { default: ({ id }: { id: string }) => renderLab(labs,id) }
})

function renderLab(labs: Readonly<Record<string,ComponentType>>,id: string) {
  const Lab = Object.hasOwn(labs,id) ? labs[id] : undefined
  return Lab ? <Lab /> : <p role="status">Simulation unavailable.</p>
}

export function JavaCoreLab({ id }: { id: string }) {
  const Lab = memoryIds.has(id) ? MemoryLab : TextLab
  return <Suspense fallback={<p role="status">Loading experiment…</p>}><Lab id={id} /></Suspense>
}
