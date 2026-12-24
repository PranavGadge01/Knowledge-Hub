import { AlertTriangle, BookOpen, CircleHelp, Info, Lightbulb, ShieldCheck } from 'lucide-react'
import { CalloutContainer, CalloutTitle, CalloutDescription } from 'fumadocs-ui/components/callout'
import { ImageZoom } from 'fumadocs-ui/components/image-zoom'
import type { MDXComponents, MDXContent } from 'mdx/types'
import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Simulation } from '../interactive/Simulations'
import { JavaFundamentals } from '../interactive/java-fundamentals/JavaFundamentals'
import { JavaOop } from '../interactive/java-oop/JavaOop'
import { JavaCoreLab } from '../interactive/java-core/JavaCoreLab'
import { JavaNextLab } from '../interactive/java-core-next/JavaNextLab'
import { JavaAdvancedLab } from '../interactive/java-advanced/JavaAdvancedLab'
import { RevealOutput } from '../assessment/PredictOutput'
import { CodeBlock, Download, FileTree, Walkthrough } from './Code'
import { Diagram, Flow } from './Diagrams'
import { SourceFigure } from './SourceFigure'
import { DecisionFlow } from './DecisionFlow'
import CodeTabs from './CodeTabs'
import { OopFigure } from './OopFigure'

const calloutIcons = { note: Info, important: Lightbulb, doubt: CircleHelp, clarification: ShieldCheck, warning: AlertTriangle, analogy: BookOpen }
const calloutLabels = { note: 'Note', important: 'Important', doubt: 'Original doubt', clarification: 'Technical clarification', warning: 'Warning', analogy: 'Analogy' }

function Callout({ kind = 'note', title, children }: { kind?: keyof typeof calloutIcons; title?: string; children: ReactNode }) {
  const Icon = calloutIcons[kind] || Info
  return <CalloutContainer role="note" className={'callout '+kind} icon={<Icon size={18} />}>
    <CalloutTitle className="callout-title"><small>{calloutLabels[kind]}</small>{title && <strong>{title}</strong>}</CalloutTitle>
    <CalloutDescription className="callout-content">{children}</CalloutDescription>
  </CalloutContainer>
}

function ArticleLink({ href, children, ...rest }: ComponentProps<'a'>) {
  if (href?.startsWith('/') && !href.startsWith('/assets/') && !href.startsWith('//')) return <Link to={href} {...rest}>{children}</Link>
  return <a href={href} {...rest}>{children}</a>
}

const components: MDXComponents = {
  Callout, LessonImage: ImageZoom, img: ImageZoom, Diagram, Flow, DecisionFlow, FileTree, Simulation, JavaFundamentals, JavaOop, JavaCoreLab, JavaNextLab, JavaAdvancedLab, OopFigure, SourceFigure, CodeTabs, RevealOutput, Walkthrough, pre: CodeBlock, a: ArticleLink,
  table: ({ children, ...props }) => <div className="table-scroll" tabIndex={0} aria-label="Scrollable comparison table"><table {...props}>{children}</table></div>,
}

export function Article({ Content, folder, extra }: { Content: MDXContent; folder?: string; extra?: MDXComponents }) {
  return <div className="article"><Content components={{ ...components, Download: ({ id }: { id: string }) => <Download id={id} folder={folder} />, ...extra }} /></div>
}
