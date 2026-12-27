import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { StepPlayback } from '../../../../components/content/StepPlayback'
import './garage.css'

const calls = [
  ['Garage.main', 'new Car()', 'Create the car. The caller has no engine parameter.'],
  ['Car', 'new PetrolEngine()', 'Car creates the only engine this constructor can use.'],
  ['Car.start()', 'return engine.start()', 'Delegate to the engine stored in the field.'],
  ['PetrolEngine.start()', 'return "Petrol engine started"', 'The message travels back through Car. Nothing has printed yet.'],
  ['Garage.main', 'println(car.start())', 'The caller prints the returned message once.'],
]

export function FixedCall() {
  const [step,seek]=useState(0)
  const [owner,code,detail]=calls[step]
  return <section className="sim garage-lab" aria-label="Follow the fixed engine call">
    <h4>Who chooses the engine?</h4>
    <div className="fixed-call" data-return={step>=3}>
      {['Garage','Car','PetrolEngine'].map((name,i)=><div key={name} data-active={owner.startsWith(name)}>
        {i>0&&<ArrowRight size={15}/>}<b>{name}</b>
      </div>)}
    </div>
    <div className="garage-trace" role="status">
      <code key={step}>{code}</code><span>{detail}</span>
      <strong>Console · {step===4?'Petrol engine started':'Waiting'}</strong>
    </div>
    <div className="sim-controls">
      <button className="button" disabled={!step} onClick={()=>seek(step-1)}>Back</button>
      <button className="button" disabled={step===4} onClick={()=>seek(step+1)}>Next call</button>
      <StepPlayback step={step} last={4} onStep={seek}/>
      <button className="button" onClick={()=>seek(0)}>Reset</button>
    </div>
  </section>
}

const faults=[
  ['Tool startup','Maven did not start','Check the JDK and wrapper before changing the POM.'],
  ['Project','Maven cannot read the POM','Check the working folder and the first XML error.'],
  ['Dependencies','A library did not resolve','Check the requested coordinates and repositories.'],
  ['Compile','The compiler stopped','Check the type name and compile classpath.'],
  ['Test or package','Main compiled but the build failed','Check test reports before looking for a new JAR.'],
  ['Launch','The build succeeded but Java cannot start','Compare the launch command and runtime classpath.'],
  ['Behavior','The program ran with the wrong result','Inspect the arguments and the first incorrect value.'],
]

export function Diagnosis() {
  const [stop,select]=useState(0)
  return <section className="sim garage-lab" aria-label="Locate a failure">
    <label className="garage-toolbar">First sign of failure
      <select value={stop} onChange={e=>select(Number(e.target.value))}>
        {faults.map(([,symptom],i)=><option key={symptom} value={i}>{symptom}</option>)}
      </select>
    </label>
    <ol className="failure-route">
      {faults.map(([phase],i)=><li key={phase} data-state={i<stop?'passed':i===stop?'failed':'pending'}>
        <button onClick={()=>select(i)} aria-pressed={stop===i}>
          {i<stop?<Check size={14}/>:<span>{i===stop?'×':i+1}</span>}{phase}
        </button>
      </li>)}
    </ol>
    <p role="status">{faults[stop][2]}</p>
    <button className="button" onClick={e=>{
      const target=e.currentTarget.closest('.article')?.querySelectorAll<HTMLDetailsElement>('details.technical-details')[stop]
      if(target) {
        target.open=true
        target.querySelector('summary')?.focus({preventScroll:true})
        target.scrollIntoView({block:'center'})
      }
    }}>Open checks for {faults[stop][0].toLowerCase()} <ArrowRight size={14}/></button>
  </section>
}
