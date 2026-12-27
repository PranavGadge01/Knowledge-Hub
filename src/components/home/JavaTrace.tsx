import { ArrowUp, ArrowRight, Braces, Check, Cpu, FileCode2, Hexagon, RotateCcw, Terminal } from 'lucide-react'
import { Fragment, useState } from 'react'

export function Nova() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M20 0C23 16 23 17 40 20 23 23 23 24 20 40 17 24 17 23 0 20 17 17 17 16 20 0Z"
        fill="currentColor"
      />
    </svg>
  )
}

const examples = [[7,3],[-7,3],[7,0]] as const

const options = [['2.33…','2','3'], ['-2','-2.33…','-3'], ['0','Infinity','Exception']]
const stageIcons = [Braces, Hexagon, Cpu]

function traceFor(x:number,y:number,result:string) {
  return [
  {
    name: 'Source',
    file: 'Main.java',
    title: 'What will '+x+' / '+y+' print?',
    body: 'Both values are integers. Make a prediction or compile the code.',
    next: 'Compile',
    code: [
      <>
        <b>class</b> <span className="id">Main</span> {'{'}
      </>,
      <>
        {'  '}
        <b>public static void</b>
      </>,
      '  main(String[] args) {',
      <>
        {'    '}
        <b>int</b> x = <span className="num">{x}</span>;
      </>,
      <>
        {'    '}
        <b>int</b> y = <span className="num">{y}</span>;
      </>,
      <>
        {'    '}
        System.out.<span className="id">println</span>(x / y);
      </>,
      '  }',
      '}',
    ],
  },
  {
    name: 'Bytecode',
    file: 'Main.class · simplified',
    title: 'The compiler chooses idiv.',
    body: 'Try the stack controls. The JVM loads '+x+', then '+y+'. The idiv instruction divides the first by the second.',
    next: 'Run on JVM',
    code: [
      <>
        <b>bipush</b> <span className="num">{x}</span>
      </>,
      <b>istore_1</b>,
      <b>iconst_{y}</b>,
      <b>istore_2</b>,
      <>
        <b>getstatic</b> <span className="id">System.out</span>
      </>,
      <b>iload_1</b>,
      <b>iload_2</b>,
      <span className="num">idiv</span>,
      <>
        <b>invokevirtual</b> <span className="id">PrintStream.println</span>
      </>,
    ],
  },
  {
    name: 'JVM',
    file: 'Console',
    title: y?'The program prints '+result+'.':'Division stops the program.',
    body: y?'Integer division rounds toward zero. The remainder is '+(x%y)+'. Using '+x+'.0 would give about '+(x/y).toFixed(3)+'.':
      'The divisor is zero. idiv throws ArithmeticException before println can run.',
    next: 'Trace again',
    code: [<span className="id">$ java Main</span>, <span className="out" data-error={y===0}>{y?result:result+': / by zero'}</span>],
  },
]

}

function LayerGuide({step}:{step:number}) {
  return <div className="static-stack" aria-hidden="true">
    <svg viewBox="0 0 370 176">
      {['Main.java','Main.class','JVM'].map((label,i)=><g key={label} transform={'translate(0 '+(i*48)+')'} data-lit={step===i}>
        <path d="M10 40 94 6 178 40 94 74Z"/>
        <path d="M178 40H215" fill="none" strokeDasharray="3 4"/>
        <text x="227" y="45">{label}</text>
      </g>)}
    </svg>
  </div>
}

function OperandStack({x,y,position,onStep}:{x:number;y:number;position:number;onStep:(i:number)=>void}) {
  const values=position===0?[]:position===1?[x]:position===2?[x,y]:y?[Math.trunc(x/y)]:[]
  const message=['No operands','Dividend','Divisor on top',y?'Quotient':'Division by zero'][position]
  return <div className="operand-stack" role="group" aria-label="Step through integer division">
    <div aria-live="polite" aria-atomic="true">
      <small>{message}</small>
      <div className="operand-items">
        {!values.length?<span>{position===0?'[ ]':'Error'}</span>:values.map((value,i)=>
          <span key={position===3?'quotient':i}>{value}</span>)}
      </div>
    </div>
    <button onClick={()=>onStep((position+1)%4)}>{['Push '+x,'Push '+y,'Apply idiv','Reset stack'][position]}</button>
  </div>
}

export function JavaTrace() {
  const [step, setStep] = useState(0)
  const [example,setExample]=useState(0)
  const [position,inspect]=useState(0)
  const [prediction,predict]=useState<string>()
  function show(index:number) {
    setStep(index)
    inspect(0)
  }
  const [x,y]=examples[example]
  const result = y ? String(Math.trunc(x/y)) : 'ArithmeticException'
  const answer = y ? result : 'Exception'
  const stages=traceFor(x,y,result)
  const StageAction = step===2 ? RotateCcw : ArrowRight
  const stage = stages[step]
  return (
    <section
      id="trace"
      className="shell"
      aria-label="Interactive Java example"
      tabIndex={-1}
      data-step={step}
      data-values={[x+' / '+y, 'idiv', y ? result : 'Error'].join('|')}
    >
      <div className="lesson">
        <div className="eyebrow">
          <Nova />
          Java playground
        </div>
        <h2>
          From code <br />
          to console.
        </h2>
        <LayerGuide step={step}/>
      </div>
      <div className="demo">
        <div className="steps" role="group" aria-label="Execution stage">
          {stages.map(({ name }, i) => {
            const Icon = stageIcons[i]
            return <button key={name} aria-pressed={i === step} onClick={() => show(i)}>
              <Icon aria-hidden="true" size={16}/>{name}
            </button>
          })}
          <i style={{ transform: 'translateX(' + step * 100 + '%)' }} />
        </div>
        <div className="editor">
          <div className="file">
            {step===2?<Terminal size={17}/>:<FileCode2 size={17} />}
            {stage.file}
            <select aria-label="Division example" value={example} onChange={e=>{setExample(Number(e.target.value));predict(undefined);show(0)}}>
              {examples.map(([a,b],i)=><option key={i} value={i}>{a} / {b}</option>)}
            </select>
          </div>
          <pre key={step+'-'+example} tabIndex={0} aria-label={stage.file}>
            <code>
              {stage.code.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && '\n'}
                  {step !== 2 && <span className="line-number" aria-hidden="true" data-line={i + 1} />}
                  <span data-instruction={step===0&&i===5||step===1&&i===[7,5,6,7][position]}>{line}</span>
                </Fragment>
              ))}
            </code>
          </pre>
          {step===1 && <OperandStack x={x} y={y} position={position} onStep={inspect}/>}
          {step===2 && <div className="division-proof" aria-hidden="true">
            <span>{x}</span><b>÷</b><span>{y}</span><b>→</b><strong>{y?Math.trunc(x/y):'Error'}</strong>
          </div>}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div key={step} className="explanation">
            <h3>{step===2&&prediction===answer?'Correct. ':''}{stage.title}</h3>
            {step===2&&prediction&&prediction!==answer&&<small className="prediction-feedback">Your prediction was {prediction}.</small>}
            {step===0 ? <>
              <p className="prediction-instructions">{stage.body}</p>
              <div className="predictions" role="group" aria-label="Predict the console result">
                {options[example].map(option=><button key={option} aria-pressed={prediction===option}
                  onClick={()=>predict(option===prediction?undefined:option)}>
                  {prediction===option&&<Check size={14} aria-hidden="true"/>}{option}
                </button>)}
              </div>
            </> : <p>{stage.body}</p>}
          </div>
        </div>
        <div className="controls">
          <button className="btn primary" id="next" onClick={() => {if(step===2) predict(undefined);show((step + 1) % stages.length)}}>
            {stage.next} <StageAction size={16} aria-hidden="true"/>
          </button>
          <a className="plain" href="#library">
            Explore chapters <ArrowUp size={15} aria-hidden="true"/>
          </a>
        </div>
      </div>
    </section>
  )
}
