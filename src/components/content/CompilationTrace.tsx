import { useContext, useEffect, useRef, useState } from 'react'
import { Binary, Braces, Cpu, FileCode2, Gauge, Pause, Play, RotateCcw, Terminal } from 'lucide-react'
import { MotionPaused } from '../home/motion'
import type { Cases } from './Inspect'

const stages = [
  [[FileCode2, 'Main.java'], [Braces, 'javac'], [Binary, 'Main.class']],
  [[Binary, 'Bytecode'], [Cpu, 'Interpreter'], [Terminal, 'Result']],
  [[Gauge, 'Hot method'], [Cpu, 'JIT compiler'], [Binary, 'Native code']],
] as const

export function CompilationTrace({ cases }: { cases: Cases }) {
  const root = useRef<HTMLDivElement>(null)
  const paused = useContext(MotionPaused)
  const [visible, setVisible] = useState(false)
  const [step, setStep] = useState(0)
  const [run, setRun] = useState(0)
  const [mode, setMode] = useState<'playing' | 'paused' | 'finished'>('playing')
  const playing = mode === 'playing' && !paused && visible

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.35), {
      threshold: 0.35,
    })
    observer.observe(root.current!)
    return () => observer.disconnect()
  }, [])

  // The progress bar is the clock. It holds its position when scrolled away or paused.
  function advance() {
    if (step === stages.length - 1) setMode('finished')
    else setStep(step + 1)
  }

  function toggle() {
    if (mode === 'finished') {
      setStep(0)
      setRun(value => value + 1)
    }
    setMode(mode === 'playing' ? 'paused' : 'playing')
  }

  return <div ref={root} className="compilation-trace" data-playing={playing || (!paused && mode === 'finished')}>
    <div className="compilation-controls">
      <div role="group" aria-label="Java execution stages">
        {cases.map(([label], i) => <button type="button" key={label} aria-pressed={step === i}
          onClick={() => { setStep(i); setMode('finished') }}>{label}</button>)}
      </div>
      {!paused && <button type="button" className="trace-toggle" onClick={toggle}
        aria-label={mode === 'finished' ? 'Replay trace' : mode === 'playing' ? 'Pause trace' : 'Resume trace'}>
        {mode === 'finished' ? <RotateCcw/> : mode === 'playing' ? <Pause/> : <Play/>}
      </button>}
    </div>
    <div key={run + '-' + step} className="compilation-frame" data-finished={mode === 'finished'}>
      <div className="compilation-path">
        {stages[step].map(([Icon, label]) => <div key={label}>
          <span><Icon size={24} strokeWidth={1.6}/></span>{label}
        </div>)}
      </div>
      <div className="compilation-caption">{cases[step][1]}</div>
      <div aria-hidden="true" className="compilation-clock" onAnimationEnd={advance}/>
    </div>
  </div>
}
