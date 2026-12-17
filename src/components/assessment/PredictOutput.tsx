import { useId, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { OutputChallenge } from '../../content/types'
import { useProgress } from '../../progress/context'
import { CodeBlock } from '../content/Code'

export function RevealOutput({ output, children }: { output: string; children: ReactNode }) {
  return <details className="answer-reveal">
    <summary>Reveal output</summary>
    <CodeBlock data-language="text" data-source={output}><code>{output}</code></CodeBlock>
    <p>{children}</p>
  </details>
}

export function PredictOutput({ challenge, chapterId }: { challenge: OutputChallenge; chapterId: string }) {
  const { data, toggle } = useProgress()
  const progressId = `${chapterId}:${challenge.id}`
  const answerId = useId()
  const [prediction, setPrediction] = useState('')
  const [revealed, setRevealed] = useState(false)

  return <div className="predict-output">
    <label>Your prediction (optional)
      <textarea rows={2} value={prediction} onChange={event => setPrediction(event.target.value)} />
    </label>
    <div className="sim-controls">
      <button type="button" className="button" aria-expanded={revealed} aria-controls={answerId} onClick={() => setRevealed(value => !value)}>
        {revealed ? 'Hide output' : 'Reveal output'}
      </button>
      <button type="button" className="button" onClick={() => { setPrediction(''); setRevealed(false) }}>
        Reset
      </button>
    </div>
    <div id={answerId} hidden={!revealed}>
      {revealed && <>
        <CodeBlock data-language="text" data-source={challenge.output}><code>{challenge.output}</code></CodeBlock>
        <p>{challenge.explanation}</p>
        {challenge.sectionAnchor && <p><Link to={{ search: '', hash: '#' + challenge.sectionAnchor }}>Review the related concept</Link></p>}
      </>}
    </div>
    <label className="inline-check">
      <input type="checkbox" checked={data.challenges.includes(progressId)} onChange={() => toggle('challenges', progressId)} /> Mark as revised
    </label>
  </div>
}
