import { StepPlayback } from '../../../../components/content/StepPlayback'
import { useState } from 'react'
import { ArrowDown, BatteryCharging, CarFront, CircleSlash, Download, Fuel } from 'lucide-react'
import { CodeBlock } from '../../../../components/content/Code'
import CodeTabs from '../../../../components/content/CodeTabs'
import './garage.css'

const files = import.meta.glob<string>([
  './examples/garage/src/**/*.java', './examples/garage/pom.xml', './examples/garage/README.md',
  './examples/garage/mvnw', './examples/garage/mvnw.cmd', './examples/garage/.mvn/wrapper/maven-wrapper.properties',
], { query: '?raw', import: 'default', eager: true })

const sources = Object.fromEntries(Object.entries(files).map(([path, body]) =>
  [path.split('/').at(-1)!, body.replaceAll('\r', '').trimEnd()]))
const fileNames = ['Garage.java', 'Car.java', 'Engine.java', 'PetrolEngine.java', 'ElectricEngine.java',
  'LibraryProbe.java', 'CarTest.java', 'pom.xml', 'README.md', 'mvnw', 'mvnw.cmd', 'maven-wrapper.properties']

const filePurpose: Record<string,string> = {
  'Garage.java':'Entry point · creates the engine and passes it to Car.',
  'Car.java':'Consumer · stores the injected Engine and delegates start().',
  'Engine.java':'Contract · defines the operation shared by both implementations.',
  'PetrolEngine.java':'Implementation · supplies the petrol response.',
  'ElectricEngine.java':'Implementation · supplies the electric response.',
  'LibraryProbe.java':'Classpath check · references the Spring types supplied by Maven.',
  'CarTest.java':'Test source · JUnit runs this during the test phase.',
  'pom.xml':'Build configuration · coordinates, dependencies and plugins.',
  'README.md':'Project instructions · setup, commands and expected output.',
  'mvnw':'Unix launcher · starts the Maven wrapper.',
  'mvnw.cmd':'Windows launcher · starts the Maven wrapper.',
  'maven-wrapper.properties':'Wrapper settings · selects the Maven distribution.',
}

function Source({ name, body = sources[name], lines = '', current = '' }: {
  name: string; body?: string; lines?: string; current?: string
}) {
  const lang = name.endsWith('.java') ? 'java' : name.endsWith('.xml') ? 'xml' : name.split('.').at(-1)
  const rows = body.split('\n')
  const [first,last]=lines.split('-').map(Number)
  return <CodeBlock data-source={body} data-language={lang} data-meta={`filename=${name} lines=${lines}`}>
    <code>{rows.map((row, i) => <span key={i} data-added={lang==='xml' && !!first && i+1>=first && i+1<=(last??first)} className={current && row.includes(current) ? 'garage-running' : undefined}>
      {row}{i < rows.length - 1 && '\n'}
    </span>)}</code>
  </CodeBlock>
}

export function Project() {
  const [file, setFile] = useState(fileNames[0])
  const path = Object.keys(files).find(p => p.endsWith('/' + file))!
  return <div className="sim garage-lab">
    <div className="garage-toolbar">
      <label>Project file <select value={file} onChange={e => setFile(e.target.value)}>
        {fileNames.map(name => <option key={name}>{name}</option>)}
      </select></label>
      <a className="button primary" href="/assets/java/spring-framework-and-boot/chapter-14/garage.zip" download><Download size={16}/> Download garage.zip</a>
    </div>
    <div className="file-purpose" aria-live="polite"><div key={file}>
      <code>{path.replace('./examples/', '')}</code>
      <div>{filePurpose[file]}</div>
    </div></div>
    <div className="project-artifact" key={'artifact-'+file}>
      <span>{file.endsWith('.java')?file==='CarTest.java'?'Test compilation':'Main compilation':file==='pom.xml'?'Maven project model':'Project support'}</span>
      <b>{file.endsWith('.java')?'target/'+(file==='CarTest.java'?'test-classes':'classes')+'/…/'+file.replace('.java','.class'):file==='pom.xml'?'Dependencies and plugins':'No class generated'}</b>
    </div>
    <Source key={file} name={file}/>
  </div>
}

function PomScope({stage}:{stage:number}) {
  return <div className="pom-scope" role="group" aria-label="Declared libraries">
    <div><small>Main code</small><b>{stage?'spring-context':'No dependencies'}</b></div>
    <div><small>Tests</small><b>{stage===2?'Spring + JUnit':stage?'Spring only':'No dependencies'}</b></div>
    <div className="pom-availability">
      {['LibraryProbe.java','CarTest.java'].map((file,i)=><span key={file} data-ready={stage>i}>
        {file} · {stage>i?'Ready':i===0?'Needs Spring':'Needs JUnit'}
      </span>)}
    </div>
  </div>
}

export function PomSteps() {
  const full = sources['pom.xml']
  const minimal = full.split('  <dependencies>')[0] + '</project>'
  const spring = full.split('    </dependency>')[0] + '    </dependency>\n  </dependencies>\n</project>'
  return <div className="garage-lab"><CodeTabs tabs={['1 · Project', '2 · Add Spring', '3 · Complete POM']}>
    <div><PomScope stage={0}/><p>Lines 2–6 identify the model and artifact. Lines 7–10 set Java 17 and UTF-8.</p>
      <Source name="pom.xml" body={minimal} lines="2-10"/></div>
    <div><PomScope stage={1}/><p>Lines 11–16 add one library to main compilation. Use this stage before adding the test source.</p>
      <Source name="pom.xml" body={spring} lines="11-16"/></div>
    <div><PomScope stage={2}/><p>Lines 17–22 add JUnit for tests. The build section pins the plugins used by the lab.</p>
      <Source name="pom.xml" lines="17-22"/></div>
  </CodeTabs></div>
}

const variants = ['A · Concrete', 'B · Interface only', 'C · Injected'] as const
type Choice = 'Petrol' | 'Electric' | 'Pass null'
const choices: Choice[] = ['Petrol', 'Electric', 'Pass null']

function trace(injected: boolean, choice: Choice) {
  const missing = choice === 'Pass null'
  const value = missing ? 'null' : 'new ' + choice + 'Engine()'
  const create = injected ? [
    ['Engine engine = ' + value + ';', missing ? 'Assign null. No engine exists.' : 'main creates E1 and saves its reference in the local variable engine.'],
    ['new Car(engine)', 'Allocate C1. Copy the value of engine into the constructor parameter.'],
    ['requireNonNull(engine, "engine")', missing ? 'The guard throws before the field assignment. No Car is returned. Neither start nor println runs.' : 'The guard returns the same reference. Store it in C1.engine and finish construction.'],
  ] : [
    ['new Car()', 'Begin constructing C1. Field initializers run before the implicit constructor finishes.'],
    ['new PetrolEngine()', 'The initializer creates one PetrolEngine, E1, and stores its reference in C1.engine.'],
  ]
  return missing ? create : [...create,
    ['car.start()', 'main calls start on C1. println must wait for the result.'],
    ['return engine.start()', 'Read the field and dispatch start to the actual object E1, a ' + choice + 'Engine.'],
    ['return "' + choice + ' engine started";', 'The implementation returns its string. Car passes that exact result back.'],
    ['System.out.println(car.start());', 'main prints the returned string once.'],
  ]
}

function EngineRun({ variant }: { variant: number }) {
  const [choice, setChoice] = useState<Choice>('Petrol')
  const [step, setStep] = useState(0)
  const injected = variant === 2
  const missing = choice === 'Pass null'
  const type = variant === 0 ? 'PetrolEngine' : 'Engine'
  const steps = trace(injected, choice)
  const [current, description] = steps[step]
  const complete = step === steps.length - 1
  const stored = !missing && step >= (injected ? 2 : 1)
  const value = missing ? 'null' : 'new ' + choice + 'Engine()'
  const main = `package com.knowledgehub.garage;

public final class Garage {
    public static void main(String[] args) {
        ${injected ? 'Engine engine = ' + value + ';\n        Car car = new Car(engine);' : 'Car car = new Car();'}
        System.out.println(car.start());
    }
}`
  const car = injected ? sources['Car.java'] : `package com.knowledgehub.garage;

public final class Car {
    private final ${type} engine = new PetrolEngine();

    public String start() {
        return engine.start();
    }
}`
  const implementation = (missing ? 'Petrol' : choice) + 'Engine.java'
  const output = missing ? 'NullPointerException: engine' : choice + ' engine started'
  const owners = [injected?['main','main','Car']:['main','Car'],missing?[]:['main','Car',choice,'main']].flat()
  return <div className="garage-run">
    {injected ? <div role="group" aria-label="Supply an engine" className="sim-controls">
      {choices.map(c => <button key={c} type="button" aria-pressed={choice === c}
        className={'button' + (choice === c ? ' selected' : '')} onClick={() => { setChoice(c); setStep(0) }}>{c}</button>)}
    </div> : <p><strong>Car chooses petrol.</strong> Its no-argument constructor gives the caller no input.
      {variant === 1 ? ' Only the declared field type changed.' : ' The field type and the construction expression both name PetrolEngine.'}</p>}
    <div className="engine-steps" role="group" aria-label="Jump to an operation">
      {steps.map(([line],i)=><button type="button" key={line} onClick={()=>setStep(i)}
        title={line} aria-label={(i+1)+' '+owners[i]+' · '+line} aria-current={step===i?'step':undefined} data-past={i<step}>
        <small>{i+1}</small> {owners[i]}
      </button>)}
    </div>
    <div className="garage-trace" aria-live="polite">
      <span>Step {step + 1} of {steps.length} · <code>{current}</code></span>
      <strong>{description}</strong>
    </div>
    <div className="assembly" data-transfer={complete?'done':stored&&step===steps.length-3?'send':stored&&step===steps.length-2?'return':'hold'} data-state={stored ? 'connected' : missing && complete ? 'failed' : 'pending'}>
      <div><CarFront size={32} aria-hidden="true"/>
        {injected && !step?'Waiting for Car':missing && complete?'Construction failed':stored?'C1 · Car':'Building C1'}</div>
      <div className="assembly-path">
        {stored ? step === steps.length-3 ? 'start()' : step === steps.length-2 ? 'returns' : 'engine' : missing && complete ? 'rejected' : 'unassigned'}
        <i key={current} data-back={stored && step===steps.length-2} aria-hidden="true"/>
      </div>
      <div>{missing ? <CircleSlash size={28}/> : choice==='Electric' ? <BatteryCharging size={32}/> : <Fuel size={28}/>}
        {missing ? 'null' : !injected && !step ? 'No instance' : 'E1 · '+choice}</div>
    </div>
    <div className="sim-controls">
      <button type="button" className="button" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous step</button>
      <button type="button" className="button primary" disabled={complete} onClick={() => setStep(step + 1)}>Next step</button>
      <StepPlayback step={step} last={steps.length-1} onStep={setStep}/>
      <button type="button" className="button" onClick={() => { setStep(0); setChoice('Petrol') }}>Reset</button>
    </div>
    <div className="execution-status" role="status">
      <small>{complete?(missing?'Exception':'Console'):step===steps.length-2&&!missing?'Return value':'Console'}</small>
      <code key={current}>{complete?output:step===steps.length-2&&!missing?'"'+output+'"':'No output yet'}</code>
    </div>
    <div className="garage-split">
      <div>
        <Source name="Garage.java" body={main} current={current} lines={injected ? '5-6' : '5'}/>
        <Source name="Car.java" body={car} current={current} lines={injected ? '4,6-7' : '4'}/>
        {!missing && <Source name={implementation} current={current}/>}
        <details className="technical-details"><summary>Shared contract · Engine.java</summary>
          <Source name="Engine.java"/>
        </details>
      </div>
      <aside aria-label="Object diagram" className="garage-objects">
        <b>{missing ? 'Garage.main supplies null' : (injected ? 'Garage.main' : 'Car') + ' constructs the engine'}</b>
        {injected && <div>Local · Engine<br/><strong>engine → {missing ? 'null' : 'E1'}</strong></div>}
        <div><b>{injected && !step ? 'Car pending' : missing && complete ? 'C1 failed' : 'C1 · Car'}</b><br/>
          Field type · {type}<br/>{stored ? 'engine → E1' : 'No field assignment yet'}
          {injected && step === 1 && <p>Parameter → {missing ? 'null' : 'E1'}</p>}</div>
        {stored && <span><ArrowDown size={16}/> holds reference</span>}
        <div>{missing || (!injected && !step) ? 'No engine instance' : 'E1 · ' + choice + 'Engine'}</div>
        <div className={missing ? 'garage-error' : 'garage-result'}>{complete ? missing ? 'Exception' : 'Output' : 'Execution'}<br/><strong>{complete?output:'In progress'}</strong></div>
      </aside>
    </div>
    <details className="technical-details"><summary>Read the complete trace</summary>
      <ol>{steps.map(([line, text]) => <li key={line}><code>{line}</code> — {text}</li>)}</ol>
      <p>{missing ? 'Exception' : 'Console'} · {output}</p>
    </details>
  </div>
}

export function EngineLab() {
  return <div className="sim garage-lab">
    <header><div><h4>Change the engine</h4><p>Java simulation · Each tab is a separate source folder. The highlighted line is the current operation. Bold line numbers mark the design choices.</p></div></header>
    <CodeTabs tabs={[...variants]}>{variants.map((name, i) => <EngineRun key={name} variant={i}/>)}</CodeTabs>
  </div>
}
