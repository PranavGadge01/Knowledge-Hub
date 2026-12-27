import { useState } from 'react'
import { SimulationShell } from '../java-fundamentals/SimulationShell'
import { ObjectGraph } from '../java-oop/late/Graph'
import { Action, Choices, Input, JavaSample, Metrics, ReferencePair, ResetButton, Select, Slider } from './Controls'
import { builderCapacity, concatCost, parseJavaInt, reverseBuilder, unicodeInfo } from './text-model'

const initialString = 'Java'
const suffix = ' Programming'
function Immutability() {
  const [assigned,setAssigned] = useState(false)
  const [operation,setOperation] = useState('')
  return <SimulationShell title="String immutability experiment" instruction="Call concat with or without using the returned value.">
    <JavaSample>{'String a = "Java";\nString b = a;'+(operation ? '\n'+operation : '')}</JavaSample>
    <ReferencePair left="a" right="b" target={assigned ? 'String #2' : 'String #1'} separate={assigned ? 'String #1' : undefined} />
    <Metrics rows={[[ 'Value of a',initialString+(assigned ? suffix : '') ],['Value of b',initialString]]} />
    <div className="sim-controls">
      <Action disabled={assigned} onClick={() => setOperation('a.concat(" Programming");')}>Call concat and ignore result</Action>
      <Action disabled={assigned} onClick={() => {setAssigned(true);setOperation('a = a.concat(" Programming");')}}>Assign concat result to a</Action>
      <ResetButton onClick={() => {setAssigned(false);setOperation('')}} />
    </div>
  </SimulationShell>
}

const literal = 'String a = "Java";\n'
const identities = {
  'Same literal': [literal+'String b = "Java";',true],
  'Explicit new String()': [literal+'String b = new String("Java");',false],
  'Intern a separate String': [literal+'String b = new String("Java").intern();',true],
  'Compile-time concatenation': [literal+'String b = "Ja" + "va";',true],
  'Runtime concatenation': [literal+'String part = "Ja";\nString b = part + "va";',false],
  'Compile-time constant variable': [literal+'final String part = "Ja";\nString b = part + "va";',true],
} as const
type Identity = keyof typeof identities
function IdentityLab() {
  const [mode,setMode] = useState<Identity>('Same literal')
  const [code,sharing] = identities[mode]
  return <SimulationShell title="String identity laboratory" instruction="Compare reference identity and UTF-16 contents. All of these examples produce the same text.">
    <Select label="Creation scenario" options={Object.keys(identities) as Identity[]} value={mode} onChange={setMode} />
    <JavaSample>{code}</JavaSample>
    <ReferencePair left="a" right="b" target="Interned String #1" separate={sharing ? undefined : 'Separate String #2'} details='"Java"' />
    <Metrics rows={[[ 'a == b',String(sharing) ],['a.equals(b)','true']]} />
  </SimulationShell>
}

function Substring() {
  const [value,setValue] = useState('Java Programming')
  const [start,setStart] = useState(0)
  const [end,setEnd] = useState(4)
  const valid = start<=end && end<=value.length
  return <SimulationShell title="Substring explorer" instruction="Java indexes UTF-16 code units. The beginning is inclusive and the end is exclusive.">
    <Input label="Source text" value={value} maxLength={48} onChange={text => {setValue(text);setStart(Math.min(start,text.length));setEnd(Math.min(end,text.length))}} />
    <Slider label="Begin index — inclusive" value={start} min={0} max={value.length} onChange={setStart} />
    <Slider label="End index — exclusive" value={end} min={0} max={value.length} onChange={setEnd} />
    <ul className="java-core-slots" aria-label="Indexed UTF-16 units">{value.split('').map((unit,i) =>
      <li key={i} data-active={valid && i>=start && i<end}>{i}: {/[\ud800-\udfff]/.test(unit) ? '0x'+unit.charCodeAt(0).toString(16).toUpperCase() : JSON.stringify(unit)}</li>)}</ul>
    <JavaSample>{'text.substring('+start+', '+end+')'}</JavaSample>
    <Metrics rows={valid ? [[ 'Returned String',JSON.stringify(value.slice(start,end)) ],['Length',end-start]] : [[ 'Result','StringIndexOutOfBoundsException' ]]} />
  </SimulationShell>
}

function Concatenation() {
  const [count,setCount] = useState(1000)
  const cost = concatCost(count)
  return <SimulationShell title="Concatenation cost model" instruction="Append one UTF-16 code unit per iteration in each model.">
    <Slider label="Number of single-character appends" min={0} max={10000} value={count} onChange={setCount} />
    <Metrics rows={[[ 'Immutable concatenation · cumulative result lengths',cost.toLocaleString('en-US') ],
      ['Newly appended builder units',count.toLocaleString('en-US')]]} />
    <div className="java-core-capacity" aria-hidden="true"><span data-segment={1} style={{width:cost ? '100%' : '0'}} /></div>
    <div className="java-core-capacity" aria-hidden="true"><span data-segment={0} style={{width:(cost ? count/cost*100 : 0)+'%'}} /></div>
    <p className="sim-caption">Theoretical unit counts. Buffer growth, encoding, compilation and optimization affect real performance.</p>
  </SimulationShell>
}

function Builder() {
  const [value,setValue] = useState('Java')
  const [addition,setAddition] = useState('Rocks')
  const [capacity,setCapacity] = useState(16)
  const preview = Array.from({length:Math.min(capacity,48)},(_,i) => value[i] ? String(value.charCodeAt(i).toString(16)).toUpperCase() : '')
  return <SimulationShell title="StringBuilder laboratory" instruction="Edit a modeled builder and observe length, capacity and UTF-16 storage.">
    <Metrics rows={[[ 'Contents',JSON.stringify(value) ],['Length',value.length],['Modeled capacity',capacity]]} />
    <div className="builder-storage">
      <div className="builder-gauge" role="meter" aria-label="UTF-16 units in use" aria-valuemin={0} aria-valuemax={capacity} aria-valuenow={value.length}>
        <div style={{width:100*value.length/capacity+'%'}}/>
      </div>
      <div className="builder-summary"><span>{value.length} used</span><span>{capacity-value.length} free</span></div>
      <ol className="builder-units" aria-label="UTF-16 storage in hexadecimal" start={0}>
        {preview.map((hex,i)=><li key={i} data-used={!!hex} title={'Index '+i}>
          <small>{i}</small><b key={hex} aria-label={hex||'Unused'}>{hex||'·'}</b>
        </li>)}
      </ol>
    </div>
    <p className="sim-caption">The first 48 slots are shown in hexadecimal. Reverse preserves valid surrogate pairs. Delete removes exactly one UTF-16 unit.</p>
    <Input label="Text to append" value={addition} onChange={setAddition} />
    <div className="sim-controls">
      <Action disabled={!addition || value.length+addition.length>256} onClick={() => {
        setCapacity(builderCapacity(capacity,value.length+addition.length));setValue(value+addition)
      }}>Append</Action>
      <Action onClick={() => setValue(reverseBuilder(value))}>Reverse</Action>
      <Action disabled={!value} onClick={() => setValue(value.slice(0,-1))}>Delete last unit</Action>
      <Action onClick={() => setValue('')}>Clear</Action>
      <ResetButton onClick={() => {setValue('Java');setAddition('Rocks');setCapacity(16)}} />
    </div>
    <p className="sim-caption">This lab caps contents at 256 UTF-16 units.</p>
  </SimulationShell>
}

const unicodePresets = ['Java','मराठी','नमस्ते','A😀','é','é','👨‍👩‍👧']
const hex = (value:number) => value.toString(16).toUpperCase().padStart(4,'0')
function UnicodeLab() {
  const [value,setValue] = useState('A😀')
  const info = unicodeInfo(value)
  return <SimulationShell title="Unicode inspector" instruction="Compare UTF-16 units, Unicode code points, UTF-8 bytes and browser grapheme segmentation.">
    <Input label="Text to inspect" value={value} maxLength={96} onChange={setValue} />
    <div className="sim-controls">{unicodePresets.map(preset => <Action key={preset} onClick={() => setValue(preset)}>
      {preset === 'é' ? 'é (NFC)' : preset === 'é' ? 'é (decomposed)' : preset}
    </Action>)}</div>
    <Metrics rows={[[ 'UTF-16 units',info.utf16 ],['Code points',info.points.length],
      ['UTF-8 bytes',info.utf8 ?? 'Input has an unpaired surrogate'],['Grapheme clusters',info.graphemes ?? 'Unavailable in this browser']]} />
    <div className="table-scroll" tabIndex={0} aria-label="Unicode code points"><table>
      <thead><tr><th>Character</th><th>Code point</th><th>UTF-16 units (hex)</th></tr></thead>
      <tbody>{info.points.map(({character,point,units},i) =>
        <tr key={i}><td>{character}</td><td>U+{hex(point)}</td><td>{units.map(hex).join(' ')}</td></tr>)}</tbody>
    </table></div>
    <p className="sim-caption">Java char represents one UTF-16 unit. UTF-8 byte counts here require well-formed Unicode.</p>
  </SimulationShell>
}

const patterns = {
  'Roll number':'[0-9]+',
  'Course code':'[A-Z]{2,4}[0-9]{3}',
  'Simple name':"[A-Za-z][A-Za-z '-]*",
  'Phone number':'[0-9]{10}',
} as const
type Validation = keyof typeof patterns
function ValidationLab() {
  const [type,setType] = useState<Validation>('Roll number')
  const [input,setInput] = useState('101')
  const pattern = patterns[type]
  const valid = new RegExp('^(?:'+pattern+')(?![\\s\\S])').test(input)
  return <SimulationShell title="Input validation lab" instruction="Test the entire input against a predefined format, as with String.matches().">
    <Select label="Validation pattern" options={Object.keys(patterns) as Validation[]} value={type} onChange={setType} />
    <Input label="Text to validate" value={input} onChange={setInput} />
    <JavaSample>{JSON.stringify(input)+'.matches('+JSON.stringify(pattern)+')'}</JavaSample>
    <p role="status">{valid ? 'Pattern matches the entire input.' : 'Pattern rejects this input.'}</p>
    <p className="sim-caption">The name pattern covers an ASCII practice subset. Real names can contain many other Unicode characters, and matching a phone format cannot verify ownership.</p>
  </SimulationShell>
}

const radices = { Binary:2, Octal:8, Decimal:10, Hexadecimal:16 } as const
type Radix = keyof typeof radices
function ParseIntLab() {
  const [input,setInput] = useState('123')
  const [format,setFormat] = useState<Radix>('Decimal')
  const radix = radices[format]
  const result = parseJavaInt(input,radix)
  return <SimulationShell title="Integer parsing laboratory" instruction="Parse a complete signed ASCII integer within the Java int range.">
    <Input label="Input String" value={input} onChange={setInput} maxLength={48} />
    <Choices label="Radix" value={format} onChange={setFormat} options={Object.keys(radices).map(key => [key as Radix,key])} />
    <JavaSample>{'Integer.parseInt('+JSON.stringify(input)+', '+radix+')'}</JavaSample>
    <Metrics rows={[[ 'Result',result ?? 'NumberFormatException' ]]} />
    <p className="sim-caption">This lab uses ASCII digits and letters. Java can also accept applicable Unicode digits through Character.digit.</p>
  </SimulationShell>
}

function IntegerCache() {
  const [input,setInput] = useState('127')
  const value = parseJavaInt(input,10)
  const cached = value !== null && value>=-128 && value<=127
  return <SimulationShell title="Integer cache visualizer" instruction="Compare identity and value equality under the typical default Integer cache model.">
    <Input label="Integer value" value={input} maxLength={11} onChange={setInput} />
    <div className="sim-controls">{[-129,-128,0,100,127,128,200].map(preset =>
      <Action key={preset} onClick={() => setInput(String(preset))}>{preset}</Action>)}</div>
    {value===null ? <p role="status">Enter a signed 32-bit integer.</p> : <>
      <JavaSample>{'Integer a = '+value+';\nInteger b = '+value+';'}</JavaSample>
      <ReferencePair left="a" right="b" target={cached ? 'Cached Integer' : 'Integer #1'} separate={cached ? undefined : 'Integer #2'} details={String(value)} />
      <Metrics rows={[[ 'a == b',String(cached) ],['a.equals(b)','true']]} />
      <p className="sim-caption">{cached ? 'Within the guaranteed cache range.' : 'Typical default-cache result. Implementations may cache more values.'}</p>
    </>}
  </SimulationShell>
}

const nullableOperations = ['Automatic unboxing','Explicit intValue()','Null check with default','Preserve nullable Integer'] as const
function Nullable() {
  const [value,setValue] = useState('null')
  const [mode,setMode] = useState<typeof nullableOperations[number]>('Automatic unboxing')
  const index = nullableOperations.indexOf(mode)
  const code = ['int result = marks;','int result = marks.intValue();',
    'int result = marks == null ? 0 : marks;','Integer result = marks;'][index]
  const result = value === 'null' ? ['NullPointerException','NullPointerException','0','null'][index] : value
  return <SimulationShell title="Nullable wrapper experiment" instruction="Compare unboxing, a deliberate default, and preserving a nullable reference.">
    <Choices label="Input wrapper value" value={value} options={[[ 'null','null' ],['0','0'],['85','85']]} onChange={setValue} />
    <Select label="Operation" options={nullableOperations} value={mode} onChange={setMode} />
    <JavaSample>{'Integer marks = '+value+';\n'+code}</JavaSample>
    <Metrics rows={[[ 'Result',result ]]} />
    <p className="sim-caption">A null reference has no intValue(). The conditional default applies only when the code explicitly checks for null.</p>
  </SimulationShell>
}

const boxTypes = ['String','Integer','Double'] as const
function GenericBox() {
  const [box,setBox] = useState<typeof boxTypes[number]>('String')
  const [inputType,setInputType] = useState<typeof boxTypes[number]>('String')
  const [value,setValue] = useState('Java')
  const validInput = inputType==='String' || (inputType==='Integer' ? parseJavaInt(value,10)!==null
    : /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(value) && Number.isFinite(Number(value)))
  const compatible = box===inputType
  const literal = inputType==='String' ? JSON.stringify(value)
    : inputType==='Double' && validInput ? String(Number(value))+'d'
      : inputType==='Integer' && validInput ? String(parseJavaInt(value,10)) : value
  return <SimulationShell title="Interactive generic Box" instruction="Choose the Box type and supply a String, int or double value.">
    <Select label="Generic type parameter" options={boxTypes} value={box} onChange={setBox} />
    <Select label="Type of supplied value" options={boxTypes} value={inputType} onChange={setInputType} />
    <Input label="Value" value={value} onChange={setValue} />
    <ObjectGraph description={compatible ? 'Matching input and Box types' : 'Input type does not match the Box'}
      rows={[[{id:'value',title:inputType},{id:'box',title:'Box<'+box+'>'}]]}
      edges={[{from:'value',to:'box',style:compatible?'reference':'invalid'}]} />
    <JavaSample>{'Box<'+box+'> box = new Box<>();\nbox.set('+literal+');'}</JavaSample>
    <p role="status">{!validInput ? 'Enter a valid value of the selected input type.'
      : compatible ? 'Compatible. The box contains '+literal+'.' : 'Compilation error. The declared Box type does not accept this argument.'}</p>
  </SimulationShell>
}

export const stringLabs = {
  immutability:Immutability, 'string-identity':IdentityLab, substring:Substring, concatenation:Concatenation,
  builder:Builder, unicode:UnicodeLab, validation:ValidationLab, 'parse-int':ParseIntLab,
  'integer-cache':IntegerCache, nullable:Nullable, 'generic-box':GenericBox,
}
