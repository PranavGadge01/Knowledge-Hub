import { TraceCode } from './TraceCode'
import { StreamRoute } from '../../content/ExecutionLane'
import { useState, type ReactElement } from 'react'
import { CustomerOrderAnalytics, StudentGrouping } from './CollectorAnalyticsLabs'
import { StreamPipelineBuilder } from './StreamPipelineBuilder'
import { Action, JavaSample, Metrics, NumberField, Select, SimulationShell, Slider, Stage, StepControls, TextField } from './controls'
import { addJavaLocalDays, isJavaLeapYear, parseJavaLocalDate, reduceJava, javaStreamFlatMap, traceEvenStream, evaluateOptionalFallback } from './models'

function LambdaCalculator() {
  const [a, setA] = useState(10)
  const [b, setB] = useState(5)
  const [op, setOp] = useState<'+' | '-' | '*' | '/'>('+')
  const operations: Record<typeof op, (x: number, y: number) => number> = {
    '+': (x, y) => x + y,
    '-': (x, y) => x - y,
    '*': (x, y) => x * y,
    '/': (x, y) => Math.trunc(x / y),
  }
  const zeroDivision = op === '/' && b === 0
  const result = zeroDivision ? 'ArithmeticException: / by zero' : operations[op](a, b)
  return <SimulationShell title="Lambda calculator" instruction="Select int operands and an operation to see how IntBinaryOperator applies a Java-style integer lambda.">
    <div className="jn-grid">
      <NumberField label="Left operand" value={a} min={-100} max={100} onChange={value => setA(Math.trunc(value))} />
      <NumberField label="Right operand" value={b} min={-100} max={100} onChange={value => setB(Math.trunc(value))} />
      <Select label="Operation" value={op} options={['+', '-', '*', '/']} onChange={value => setOp(value as typeof op)} />
    </div>
    <JavaSample>{'import java.util.function.IntBinaryOperator;\n\nIntBinaryOperator operation = (x, y) -> x ' + op + ' y;\nint result = operation.applyAsInt(' + a + ', ' + b + ');'}</JavaSample>
    <Metrics rows={[[ 'Target type', 'IntBinaryOperator' ], [ 'Result', result ], [ 'Lambda parameters', 'x, y' ], [ 'Return type', 'int' ]]} />
    <p role="status">{zeroDivision ? 'The call throws before assigning result. Integer division by zero does not return Infinity.' : op === '/' ? 'Integer division discards the fractional part toward zero.' : 'The lambda returns the calculated int value.'}</p>
    <p className="sim-caption">Predefined browser model for integer operands from −100 to 100. Input fractions are truncated; all results in this range fit in a Java int. Java code is shown for comparison and is not executed in the browser.</p>
  </SimulationShell>
}
function PredicateLab(){const [minimum,setMinimum]=useState(5),[even,setEven]=useState(true),[positive,setPositive]=useState(true);const values=[-2,-1,0,1,2,4,5,6,8,11];const filtered=values.filter(n=>(!even||n%2===0)&&(!positive||n>0)&&n>=minimum);return <SimulationShell title="Predicate composition" instruction="Combine even, positive and minimum-value predicates with and()."><Slider label="Minimum value" value={minimum} min={-2} max={11} onChange={setMinimum}/><div className="jn-grid"><label><input type="checkbox" checked={even} onChange={e=>setEven(e.target.checked)}/> Even</label><label><input type="checkbox" checked={positive} onChange={e=>setPositive(e.target.checked)}/> Positive</label></div><JavaSample>{'Predicate<Integer> accepted = n -> n % 2 == 0;\naccepted = accepted.and(n -> n > 0);\naccepted = accepted.and(n -> n >= '+minimum+');'}</JavaSample><Metrics rows={[[ 'Input',values.join(', ')],['Matching values',filtered.join(', ')||'none'],['Composition','and()'],['Short-circuit','Later predicate may not run after false']]}/></SimulationShell>}
const streamInput=[1,2,3,4,5]
function StreamExecution() {
  const [limit, setLimit] = useState(2)
  const [terminal, setTerminal] = useState<'findFirst' | 'collect' | 'forEach'>('findFirst')
  const [step, setStep] = useState(0)
  const events = traceEvenStream(streamInput, terminal, limit)
  const current = events[Math.min(step, events.length - 1)]
  const lines = ['Stream.of(1, 2, 3, 4, 5)', '  .filter(n -> n % 2 == 0)', '  .map(n -> n * 10)',
    ...(terminal === 'forEach' ? ['  .limit(' + limit + ')', '  .forEach(System.out::println);']
      : [terminal === 'findFirst' ? '  .findFirst();' : '  .collect(Collectors.toList());'])]
  const changeTerminal = (value: typeof terminal) => { setTerminal(value); setStep(0) }
  return <SimulationShell title="Lazy stream execution" instruction="Step through one modeled sequential traversal. Code, the current source element and terminal results change together.">
    <Select label="Terminal operation" value={terminal} options={['findFirst', 'collect', 'forEach']} onChange={changeTerminal} />
    {terminal === 'forEach' && <Slider label="Terminal limit" value={limit} min={0} max={5} onChange={value => { setLimit(value); setStep(0) }} />}
    <div className="jn-grid">
      <TraceCode label="Java pipeline with current line" lines={lines} current={current.line}/>
      <div><Stage title="Source elements">
        <div className="stream-history">{streamInput.map(n=>{
          const visited=events.slice(0,step+1).some(e=>e.source===n)
          const state=!visited?'unread':n%2?'rejected':current.output.includes(n*10)?'sent':current.line===1?'passed':'mapped'
          return <div key={n} data-current={n===current.source} data-stage={state}><b>{n}</b><small>{state}</small></div>
        })}</div>
      </Stage>
        <Metrics rows={[[ 'Current operation', current.operation ], [ 'Terminal results', current.output.length ? current.output.join(', ') : 'none' ]]} /></div>
    </div>
    <StreamRoute source={current.source} output={current.output} stage={current.line} terminal={terminal} limit={limit} finished={step===events.length-1}/>
    <p role="status">{current.explanation}</p>
    <StepControls step={step} last={events.length - 1} onStep={setStep} runAll />
    <details><summary>Operations visited so far</summary><ol className="jn-list">{events.slice(0, step + 1).map((event, index) => <li key={index}>{event.operation}</li>)}</ol></details>
    <p className="sim-caption">Predefined browser model, not Java execution. findFirst short-circuits; collect consumes this finite source. limit counts values reaching it after filtering. Stateful operations, optimizations and parallel execution can use a different trace.</p>
  </SimulationShell>
}
function MapFlatMap(){const groups=[['Java','SQL'],['React','TypeScript'],['Linux']];const [operation,setOperation]=useState('map');const result=operation==='map'?groups.map(g=>'List('+g.join(', ')+')'):javaStreamFlatMap(groups,g=>g);return <SimulationShell title="map versus flatMap" instruction="Compare mapping each group to a nested List with flattening each group's elements into one stream."><Select label="Operation" value={operation} options={['map','flatMap']} onChange={setOperation}/><JavaSample>{operation==='map'?'groups.stream().map(List::stream)':'groups.stream().flatMap(List::stream)'}</JavaSample><Metrics rows={[[ 'Input groups',JSON.stringify(groups)],['Result type',operation==='map'?'Stream<Stream<String>>':'Stream<String>'],['Result',JSON.stringify(result)],['Element count',result.length]]}/></SimulationShell>}
function Reduction(){const [text,setText]=useState('2, 3, 5');const [identity,setIdentity]=useState(0);const values=text.split(',').map(s=>s.trim()).filter(Boolean).map(Number).filter(Number.isFinite);const sum=reduceJava(values,identity,(a,b)=>a+b);return <SimulationShell title="Reduction execution" instruction="Choose an identity value, then combine each value. Empty input returns the identity."><TextField label="Comma-separated values" value={text} onChange={setText}/><NumberField label="Identity" value={identity} min={-100} max={100} onChange={setIdentity}/><ol className="jn-list">{values.reduce((out,value)=>{const before=out.length?out[out.length-1].total:identity;out.push({step:`${before} + ${value}`,total:before+value});return out},[] as {step:string;total:number}[]).map((x,i)=><li key={i}>{x.step} = {x.total}</li>)}</ol><Metrics rows={[[ 'Final reduction',sum],['Empty input result',identity],['Associative operation','Integer addition']]} /><p className="sim-caption">Parallel reduction needs an associative combiner and a compatible identity.</p></SimulationShell>}
function ParallelPerformance(){const [items,setItems]=useState(10000),[cost,setCost]=useState(20),[cores,setCores]=useState(4);const sequential=items*cost;const parallel=sequential/cores+items*0.4+5000;return <SimulationShell title="Parallel stream performance model" instruction="Estimate work divided across workers plus split/combine and scheduling overhead. This is illustrative, not a benchmark."><Slider label="Elements" value={items} min={100} max={20000} onChange={setItems}/><Slider label="Microseconds per element" value={cost} min={1} max={100} onChange={setCost}/><Slider label="Available cores" value={cores} min={1} max={8} onChange={setCores}/><div className="cost-plot">
  <div>Sequential · {(sequential/1000).toFixed(1)} ms<i style={{width:100*sequential/Math.max(sequential,parallel)+'%'}}/></div>
  <div>Parallel · {(parallel/1000).toFixed(1)} ms<i style={{width:100*parallel/Math.max(sequential,parallel)+'%'}}>
    <b style={{width:100*(1-sequential/cores/parallel)+'%'}}/>
  </i></div>
  <small>Blue shows useful work. Gold adds {(5+items*.0004).toFixed(2)} ms of overhead.</small>
  </div><Metrics rows={[[ 'Sequential (ms)',(sequential/1000).toFixed(1)],['Parallel (ms)',(parallel/1000).toFixed(1)],['Estimated ratio',(sequential/parallel).toFixed(2)+'×'],['Model note',items<1000?'Overhead may dominate small workloads':'Independent CPU work is easier to split']]}/><p className="sim-caption">Actual performance depends on source splitting, shared-pool load, allocation, contention and workload. Never assume parallel streams are always faster.</p></SimulationShell>}
function OptionalFallback() {
  const [present, setPresent] = useState(false)
  const [fallback, setFallback] = useState('computed fallback')
  const [counts, setCounts] = useState({ orElse: 0, orElseGet: 0 })
  const [last, setLast] = useState('Choose an evaluation strategy.')
  const evaluate = (strategy: 'orElse' | 'orElseGet') => {
    const invoked = evaluateOptionalFallback(present, strategy)
    setCounts(previous => ({ ...previous, [strategy]: previous[strategy] + (invoked ? 1 : 0) }))
    setLast(strategy + ': ' + (invoked ? 'fallback computed' : 'supplier skipped') + ' → ' + (present ? 'stored value' : fallback))
  }
  const reset = () => { setCounts({ orElse: 0, orElseGet: 0 }); setLast('Choose an evaluation strategy.') }
  return <SimulationShell title="Optional fallback evaluation" instruction="Observe whether the fallback is actually computed, independently of which value is returned.">
    <div className="jn-grid"><label><input type="checkbox" checked={present} onChange={event => { setPresent(event.target.checked); reset() }} /> Optional contains a value</label><TextField label="Fallback value" value={fallback} onChange={setFallback} /></div>
    <JavaSample>{'value.orElse(computeFallback());\nvalue.orElseGet(() -> computeFallback());'}</JavaSample>
    <div className="sim-controls"><Action onClick={() => evaluate('orElse')}>Evaluate orElse()</Action><Action onClick={() => evaluate('orElseGet')}>Evaluate orElseGet()</Action><Action onClick={reset}>Reset count</Action></div>
    <Metrics rows={[[ 'Result', present ? 'stored value' : fallback ], [ 'orElse fallback computations', counts.orElse ], [ 'orElseGet fallback computations', counts.orElseGet ]]} />
    <p role="status">{last}</p>
  </SimulationShell>
}
function DateHandling(){const [date,setDate]=useState('2024-02-28'),[amount,setAmount]=useState(1);const parsed=parseJavaLocalDate(date);const result=parsed?addJavaLocalDays(date,amount)??'Invalid DateTimeException':'Invalid DateTimeException';return <SimulationShell title="LocalDate arithmetic" instruction="Validate ISO dates with Gregorian month lengths, then add whole days without a timezone."><TextField label="ISO LocalDate" value={date} onChange={setDate}/><Slider label="Days to add" value={amount} min={-60} max={60} onChange={setAmount}/><Metrics rows={[[ 'Input valid',parsed?'Yes':'No'],['Leap year',parsed?String(isJavaLeapYear(parsed.year)):'—'],['Plus days',result],['Timezone','None · LocalDate has no time zone']]}/><p className="sim-caption">The model rejects invalid month/day pairs before calendar arithmetic; LocalDate does not represent an instant.</p></SimulationShell>}
function SwitchExpression(){const [day,setDay]=useState('MONDAY');const weekday=['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY'].includes(day);const result=weekday?'Work day':day==='SATURDAY'||day==='SUNDAY'?'Weekend':'Invalid day';return <SimulationShell title="Switch expression" instruction="Select a Java enum value and inspect the result of an exhaustive switch expression."><Select label="Day" value={day} options={['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY']} onChange={setDay}/><JavaSample>{'String type = switch (day) {\n  case MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY -> "Work day";\n  case SATURDAY, SUNDAY -> "Weekend";\n};'}</JavaSample><Metrics rows={[[ 'Selected value',day],['Selected branch',weekday?'weekday':'weekend'],['Result',result],['Version','Standard in Java 14; available in Java 17']]}/></SimulationShell>}
type Shape={kind:'circle';radius:number}|{kind:'rectangle';width:number;height:number}|{kind:'triangle';base:number;height:number}
function ModernShapes(){const [kind,setKind]=useState<Shape['kind']>('circle');const [a,setA]=useState(4),[b,setB]=useState(3);const shape:Shape=kind==='circle'?{kind,radius:a}:kind==='rectangle'?{kind,width:a,height:b}:{kind,base:a,height:b};const area=shape.kind==='circle'?Math.PI*shape.radius**2:shape.kind==='rectangle'?shape.width*shape.height:shape.base*shape.height/2;const source=kind==='circle'?'record Circle(double radius) implements Shape {}':kind==='rectangle'?'record Rectangle(double width, double height) implements Shape {}':'record Triangle(double base, double height) implements Shape {}';return <SimulationShell title="Records and sealed shapes" instruction="Select a shape record and calculate its area through a sealed hierarchy model."><Select label="Shape record" value={kind} options={['circle','rectangle','triangle']} onChange={setKind}/><div className="jn-grid"><NumberField label={kind==='circle'?'Radius':'Width or base'} value={a} min={0} max={100} onChange={setA}/>{kind!=='circle'&&<NumberField label="Height" value={b} min={0} max={100} onChange={setB}/>}</div><JavaSample>{'sealed interface Shape permits Circle, Rectangle, Triangle {}\n'+source+'\nstatic double area(Shape s) { /* pattern match shape */ }'}</JavaSample><Metrics rows={[[ 'Runtime type',kind],['Area',area.toFixed(2)],['Language feature','Records: Java 16 · sealed types: Java 17'],['Exhaustiveness','All permitted shape variants are known']]}/></SimulationShell>}
const registry:Record<string,()=>ReactElement>={'lambda-calculator':LambdaCalculator,'predicate-lab':PredicateLab,'stream-execution':StreamExecution,'stream-pipeline-builder':StreamPipelineBuilder,'map-flatmap':MapFlatMap,'reduction':Reduction,'grouping-partitioning':StudentGrouping,'parallel-performance':ParallelPerformance,'optional-fallback':OptionalFallback,'date-handling':DateHandling,'switch-expression':SwitchExpression,'modern-shapes':ModernShapes,'order-analytics':CustomerOrderAnalytics}
export function Chapter08Lab({id}:{id:string}){const Lab=registry[id];return Lab?<Lab/>:<p role="status">Unknown Chapter 8 lab: {id}</p>}
