// The marker follows a modeled statement, never a timer or a guessed source line.
export function TraceCode({lines, current, label, skipped=[]}: {
  lines:string[]; current:number; label:string; skipped?:number[]
}) {
  return <div className="jn-trace-code lesson-trace" role="group" aria-label={label}>
    <div>
      <i aria-hidden="true" style={{transform:'translateY('+100*current+'%)'}}/>
      {lines.map((line,i)=><pre key={i} data-active={i===current} data-skipped={skipped.includes(i)}
        aria-current={i===current?'step':undefined}><code><span aria-hidden="true">{i+1}  </span>{line}</code></pre>)}
    </div>
  </div>
}
