import { TraceCode } from './TraceCode'
import { FrameStack } from '../java-core/FrameStack'
import { useMemo, useState, type ReactElement } from 'react'
import { Action, JavaSample, Metrics, ResetButton, Select, SimConsole, Slider, SimulationShell, StepControls, TextField } from './controls'
import { analyzeStudentFile, estimateFile, javaIntDivide, normalizeUnixPath, simulateByteReads } from './models'

const exceptions = [
  { name:'Division by zero', expression:'10 / 0', type:'ArithmeticException', parent:'RuntimeException → Exception', checked:false, reason:'Integer division by zero is an unchecked runtime failure.' },
  { name:'Invalid integer text', expression:'Integer.parseInt("x")', type:'NumberFormatException', parent:'IllegalArgumentException → RuntimeException', checked:false, reason:'The text cannot be represented by the requested integer syntax.' },
  { name:'Null dereference', expression:'value.length()', type:'NullPointerException', parent:'RuntimeException → Exception', checked:false, reason:'The receiver reference is null.' },
  { name:'Missing file', expression:'Files.readString(path)', type:'NoSuchFileException', parent:'IOException → Exception', checked:true, reason:'The file operation declares an I/O failure that callers must catch or declare.' },
  { name:'Array index outside bounds', expression:'items[items.length]', type:'ArrayIndexOutOfBoundsException', parent:'IndexOutOfBoundsException → RuntimeException', checked:false, reason:'The index is equal to the array length, which is not a valid element index.' },
  { name:'Exhausted heap', expression:'new byte[largeSize]', type:'OutOfMemoryError', parent:'VirtualMachineError → Error', checked:false, reason:'This is an Error, not an Exception; application code should not treat recovery as reliable.' },
] as const
function ExceptionClassifier() {
  const [name,setName]=useState<string>(exceptions[0].name)
  const item=exceptions.find(x=>x.name===name)??exceptions[0]
  return <SimulationShell title="Exception classifier" instruction="Choose a Java failure and inspect its type, hierarchy and catch-or-declare rule.">
    <Select label="Failure scenario" value={item.name} options={exceptions.map(x=>x.name)} onChange={setName}/>
    <JavaSample>{item.expression}</JavaSample>
    <Metrics rows={[[ 'Failure type',item.type ],['Hierarchy',item.parent],['Category',item.checked?'Checked exception':'Unchecked'],['Catch or declare',item.checked?'Required by the compiler':'Not required']]} />
    <p role="status">{item.reason}</p>
  </SimulationShell>
}
function TryCatchExecution() {
  const [divisor,setDivisor]=useState(2);const [step,setStep]=useState(0)
  const result=javaIntDivide(10,divisor)
  const events=['Enter try block',result.error?'10 / divisor throws ArithmeticException':`10 / ${divisor} evaluates to ${result.value}`,...(result.error?['Skip remaining try statements','Run matching catch block']:['Print result','Run remaining try statements']),'Continue after try/catch']
  const active=(result.error ? [0,1,3,4,6] : [0,1,1,2,6])[step]
  const output:string[]=[]
  if(result.error){
    if(step>=3) output.push('caught')
  }else{
    if(step>=2) output.push(String(result.value))
    if(step>=3) output.push('after division')
  }
  if(step===4) output.push('continue')
  return <SimulationShell title="Try-catch execution lab" instruction="Set the divisor and step through normal or exceptional integer division.">
    <Slider label="Divisor" value={divisor} min={-10} max={10} onChange={value=>{setDivisor(value);setStep(0)}}/>
    <TraceCode label="Control through try and catch" current={active}
      skipped={result.error && step>=2 ? [2] : !result.error && step>=4 ? [3,4] : []}
      lines={['try {','  System.out.println(10 / '+divisor+');','  System.out.println("after division");',
        '} catch (ArithmeticException ex) {','  System.out.println("caught");','}','System.out.println("continue");']}/>
    <p role="status">{events[step]}</p>
    <StepControls step={step} last={events.length-1} onStep={setStep} runAll/>
    <SimConsole>{output.join('\n')||'No output yet'}</SimConsole>
    <details><summary>Execution trace</summary><ol className="jn-list">{events.map((event,i)=>
      <li key={i} aria-current={i===step?'step':undefined}>{i<step?'✓ ':''}{event}</li>)}</ol></details>
  </SimulationShell>
}
function StackUnwinding() {
  const [step,setStep]=useState(0)
  const frames=['main()','methodA()','methodB()','methodC()']
  const events=['main enters methodA','methodA prints A starts and calls methodB','methodB prints B starts and calls methodC','methodC prints C starts','10 / 0 throws ArithmeticException in methodC','methodC frame unwinds','methodB frame unwinds','methodA frame unwinds','main catches the exception','program continues']
  const logs=['A starts','B starts','C starts','Exception caught in main','Program continues']
  const live=frames.slice(0,[2,3,4,4,4,3,2,1,1,1][step])
  return <SimulationShell title="Exception stack unwinding" instruction="Follow an exception from methodC through the four method frames until main handles it.">
    <FrameStack frames={live.map((name,i)=>name+' · '+(i===0?'catches ArithmeticException':i===3?'divisor = 0':'no matching handler'))}/>
    <ol className="java-core-frames">{frames.map(frame=><li key={frame} data-active={live.includes(frame)}>{frame} {live.includes(frame)?'· frame active':step>=5&&frame!=='main()'?'· unwound':'· not yet entered'}</li>)}</ol>
    <p role="status">Step {step+1} of {events.length} · {events[step]}</p>
    <StepControls step={step} last={events.length-1} onStep={setStep} runAll/>
    <SimConsole>{logs.slice(0,[0,1,2,3,3,3,3,3,4,5][step]).join('\n')||'No output yet'}</SimConsole>
  </SimulationShell>
}
function ResourceFailures() {
  const [processing,setProcessing]=useState(false),[closeB,setCloseB]=useState(false),[closeA,setCloseA]=useState(false)
  const errors:string[]=[];let primary=''
  if(processing)primary='ProcessingException'
  if(closeB){if(!primary)primary='CloseException(B)';else errors.push('CloseException(B)')}
  if(closeA){if(!primary)primary='CloseException(A)';else errors.push('CloseException(A)')}
  const output=['Initialize A','Initialize B',...(processing?['Processing fails']:['Processing completes']),'Close B'+(closeB?' throws':' succeeds'),'Close A'+(closeA?' throws':' succeeds'),...(primary?['Primary: '+primary]:['Normal completion']),...errors.map(error=>'Suppressed: '+error)]
  return <SimulationShell title="Try-with-resources failure model" instruction="Combine a processing failure with independent close failures; resources always close in reverse order.">
    <div className="jn-grid"><label><input type="checkbox" checked={processing} onChange={e=>setProcessing(e.target.checked)}/> Processing fails</label><label><input type="checkbox" checked={closeB} onChange={e=>setCloseB(e.target.checked)}/> Resource B close fails</label><label><input type="checkbox" checked={closeA} onChange={e=>setCloseA(e.target.checked)}/> Resource A close fails</label></div>
    <ol className="jn-list">{output.map((x,i)=><li key={i}>{x}</li>)}</ol>
    <Metrics rows={[[ 'Initialization order','A → B'],['Closing order','B → A'],['Primary exception',primary||'None'],['Suppressed exceptions',errors.join(', ')||'None']]} />
    <p className="sim-caption">When there is no processing exception, the first close failure is primary. Later close failures are suppressed.</p>
  </SimulationShell>
}
const pathPresets=['data/./notes.txt','data/reports/../notes.txt','data/../../notes.txt','/home/student/../notes.txt']
function PathNormalization() {
  const [path,setPath]=useState(pathPresets[1])
  return <SimulationShell title="Lexical Path normalizer" instruction="Normalize path segments without consulting the computer's filesystem.">
    <label className="jn-field">Path<input value={path} maxLength={160} onChange={e=>setPath(e.target.value)}/></label>
    <div className="sim-controls">{pathPresets.map(p=><Action key={p} onClick={()=>setPath(p)}>{p}</Action>)}</div>
    <JavaSample>{path+'\n.normalize()\n= '+normalizeUnixPath(path)}</JavaSample>
    <p role="status">Normalized path: <code>{normalizeUnixPath(path)}</code></p>
    <p className="sim-caption">This is a Unix-style lexical model. Filesystem roots, symbolic links and platform-specific path rules require filesystem-aware APIs.</p>
  </SimulationShell>
}
function VirtualFileEditor() {
  const [exists,setExists]=useState(true),[content,setContent]=useState('First line'),[draft,setDraft]=useState('A new line'),[last,setLast]=useState('Ready')
  function requireFile(action:()=>void){if(!exists){setLast('NoSuchFileException: notes.txt');return}action()}
  return <SimulationShell title="Virtual file editor" instruction="Exercise file operations against an in-memory notes.txt model only.">
    <label className="jn-field">Text to write<textarea className="jn-textarea" value={draft} maxLength={1000} onChange={e=>setDraft(e.target.value)}/></label>
    <p>File: <strong>{exists?'notes.txt · exists':'notes.txt · missing'}</strong></p>
    <div className="sim-controls"><Action onClick={()=>{setExists(true);setContent(draft);setLast('Overwrote or created notes.txt')}}>Overwrite</Action><Action onClick={()=>{setExists(true);setContent(old=>old?old+'\n'+draft:draft);setLast('Appended to notes.txt')}}>Append</Action><Action onClick={()=>{if(exists)setLast('FileAlreadyExistsException');else{setExists(true);setContent('');setLast('Created notes.txt')}}}>Create new file</Action><Action onClick={()=>requireFile(()=>{setExists(false);setContent('');setLast('Deleted notes.txt')})}>Delete</Action><ResetButton onClick={()=>{setExists(true);setContent('First line');setDraft('A new line');setLast('Ready')}}/></div>
    <div className="jn-stage"><strong>Virtual contents</strong><pre className="jn-console">{exists?content:'(no file)'}</pre></div><p role="status">Last operation: {last}</p>
  </SimulationShell>
}
function ByteCopying() {
  const [capacity,setCapacity]=useState(8),[step,setStep]=useState(0);const source='HELLO WORLD';const chunks=simulateByteReads(source,capacity)
  const bytes=step===0?[]:chunks[step-1]??[];const copiedChunks=chunks.slice(0,Math.min(step,chunks.length));const output=copiedChunks.flat().map(byte=>String.fromCharCode(byte)).join('')
  const eof=step>chunks.length;const bytesRead=step===0?'—':eof?-1:bytes.length
  return <SimulationShell title="Buffered byte copy" instruction="Read at most one buffer at a time; only bytesRead bytes from the latest read are copied.">
    <Select label="Buffer capacity" value={String(capacity)} options={['2','4','8']} onChange={value=>{setCapacity(Number(value));setStep(0)}}/>
    <Metrics rows={[[ 'Source position',Math.min(step*capacity,source.length)],['Buffer contents',eof?'(EOF)':bytes.length?bytes.map(x=>String.fromCharCode(x)).join(''):'(not read)'],['bytesRead',bytesRead],['Copied bytes',output.length],['EOF',eof?'true':'false']]} />
    <div className="sim-controls"><Action onClick={()=>setStep(current=>Math.max(0,current-1))} disabled={step===0}>Back</Action><Action onClick={()=>setStep(current=>Math.min(chunks.length+1,current+1))} disabled={eof}>Read and write</Action><ResetButton onClick={()=>setStep(0)}/></div>
    <SimConsole label="Copied output">{output||'(empty)'}</SimConsole>
  </SimulationShell>
}
function OutputBuffer() {
  const [pending,setPending]=useState(''),[delivered,setDelivered]=useState(''),[draft,setDraft]=useState('Hello'),[closed,setClosed]=useState(false),[status,setStatus]=useState('Open')
  return <SimulationShell title="Buffered writer" instruction="Model a 16-character buffer. Flush sends pending characters downstream; close flushes and prevents later writes.">
    <TextField label="Text to write" value={draft} onChange={setDraft}/><Metrics rows={[[ 'Pending units',pending.length],['Delivered units',delivered.length],['Buffer capacity',16],['State',closed?'Closed':'Open']]} />
    <div className="sim-controls"><Action onClick={()=>{if(closed){setStatus('IOException: stream is closed');return}if(pending.length+draft.length>16){setStatus('Buffer full; flush before writing');return}setPending(p=>p+draft);setStatus('write() added characters to the buffer')}}>write()</Action><Action onClick={()=>{if(closed){setStatus('IOException: stream is closed');return}setDelivered(d=>d+pending);setPending('');setStatus('flush() delivered characters to the downstream stream')}}>flush()</Action><Action onClick={()=>{setDelivered(d=>d+pending);setPending('');setClosed(true);setStatus('close() flushed and closed the writer')}} disabled={closed}>close()</Action><ResetButton onClick={()=>{setPending('');setDelivered('');setClosed(false);setStatus('Open')}}/></div>
    <p role="status">{status}</p><p className="sim-caption">Downstream delivery is distinct from durable disk persistence.</p>
  </SimulationShell>
}
type BufferState={bytes:(number|null)[];position:number;limit:number;mode:'write'|'read'}
function ByteBufferLab() {
  const initial:BufferState={bytes:Array(8).fill(null),position:0,limit:8,mode:'write'};const [state,setState]=useState(initial);const [op,setOp]=useState('allocate(8)')
  function put(){if(state.mode!=='write'||state.position>=state.limit){setOp('BufferOverflowException or read-mode put');return}const bytes=[...state.bytes];bytes[state.position]=state.position+1;setState({...state,bytes,position:state.position+1});setOp('put(byte)')}
  function flip(){setState({...state,limit:state.position,position:0,mode:'read'});setOp('flip(): position=0, limit=old position')}
  function get(){if(state.mode!=='read'||state.position>=state.limit){setOp('BufferUnderflowException or write-mode get');return}setOp('get() → '+state.bytes[state.position]);setState({...state,position:state.position+1})}
  function clear(){setState({...state,position:0,limit:8,mode:'write'});setOp('clear(): bytes are retained, state is reset')}
  function compact(){if(state.mode!=='read'){setOp('compact() requires read mode');return}const remaining=state.bytes.slice(state.position,state.limit);const bytes=[...remaining,...Array(8-remaining.length).fill(null)];setState({bytes,position:remaining.length,limit:8,mode:'write'});setOp('compact(): remaining bytes moved to the beginning')}
  return <SimulationShell title="ByteBuffer state explorer" instruction="Use put, flip, get, compact and clear to follow position, limit, remaining and retained storage.">
    <ul className="jn-cells">{state.bytes.map((b,i)=><li key={i} aria-current={i===state.position?'step':undefined}>{b??'·'}<small>{i}</small></li>)}</ul>
    <Metrics rows={[[ 'Capacity',8],['Position',state.position],['Limit',state.limit],['Remaining',state.limit-state.position],['Mode',state.mode],['Current operation',op]]}/>
    <div className="sim-controls"><Action onClick={put}>put(byte)</Action><Action onClick={flip}>flip()</Action><Action onClick={get}>get()</Action><Action onClick={compact}>compact()</Action><Action onClick={clear}>clear()</Action><ResetButton onClick={()=>{setState(initial);setOp('allocate(8)')}}/></div>
  </SimulationShell>
}
function SerializationFields() {
  const [transientToken,setToken]=useState(true),[transientMarks,setMarks]=useState(false)
  const fields=[{name:'name',value:'Amit',transient:false,ref:true},{name:'marks',value:'85',transient:transientMarks,ref:false},{name:'demoToken',value:'TK-42',transient:transientToken,ref:true},{name:'college (static)',value:'Central College',transient:false,ref:true}]
  return <SimulationShell title="Serialization field explorer" instruction="Toggle transient fields and distinguish instance data from static class state.">
    <div className="jn-grid"><label><input type="checkbox" checked={transientToken} onChange={e=>setToken(e.target.checked)}/> demoToken is transient</label><label><input type="checkbox" checked={transientMarks} onChange={e=>setMarks(e.target.checked)}/> marks is transient</label></div>
    <div className="table-scroll" tabIndex={0}><table><thead><tr><th>Field</th><th>Written?</th><th>Restored value</th></tr></thead><tbody>{fields.map(f=><tr key={f.name}><td>{f.name}</td><td>{f.name.includes('static')?'No — static':f.transient?'No — transient':'Yes'}</td><td>{f.name.includes('static')?'Current class value':f.transient?(f.ref?'null':'0'):f.value}</td></tr>)}</tbody></table></div>
    <p className="sim-caption">This models default field restoration, not custom serialization hooks. Never deserialize untrusted bytes.</p>
  </SimulationShell>
}
function FileMemoryEstimator() {
  const [buffer,setBuffer]=useState(8);const result=estimateFile(100,buffer)
  return <SimulationShell title="Streaming memory estimator" instruction="Compare the payload size with a reusable binary buffer using KiB and MiB units.">
    <Select label="Buffer size" value={String(buffer)} options={['4','8','64']} onChange={value=>setBuffer(Number(value))}/>
    <Metrics rows={[[ 'Whole-file payload','100 MiB'],['Reusable buffer',buffer+' KiB'],['Ideal full-buffer chunks',result.fullChunks.toLocaleString()],['Payload ratio',result.ratio.toLocaleString()+'×'],['Partial final chunk',result.partialBytes+' bytes']]} />
    <p className="sim-caption">At 8 KiB, 100 MiB contains exactly 12,800 full chunks. Actual read counts can be higher; this is a payload comparison, not measured process memory.</p>
  </SimulationShell>
}
const sampleStudents='Amit,85\nNeha,90\nRahul,76\nBad,xyz\nMissing,'
function StudentFileApp() {
  const [input,setInput]=useState(sampleStudents),[failure,setFailure]=useState('None'),[ran,setRan]=useState(false),[copied,setCopied]=useState('')
  const model=useMemo(()=>analyzeStudentFile(input),[input])
  const fatal=failure!=='None'&&ran
  const report=fatal?'Report not published — simulated '+failure+' failure':model.report
  const logs=ran?(fatal?['Read input','Validate rows','Fatal '+failure,'Abort publication']:['Read students.txt','Validate each line',`Accepted ${model.accepted.length} · rejected ${model.rejected.length}`,'Write temporary report','Publish report atomically']):['Ready to process students.txt']
  return <SimulationShell title="StudentFileApp · isolated project dashboard" instruction="Edit a virtual students.txt file, inspect validation and simulate report publication. No host paths are accessed.">
    <label className="jn-field">Virtual students.txt<textarea className="jn-textarea" value={input} maxLength={5000} onChange={e=>{setInput(e.target.value);setRan(false);setCopied('')}}/></label>
    <Select label="Simulated filesystem outcome" value={failure} options={['None','Read failure','Temporary write failure','Publish failure']} onChange={setFailure}/>
    <Metrics rows={[[ 'Accepted',model.accepted.length],['Rejected',model.rejected.length],['Average',model.average??'N/A'],['Temporary report',ran&&!fatal?'Ready':'Not created'],['Published report',ran&&!fatal?'Yes':'No']]} />
    {model.rows.filter(row=>row.error).map(row=><p key={row.line} role="status">Line {row.line}: {row.raw} · {row.error}</p>)}
    <div className="sim-controls"><Action onClick={()=>{setRan(true);setCopied('')}}>Run StudentFileApp</Action><Action onClick={()=>{navigator.clipboard.writeText(report).then(()=>setCopied('Report copied.'),()=>setCopied('Select report text to copy.'))}} disabled={!ran||fatal}>Copy report</Action><ResetButton onClick={()=>{setInput(sampleStudents);setFailure('None');setRan(false);setCopied('')}}/></div>
    <SimConsole label="Report state">{ran?report:'Run the project to create a report.'}</SimConsole><p role="status">{copied}</p><SimConsole label="Processing pipeline">{logs.join('\n')}</SimConsole>
    <p className="sim-caption">The browser project is a bounded virtual filesystem model. File reads, writes, temporary publication, and failures are simulated; no arbitrary file path is accessible.</p>
  </SimulationShell>
}
const registry:Record<string,()=>ReactElement>={'exception-classifier':ExceptionClassifier,'try-catch-execution':TryCatchExecution,'stack-unwinding':StackUnwinding,'resource-failures':ResourceFailures,'path-normalization':PathNormalization,'virtual-file-editor':VirtualFileEditor,'byte-copying':ByteCopying,'output-buffer':OutputBuffer,'byte-buffer':ByteBufferLab,'serialization-fields':SerializationFields,'file-memory-estimator':FileMemoryEstimator,'student-file-app':StudentFileApp}
export function Chapter06Lab({id}:{id:string}) { const Lab=registry[id];return Lab?<Lab/>:<p role="status">Unknown Chapter 6 lab: {id}</p> }
