import { useContext, useId, useState } from 'react'
import { ChevronLeft, ChevronRight, Download, RotateCcw } from 'lucide-react'
import examples from '../../../content/java/core-java/chapter-05/experiments.json'
import { MotionPaused } from '../../home/motion'
import { StepPlayback } from '../../content/StepPlayback'
import { GradeDiagram } from './GradeDiagram'
import './grade-experiment.css'

// The same source is compiled by scripts/check-chapter05.mjs. The browser
// presents selected reasoning steps, never executes submitted Java.
export function GradeExperiment({ topic }: { topic: number }) {
  const id = useId()
  const paused = useContext(MotionPaused)
  const [option, setOption] = useState(0)
  const [prediction, setPrediction] = useState('')
  const [step, seek] = useState(0)
  const item = examples[topic-1]
  const pick = item.variants[option]
  const code = item.code.replace('~', () => pick.line)
  const lines = code.split('\n')
  const current = pick.steps[step]
  const choices = [item.variants[0].out, item.decoy, item.variants[1].out]
  const last = pick.steps.length-1
  function reset() {
    setPrediction('')
    seek(0)
  }
  return <section aria-labelledby={id} className="grade-lab advanced-lab">
    <div className="grade-head">
      <strong>Change line {item.edit}</strong>
      <a href={'data:text/plain;charset=utf-8,'+encodeURIComponent(code+'\n')} download="Grades.java">
        <Download size={14} aria-hidden />Grades.java
      </a>
    </div>
    <div className="grade-switch" role="group" aria-label="Change one line">
      {item.variants.map((variant,index)=>
        <button key={variant.label} type="button" aria-pressed={option===index}
          onClick={()=>{ if (option!==index) { reset(); setOption(index) } }}>{variant.label}</button>)}
    </div>
    <div className="grade-source" role="group" aria-label="Grades.java">
      {lines.map((line,i)=>
        <div key={i} data-edit={item.edit===i+1} aria-current={prediction && current.at===i+1 ? 'step' : undefined}>
          <span aria-hidden>{i+1}</span>
          <span style={{paddingInlineStart:'calc('+(line.length-line.trimStart().length)+' * var(--space))'}}>
            {line.trimStart()}
          </span>
        </div>)}
    </div>
    <div className="grade-predict">
      <strong id={id}>{item.question}</strong>
      <div className="grade-answers" role="group" aria-label="Predict the outcome">
        {choices.map((_,i)=>{
          // Keep positions stable across edits, but vary them across lessons.
          const value = choices[(topic+i)%choices.length]
          return <button type="button" key={value} aria-pressed={prediction===value}
            onClick={()=>{setPrediction(value);seek(0)}}>{value}</button>
        })}
      </div>
      <div role="status" aria-atomic="true">
        {prediction && <div className="grade-result">
          <strong>{prediction === pick.out ? 'Correct' : 'Actual result'} · {pick.out}</strong>{pick.why}
        </div>}
      </div>
    </div>
    {prediction && <div className="grade-walk">
      <div className="grade-road" aria-label="Explanation steps" role="group">
        {pick.steps.map((s,index)=>
          <button key={index} type="button" aria-current={step===index?'step':undefined}
            onClick={()=>seek(index)}><span>{index+1}</span>{s.key}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true" className="grade-now">
        <div>Line {current.at} · {lines[current.at-1].trim()}</div>
        <GradeDiagram topic={topic} option={option} step={step} />
        <strong key={option+'-'+step}>{current.value}</strong>
        {current.reason}
      </div>
      <div className="grade-controls" key={prediction}>
        <button type="button" aria-label="Previous step" disabled={!step} onClick={()=>seek(step-1)}><ChevronLeft size={16}/></button>
        <button type="button" disabled={step===last} onClick={()=>seek(step+1)}>Next step<ChevronRight size={15}/></button>
        {!paused && <StepPlayback step={step} last={last} onStep={seek}/>}
        <button type="button" aria-label="Reset prediction" onClick={reset}><RotateCcw size={15}/></button>
      </div>
    </div>}
  </section>
}
