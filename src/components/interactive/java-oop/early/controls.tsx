import { CodeBlock } from '../../../content/Code'

export function CodeSample({ children, label, highlight }: { children: string; label: string; highlight?: boolean }) {
  const lines = highlight ? ` lines=1-${children.split('\n').length}` : ''
  return <div className={highlight ? 'oop-sample active' : 'oop-sample'}>
    <CodeBlock data-source={children} data-language="java" data-meta={`filename="${label}"${lines}`}>
      <code>{children}</code>
    </CodeBlock>
  </div>
}
