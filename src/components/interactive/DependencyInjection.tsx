import { useState } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import './handbook-simulations.css'

const engines = {
  Petrol: { type: 'PetrolEngine', output: 'Petrol engine started' },
  Diesel: { type: 'DieselEngine', output: 'Diesel engine started' },
  Electric: { type: 'ElectricEngine', output: 'Electric engine started' },
}

const engineNames = Object.keys(engines) as Array<keyof typeof engines>

export default function DependencyInjection() {
  const [selected, setSelected] = useState<keyof typeof engines>('Petrol')
  const [output, setOutput] = useState('')
  const engine = engines[selected]

  return (
    <section className="sim" aria-label="Dependency injection simulator">
      <h4>Experiment with dependency injection</h4>
      <p>Select the <code>Engine</code> implementation that <code>Car</code> receives.</p>
      <div className="sim-controls" role="group" aria-label="Engine implementation">
        {engineNames.map((name) => (
          <button
            key={name}
            type="button"
            className={`button${name === selected ? ' selected' : ''}`}
            aria-pressed={name === selected}
            onClick={() => {
              setSelected(name)
              setOutput('')
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <figure className="di-figure">
        <figcaption className="di-node di-container">IoC container</figcaption>
        <div className="di-selection">
          <ArrowDown size={20} aria-hidden="true" />
          <div className="di-relation">
            <div className="di-node di-dependency"><code>{engine.type}</code><span>Selected dependency</span></div>
            <ArrowRight className="di-injection-arrow" size={20} aria-hidden="true" />
            <div className="di-node"><strong>Car</strong><code>Car(Engine engine)</code></div>
          </div>
        </div>
      </figure>
      <p>The container supplies <code>{engine.type}</code> to the constructor. The <code>Car</code> class remains unchanged.</p>
      <div className="sim-controls">
        <button type="button" className="button primary" onClick={() => setOutput(engine.output)}>Simulate starting the car</button>
        <button type="button" className="button" onClick={() => {
          setSelected('Petrol')
          setOutput('')
        }}>Reset</button>
      </div>
      <div className="console" role="status" aria-label="Console simulation">
        <strong>Console simulation</strong>
        <pre>{output || 'Ready to execute car.drive()'}</pre>
      </div>
    </section>
  )
}

const options = [
  { text: 'Spring always chooses PetrolEngine.', feedback: 'The implementation name alone does not make PetrolEngine the default candidate.' },
  { text: 'Spring may fail because multiple matching beans exist.', feedback: 'A single Engine parameter requires one resolvable candidate. If both match, Spring may fail to create Car. An explicit @Qualifier or one @Primary bean can resolve the selection.' },
  { text: 'Spring creates both engines inside Car.', feedback: 'The Spring container creates and resolves the dependency. The Car constructor accepts a single Engine.' },
  { text: 'Spring ignores the Car bean.', feedback: 'Car is itself a component. Spring attempts to instantiate it and satisfy its constructor.' },
]

export function DependencyKnowledgeCheck() {
  const [selection, setSelection] = useState<number>()
  const [submitted, setSubmitted] = useState<number>()

  return (
    <form className="sim" onSubmit={(event) => {
      event.preventDefault()
      setSubmitted(selection)
    }}>
      <fieldset className="di-question">
        <legend>What happens if Spring discovers both PetrolEngine and ElectricEngine beans, and neither is marked as primary or otherwise qualified?</legend>
        {options.map((option, index) => (
          <label key={option.text} className="di-option">
            <input
              name="di-knowledge-check"
              type="radio"
              value={index}
              checked={selection === index}
              onChange={() => {
                setSelection(index)
                setSubmitted(undefined)
              }}
            />
            {option.text}
          </label>
        ))}
      </fieldset>
      <button type="submit" className="button primary" disabled={selection === undefined}>Check answer</button>
      <div role="status">
        {submitted !== undefined && (
          <p><strong>{submitted === 1 ? 'Correct.' : 'Try again.'}</strong> <span>{options[submitted].feedback}</span> <small>Reconstructed answer and feedback.</small></p>
        )}
      </div>
    </form>
  )
}
