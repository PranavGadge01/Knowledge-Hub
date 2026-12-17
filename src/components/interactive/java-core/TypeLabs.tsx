import { useState } from 'react'
import { SimulationShell } from '../java-fundamentals/SimulationShell'
import { ObjectGraph } from '../java-oop/late/Graph'
import { Action, JavaSample, Metrics, ResetButton, Select, SimConsole } from './Controls'
import { elementTypes, listTypes, mayCopy, processScores, scoreInput, wildcardAllowed, wildcardOperations } from './text-model'

const ops = ['Object value = list.get(0);','Number value = list.get(0);','Integer value = list.get(0);',
  'list.add(Integer.valueOf(1));','list.add(Double.valueOf(1.5));','list.add(null);']
const wildcardReasons = [
  'Every list element is assignable to Object.',
  'The upper bound is Number only for the extends Number view and the exact List<Number> type.',
  'None of these declarations promises that every value can be read as Integer.',
  'Both an Integer consumer and an exact Number list accept Integer values.',
  'Only the exact List<Number> in this model accepts Double values.',
  'null can be assigned to every reference-type argument. An implementation can still reject null at runtime.',
]

function Wildcards() {
  const [list,setList] = useState<typeof listTypes[number]>('List<? extends Number>')
  const [operation,setOperation] = useState<typeof wildcardOperations[number]>('Read as Number')
  const index = wildcardOperations.indexOf(operation)
  const allowed = wildcardAllowed[index][listTypes.indexOf(list)]
  return <SimulationShell title="Wildcard type checker" instruction="Check whether an operation is legal for the declared list type.">
    <Select label="List reference type" value={list} options={listTypes} onChange={setList} />
    <Select label="Operation to perform" value={operation} options={wildcardOperations} onChange={setOperation} />
    <JavaSample>{list+' list = …;\n'+ops[index]}</JavaSample>
    <p role="status">{allowed ? 'Compile-time type check passes. ' : 'Compilation error. '}{wildcardReasons[index]}</p>
    <p className="sim-caption">Runtime mutability, null policies, list contents and index validity are separate concerns.</p>
  </SimulationShell>
}

function PECS() {
  const [source,setSource] = useState<typeof elementTypes[number]>('Integer')
  const [destination,setDestination] = useState<typeof elementTypes[number]>('Number')
  const ok = mayCopy(source,destination)
  return <SimulationShell title="PECS experiment" instruction="Choose source and destination element types for a generic copy operation.">
    <div className="java-oop-fields"><Select label="Source element type" value={source} options={elementTypes} onChange={setSource} />
      <Select label="Destination element type" value={destination} options={elementTypes} onChange={setDestination} /></div>
    <ObjectGraph description={ok ? 'Compatible producer-to-consumer flow' : 'Incompatible producer-to-consumer flow'}
      rows={[[{id:'source',title:'Producer',details:['List<'+source+'>']},{id:'dest',title:'Consumer',details:['List<'+destination+'>']}]]}
      edges={[{from:'source',to:'dest',style:ok?'reference':'invalid'}]} />
    <JavaSample>{'static <T> void copy(List<? extends T> source, List<? super T> destination) {\n    for (T value : source) destination.add(value);\n}\n\nList<'+source+'> source = …;\nList<'+destination+'> destination = …;\ncopy(source, destination);'}</JavaSample>
    <p role="status">{ok ? source+' is assignable to '+destination+'. A T satisfying both bounds can be inferred.'
      : 'Compilation error. '+source+' is not assignable to '+destination+', so the constraints cannot both be satisfied.'}</p>
  </SimulationShell>
}

const erasures = {
  'Unbounded T': ['', 'Object'],
  'T extends Number': [' extends Number', 'Number'],
  'T extends Comparable<T>': [' extends Comparable<T>', 'Comparable'],
  'T extends Number & Comparable<T>': [' extends Number & Comparable<T>', 'Number'],
} as const
type Erasure = keyof typeof erasures
function ErasureLab() {
  const [mode,setMode] = useState<Erasure>('Unbounded T')
  const [bound,erased] = erasures[mode]
  return <SimulationShell title="Type erasure explorer" instruction="Compare a generic declaration with a conceptual Java rendering of its erased member types.">
    <Select label="Generic declaration" value={mode} options={Object.keys(erasures) as Erasure[]} onChange={setMode} />
    <p>Generic source</p>
    <JavaSample>{'class Box<T'+bound+'> {\n    T value;\n    T get() { return value; }\n}'}</JavaSample>
    <p>Conceptual erased form</p>
    <JavaSample>{'class Box {\n    '+erased+' value;\n    '+erased+' get() { return value; }\n}'}</JavaSample>
    <Metrics rows={[[ 'Erased type',erased ]]} />
    <p className="sim-caption">The compiler emits class files and may insert casts and bridge methods. Generic declaration signatures can survive in class-file metadata.</p>
  </SimulationShell>
}

function ScoreApp() {
  const [input,setInput] = useState(scoreInput)
  const [inspected,setInspected] = useState('1')
  const [copyStatus,setCopyStatus] = useState('')
  const output = processScores(input)
  const selected = output.records.find(record => record.line === Number(inspected))
  return <SimulationShell title="ScoreApp — Virtual input laboratory" instruction="Enter one unquoted name,marks record per line. Blank lines are ignored.">
    <label className="java-oop-input">Student records
      <textarea className="java-core-textarea" value={input} maxLength={5000} onChange={event => {
        setInput(event.target.value);setCopyStatus('')
      }} />
    </label>
    <Metrics rows={[[ 'Accepted',output.accepted.length ],['Rejected',output.rejected.length],['Average',output.average ?? 'No valid scores']]} />
    <h4>Validated student records</h4>
    <div className="table-scroll" tabIndex={0} aria-label="Accepted records"><table>
      <thead><tr><th>Line</th><th>Name</th><th>Marks</th></tr></thead>
      <tbody>{output.accepted.map(record => <tr key={record.line}><td>{record.line}</td><td>{record.name}</td><td>{record.marks}</td></tr>)}</tbody>
    </table></div>
    {output.rejected.length>0 && <><h4>Rejected records</h4>
      <ul>{output.rejected.map(record => <li key={record.line}><code>{record.raw}</code> · {record.error}</li>)}</ul>
    </>}
    <ObjectGraph description={'Repository holds '+output.accepted.length+' typed StudentScore records'}
      rows={[[{id:'repo',title:'Repository<StudentScore>',kind:'type'}],[{id:'scores',title:'List<StudentScore>',details:[output.accepted.length+' records']}]]}
      edges={[{from:'repo',to:'scores',style:'composition'}]} />
    <SimConsole label="Generated report">{output.report}</SimConsole>
    <div className="sim-controls"><Action onClick={() => {
      navigator.clipboard.writeText(output.report).then(() => setCopyStatus('Report copied.'),() => setCopyStatus('Select the report text to copy it.'))
    }}>Copy report</Action>
    <ResetButton onClick={() => {setInput(scoreInput);setInspected('1');setCopyStatus('')}} /></div>
    <p role="status">{copyStatus}</p>
    <details><summary>Pipeline inspector</summary>
      {output.records.length ? <>
        <Select label="Inspect input line" value={selected ? inspected : String(output.records[0].line)}
          options={output.records.map(record => String(record.line))} onChange={setInspected} />
        {(() => {
          const record=selected ?? output.records[0]
          return <Metrics rows={[[ 'Raw text',record.raw ],['Split fields',JSON.stringify(record.fields)],
            ['Cleaned fields',JSON.stringify(record.cleaned)],['Parsed Integer',record.marks ?? 'No value'],['Validation',record.error || 'Accepted'],
            ['Typed StudentScore',record.error ? 'Not created' : record.name+' · '+record.marks],
            ['Repository insertion',record.error ? 'Skipped' : 'Stored'],['Report generation',record.error ? 'Excluded' : 'Included']]} />
        })()}
      </> : <p>Enter a nonblank line to inspect it.</p>}
    </details>
    <p className="sim-caption">The browser accepts simplified ASCII integers and displays an empty-result message. The original Java report throws when given no valid scores. This exercise uses simple comma-separated fields.</p>
  </SimulationShell>
}

export const typeLabs = { wildcards:Wildcards, pecs:PECS, erasure:ErasureLab, 'score-app':ScoreApp }
