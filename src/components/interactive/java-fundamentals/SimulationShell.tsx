import { Terminal } from 'lucide-react'
import type { ReactNode } from 'react'

export function SimulationShell({ title, instruction, children, className }: { title: string; instruction: string; children: ReactNode; className?: string }) {
  return <section aria-label={title} className={className ? 'sim ' + className : 'sim'}>
    <header><span className="tile-icon"><Terminal size={18} aria-hidden="true" /></span><div><h4>{title}</h4><p>{instruction}</p></div></header>
    {children}
  </section>
}
