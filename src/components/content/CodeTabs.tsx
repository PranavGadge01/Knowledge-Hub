import { Children, type ReactNode } from 'react'
import { CodeBlockTab, CodeBlockTabs, CodeBlockTabsList, CodeBlockTabsTrigger } from 'fumadocs-ui/components/codeblock'
import { FileCode2 } from 'lucide-react'

export default function CodeTabs({ tabs, children }: { tabs: string[]; children: ReactNode }) {
  const panels = Children.toArray(children)
  if (!tabs.length || tabs.length !== panels.length) throw new Error('Each code tab must have a corresponding code panel.')
  const shell = tabs.length===2 && tabs[0]==='PowerShell' && tabs[1]==='macOS / Linux'
  return <CodeBlockTabs className="code-tabs" defaultValue={tabs[0]} groupId={shell?'javerium-terminal':undefined}>
    <CodeBlockTabsList aria-label={shell?'Command platform':'Source files'} activateOnFocus>
      {tabs.map(label => <CodeBlockTabsTrigger key={label} value={label}>
        <FileCode2 size={15} aria-hidden="true"/>{label}
      </CodeBlockTabsTrigger>)}
    </CodeBlockTabsList>
    {panels.map((panel,i) => <CodeBlockTab value={tabs[i]} key={tabs[i]} keepMounted>{panel}</CodeBlockTab>)}
  </CodeBlockTabs>
}
