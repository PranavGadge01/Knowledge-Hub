import { ClientLookup, ServletCalls, ThreadReplies } from './WebViews'
import { LabLog as Output, ResponseBuffer } from './LabViews'
import { StepPlayback } from '../../content/StepPlayback'
import { WebRoute } from '../../content/ExecutionLane'
import { useMemo, useState, type ReactNode } from 'react'
import { StepControls } from '../java-core-next/controls'

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return <section className="advanced-lab" aria-label={title}><h3>{title}</h3><p className="lab-note">Synthetic browser model · no HTTP server or Java execution</p>{children}</section>
}
function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <div className="lab-panel"><h4>{title}</h4>{children}</div>
}
function UrlAnatomy() {
  const [value, setValue] = useState('http://localhost:8080/student-app/students?id=101')
  const url = useMemo(() => { try { const parsed = new URL(value); return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed : null } catch { return null } }, [value])
  return <Frame title="URL anatomy explorer"><label>URL<input value={value} onChange={e => setValue(e.target.value)} /></label>{url ? <dl className="lab-grid url-parts">{Object.entries({ Scheme: url.protocol, Host: url.hostname, Port: url.port || (url.protocol === 'https:' ? '443 (default)' : '80 (default)'), Path: url.pathname, Query: url.search || '(none)', Fragment: url.hash || '(none)' }).map(([term, detail]) => <div key={term}><dt>{term}</dt><dd><code key={detail}>{detail}</code></dd></div>)}</dl> : <p role="alert">Enter an absolute HTTP URL, including http:// or https://.</p>}<p>The fragment stays in the browser. The query is sent to the server. localhost refers to this machine.</p></Frame>
}

function Journey({ architecture = false }: { architecture?: boolean }) {
  const [step, setStep] = useState(0)
  const stages = architecture ? ['Connector accepts bytes on port 8080', 'Engine selects a Host', 'Host selects Context /student-app', 'Context resolves Wrapper for /students', 'Wrapper invokes servlet service()', 'Response returns through the connector'] : ['Browser parses URL; resolves host if needed', 'Connection established; HTTPS negotiates TLS', 'Browser sends method, target, headers and optional body', 'Tomcat maps request and calls servlet', 'Servlet validates input and calls service/DAO', 'Browser receives status, headers and body']
  return <Frame title={architecture ? 'Tomcat architecture explorer' : 'Browser-to-server request visualizer'}>
    <WebRoute step={step} architecture={architecture}/>
    <ol className="lab-flow">{stages.map((stage, i) => <li key={stage} aria-current={i === step ? 'step' : undefined} className={i <= step ? 'active' : ''}>{stage}</li>)}</ol><div className="lab-controls"><button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>Previous</button><button onClick={() => setStep(Math.min(stages.length - 1, step + 1))} disabled={step === stages.length - 1}>Next step</button><StepPlayback step={step} last={stages.length-1} onStep={setStep}/><button onClick={() => setStep(0)}>Reset</button></div><Output>{'Step ' + (step + 1) + ': ' + stages[step]}</Output><p>HTTP/1.1 is shown as a readable message. HTTP/2 and HTTP/3 use binary frames; this is a conceptual path.</p></Frame>
}

function RequestBuilder() {
  const [method, setMethod] = useState('GET')
  const [name, setName] = useState('Asha Rao')
  const [format, setFormat] = useState('form')
  const [charset, setCharset] = useState('UTF-8')
  const [sent, setSent] = useState(false)
  const encoded = new URLSearchParams({ name, course: 'Java' }).toString()
  const body = format === 'json' ? JSON.stringify({ name, course: 'Java' }) : encoded
  const isGet = method === 'GET'
  return <Frame title="HTTP request builder and GET versus POST"><div className="lab-controls"><label>Method<select value={method} onChange={e => { setMethod(e.target.value); setSent(false) }}><option>GET</option><option>POST</option></select></label><label>Representation<select value={format} onChange={e => { setFormat(e.target.value); setSent(false) }}><option value="form">Form URL encoding</option><option value="json">JSON body</option></select></label><label>Charset<select value={charset} onChange={e => {setCharset(e.target.value);setSent(false)}}><option>UTF-8</option><option>ISO-8859-1</option></select></label></div><label>Student name<input value={name} onChange={e => { setName(e.target.value); setSent(false) }} /></label><Output>{method + ' /student-app/students' + (isGet ? '?' + encoded : '') + ' HTTP/1.1\nHost: localhost:8080\nAccept: application/json\n' + (isGet ? '\n(no body in this example)' : 'Content-Type: ' + (format === 'json' ? 'application/json' : 'application/x-www-form-urlencoded') + '; charset=' + charset + '\n\n' + body)}</Output><button onClick={() => setSent(true)}>Parse request</button><button onClick={() => { setName('Asha Rao'); setFormat('form'); setMethod('GET'); setCharset('UTF-8'); setSent(false) }}>Reset</button>{sent && <Output>{!isGet && charset !== 'UTF-8' && [...name].some(character => character.charCodeAt(0) > 127) ? 'Encoding warning: this model encodes form values as UTF-8. Align decoding with the client.' : isGet || format === 'form' ? 'getParameter("name") → ' + name : 'getReader() → JSON text. getParameter("name") does not parse JSON.'}</Output>}<p>GET puts form fields in the URL. POST can put fields in the body. Both need HTTPS for transport confidentiality.</p></Frame>
}

function Methods() {
  const [method, setMethod] = useState('GET')
  const data: Record<string, [string, string, string]> = { GET: ['doGet', 'safe', 'idempotent'], POST: ['doPost', 'not safe', 'not guaranteed idempotent'], PUT: ['doPut', 'not safe', 'idempotent'], PATCH: ['doPatch (Servlet 6.1)', 'not safe', 'not guaranteed idempotent'], DELETE: ['doDelete', 'not safe', 'idempotent'], HEAD: ['doHead', 'safe', 'idempotent'], OPTIONS: ['doOptions', 'safe', 'idempotent'], TRACE: ['doTrace', 'safe', 'idempotent'] }
  return <Frame title="HTTP method selector"><div className="lab-controls">{Object.keys(data).map(m => <button key={m} aria-pressed={method === m} onClick={() => setMethod(m)}>{m}</button>)}</div><Output>{'HttpServlet.service() → ' + data[method][0] + '()\nSemantics: ' + data[method][1] + '; ' + data[method][2] + '\n' + (method === 'HEAD' ? 'Response has headers but no content.' : method === 'TRACE' ? 'Diagnostic echo; commonly disabled by server policy.' : 'Application decides validation, authorization and content.')}</Output><p>Idempotence concerns the intended effect after repeated identical requests. The status code can differ. An application must honor the method semantics.</p></Frame>
}

function StaticDynamic() {
  const [user, setUser] = useState('John')
  const [time, setTime] = useState(10)
  return <Frame title="Static versus dynamic comparison"><div className="lab-controls"><label>User<select value={user} onChange={e => setUser(e.target.value)}><option>John</option><option>Sarah</option></select></label><label>Server hour<input type="range" min="0" max="23" value={time} onChange={e => setTime(Number(e.target.value))} /></label></div><div className="lab-grid"><Panel title="about.html"><p>About Our Company</p><p>We are a leading software company. Founded in 2020.</p></Panel><Panel title="WelcomeServlet"><p key={user} className="live-result">Welcome {user}!</p><p key={time} className="live-result">Current server hour: {time}:00</p></Panel></div><p>The static file can be replaced by its author. The dynamic handler may produce identical output for two requests. Cache policy must follow the data and authorization model.</p></Frame>
}

function Lifecycle() {
  const [state, setState] = useState<'unloaded' | 'ready' | 'destroyed'>('unloaded')
  const [requests, setRequests] = useState(0)
  const [log, setLog] = useState<string[]>([])
  const load = () => { setState('ready'); setLog(v => [...v, 'constructor → init(); instance #1 ready']) }
  const send = () => { if (state === 'unloaded') { load(); setRequests(1); setLog(['constructor → init(); instance #1 ready', 'request #1 → service() → doGet(); instance #1']) } else { const n = requests + 1; setRequests(n); setLog(v => [...v, 'request #' + n + ' → service() → doGet(); instance #1']) } }
  return <Frame title="Servlet lifecycle simulator"><p className="lab-status">State: {state}; requests served: {requests}</p><div className="lab-controls"><button onClick={load} disabled={state !== 'unloaded'}>Load on startup</button><button onClick={send} disabled={state === 'destroyed'}>Send GET request</button><button disabled={state !== 'ready'} onClick={() => { setState('destroyed'); setLog(v => [...v, 'destroy(); instance #1 no longer receives requests']) }}>Unload</button><button onClick={() => { setState('unloaded'); setRequests(0); setLog([]) }}>Reset</button></div><ServletCalls state={state} requests={requests}/><Output>{log.join('\n') || 'Send the first request for lazy initialization, or choose eager loading.'}</Output><p>init() completes before service requests. destroy() supports orderly cleanup; abrupt process termination cannot guarantee it runs. Thread names and exact scheduling are implementation details.</p></Frame>
}

function Mapping() {
  const [path, setPath] = useState('/students/101')
  const mappings = [{ pattern: '/students/new', servlet: 'RegistrationServlet', test: path === '/students/new' }, { pattern: '/students/*', servlet: 'StudentServlet', test: path === '/students' || path.startsWith('/students/') }, { pattern: '*.do', servlet: 'LegacyServlet', test: path.endsWith('.do') }, { pattern: '/', servlet: 'DefaultServlet', test: true }]
  const winner = mappings.find(m => m.test)!
  return <Frame title="URL mapping experiment"><label>Path after context root<input value={path} onChange={e => setPath(e.target.value)} /></label><div className="lab-controls">{['/students/new','/students/list.do','/list.do','/about'].map(example=>
    <button key={example} aria-pressed={example===path} onClick={()=>setPath(example)}>{example}</button>)}</div>
    <div className="mapping-order">{mappings.map(m => <div key={m.pattern} data-match={winner===m}>
        <code>{m.pattern}</code><span>{m.servlet}</span>
        <small>{winner===m?'✓ selected':m.test?'Lower priority':'No match'}</small>
      </div>)}</div><Output>{'Selected ' + winner.servlet + '\nOrder: exact match → longest path match → extension match → default /'}</Output><p>The context /student-app was selected before these rules. A mapping is not a filesystem filename. This model has one path prefix; a real container chooses the longest matching prefix.</p></Frame>
}

function FormData() {
  const [name, setName] = useState('Asha')
  const [email, setEmail] = useState('asha@example.test')
  const [message, setMessage] = useState('Submit to inspect the server validation result.')
  return <Frame title="Form submission simulator"><form onSubmit={e => { e.preventDefault(); setMessage(!name.trim() || !email.includes('@') ? '400 Bad Request: a name and valid email are required. No row inserted.' : '201 Created: Student(name=' + name.trim() + ', email=' + email.trim() + '). The service calls a JDBC DAO in the downloadable project.') }} noValidate><label>Name<input name="name" value={name} onChange={e => setName(e.target.value)} /></label><label>Email<input name="email" value={email} onChange={e => setEmail(e.target.value)} /></label><div className="lab-controls"><button type="submit">Submit POST</button><button type="button" onClick={() => { setName('Asha'); setEmail('asha@example.test'); setMessage('Reset: no submission.') }}>Reset</button></div></form><Output>{message}</Output><p>Browser constraints help the user; server validation remains necessary. Multiple fields with the same name require getParameterValues().</p></Frame>
}

function Response({ jsonOnly = false }: { jsonOnly?: boolean }) {
  const [status, setStatus] = useState('200')
  const [name, setName] = useState('Asha "AJ" Rao')
  const [format, setFormat] = useState(jsonOnly ? 'json' : 'html')
  const reasons: Record<string, string> = { '200': 'OK', '201': 'Created', '204': 'No Content', '400': 'Bad Request', '401': 'Unauthorized', '403': 'Forbidden', '404': 'Not Found', '405': 'Method Not Allowed', '500': 'Internal Server Error' }
  const content = status === '204' ? '(no response content)' : format === 'json' ? JSON.stringify({ id: 101, name }, null, 2) : '<h1>Welcome ' + name.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;') + '</h1>'
  return <Frame title={jsonOnly ? 'JSON response generator' : 'HTTP response and status inspector'}><div className="lab-controls"><label>Status<select value={status} onChange={e => setStatus(e.target.value)}>{Object.entries(reasons).map(([code, reason]) => <option key={code} value={code}>{code + ' ' + reason}</option>)}</select></label><label>Format<select value={format} onChange={e => setFormat(e.target.value)}><option value="html">HTML</option><option value="json">JSON</option></select></label></div><label>Student name<input value={name} onChange={e => setName(e.target.value)} /></label><Output>{'HTTP/1.1 ' + status + ' ' + reasons[status] + '\nContent-Type: ' + (format === 'json' ? 'application/json' : 'text/html') + '; charset=UTF-8\n\n' + content}</Output><p>Escaping depends on the output context. JSON serialization escapes quotes; HTML text encoding prevents a name from becoming markup. Status 204 has no content.</p></Frame>
}

function Buffering() {
  const [text, setText] = useState('Hello')
  const [buffer, setBuffer] = useState('')
  const [committed, setCommitted] = useState(false)
  const [message, setMessage] = useState('Headers and status can still change.')
  return <Frame title="Response buffering experiment"><label>Text to write<input value={text} onChange={e => setText(e.target.value)} /></label><div className="lab-controls"><button onClick={() => { setBuffer(v => v + text); setMessage(committed ? 'Content appended after commit; status already fixed.' : 'Content added to the uncommitted response buffer.') }}>Write</button><button onClick={() => { setCommitted(true); setMessage('flushBuffer() committed status and headers to the client.') }}>Flush</button><button onClick={() => { if (committed) setMessage('IllegalStateException: cannot reset a committed response.'); else { setBuffer(''); setMessage('reset() cleared the uncommitted response.') } }}>Reset response</button><button onClick={() => { setBuffer(''); setCommitted(false); setMessage('New synthetic request.') }}>New request</button></div><ResponseBuffer body={buffer} committed={committed}/><Output>{'Committed: ' + committed + '\nBody: ' + (buffer || '(empty)') + '\n' + message}</Output><p>The model has an unlimited buffer; real response buffers may commit when full. Set charset, content type, headers and status before writing or flushing.</p></Frame>
}

function SharedState() {
  const [safe, setSafe] = useState(false)
  const [step, setStep] = useState(0)
  const logs = safe ? ['A stores Asha in its local variable.', 'B stores Ben in its separate local variable.', 'A responds: Welcome Asha.', 'B responds: Welcome Ben.'] : ['A writes servlet field currentName = Asha.', 'B overwrites the same field currentName = Ben.', 'A responds using currentName: Welcome Ben! (data leak)', 'B responds: Welcome Ben.']
  return <Frame title="Concurrent servlet shared-field race"><label><input type="checkbox" checked={safe} onChange={e => { setSafe(e.target.checked); setStep(0) }} />Use request-local variables</label><ThreadReplies step={step} safe={safe}/><div className="lab-controls"><button disabled={step === logs.length} onClick={() => setStep(step + 1)}>Run next interleaving</button><StepPlayback step={step} last={logs.length} onStep={setStep}/><button onClick={() => setStep(0)}>Reset race</button></div><Output>{logs.slice(0, step).join('\n') || 'Advance to see the two requests overlap.'}</Output><p>Local variables are safe here because each request keeps its own immutable String. A local reference to a shared mutable object still requires care. Atomic counters solve atomic counting, not multi-field business invariants.</p></Frame>
}

function InitConfig() {
  const [configured, setConfigured] = useState('admin@example.test')
  const [loaded, setLoaded] = useState<string | null>(null)
  return <Frame title="Servlet configuration and initialization"><label>Configured email init-param<input value={configured} onChange={e => setConfigured(e.target.value)} /></label><div className="lab-controls"><button onClick={() => setLoaded(configured)}>Initialize / reload servlet</button><button onClick={() => { setConfigured('admin@example.test'); setLoaded(null) }}>Reset</button></div><Output>{loaded === null ? 'Servlet not initialized.' : 'init() copied email = ' + loaded + '\ndoGet() reads the initialized value. Editing the configuration above does not change this instance until reload.'}</Output><p>ServletConfig belongs to a servlet registration. ServletContext belongs to the application. Neither is a place to store unprotected current-request data.</p></Frame>
}

function Errors() {
  const [fault, setFault] = useState('404')
  const faults: Record<string, string> = { '404': 'Wrong context or mapping → verify /student-app/students and deployment logs.', '405': 'Mapped servlet lacks doPost() → choose GET or implement the intended operation.', '400': 'Input is invalid → show field guidance; do not execute the DAO.', '500': 'DAO failed → log root cause and return a neutral error page.', '415': 'JSON submitted to a form-only handler → parse JSON deliberately or reject content type.' }
  return <Frame title="HTTP error diagnosis"><label>Fault<select value={fault} onChange={e => setFault(e.target.value)}>{Object.keys(faults).map(f => <option key={f}>{f}</option>)}</select></label><Output>{fault + ': ' + faults[fault]}</Output><p>A 500 response must not reveal SQL credentials, schema internals or a Java stack trace. Keep useful diagnostics in server logs with a request identifier.</p></Frame>
}

const dispatchStages = ['Browser requests /first', 'Servlet1 dispatches', 'Servlet2 handles the request', 'The handler returns', 'Browser receives the target response']

const firstServletLog = 'In The First SERVLET'
const secondServletLog = 'In The Second SERVLET'
const afterForwardLog = 'In The First SERVLET after work done in Second servlet'
const firstRequest = 'R1 · greeting = Welcome Ana'
const forwardSteps = [
  ['Servlet1.doGet()', 'R1 accepted', 'Open', firstServletLog],
  ['Servlet1 calls forward()', 'R1 is dispatched internally', 'Open · target gets the response', firstServletLog],
  ['Servlet2.doGet() inside forward()', 'Servlet2 uses R1', 'Target writes the body', `${firstServletLog}\n${secondServletLog}`],
  ['forward() returns to Servlet1.doGet()', 'Still R1', 'Committed and closed by the forward', `${firstServletLog}\n${secondServletLog}\n${afterForwardLog}`],
  ['Servlet1.doGet() has returned', 'R1 complete', '200 OK · target body', `${firstServletLog}\n${secondServletLog}\n${afterForwardLog}`],
]
const redirectSteps = [
  ['Servlet1.doGet()', 'R1 accepted', 'Open', firstServletLog],
  ['Servlet1 calls sendRedirect() and returns', 'R1 completes', '302 Found · Location: /servlet2', firstServletLog],
  ['Servlet2.doGet() on a separate request', 'Browser sends GET /servlet2 as R2', 'New response · target writes the body', `${firstServletLog}\n${secondServletLog}`],
  ['Servlet2.doGet() has returned', 'R2 completes', '200 OK · target body committed', `${firstServletLog}\n${secondServletLog}`],
  ['Both handlers have returned', 'R1 and R2 complete', '200 OK · target body', `${firstServletLog}\n${secondServletLog}`],
]

function DispatchComparison() {
  const [step, setStep] = useState(0)
  return <Frame title="Forward versus redirect walkthrough">
    <p role="status">Step {step + 1} of {dispatchStages.length} · {dispatchStages[step]}</p>
    <StepControls step={step} last={dispatchStages.length - 1} onStep={setStep} runAll />
    <div className="lab-grid">{(['Forward', 'Redirect'] as const).map(mode => {
      const isRedirect = mode === 'Redirect'
      const newRequest = isRedirect && step >= 2
      const [method, flow, response, consoleOutput] = (isRedirect ? redirectSteps : forwardSteps)[step]
      return <Panel key={mode} title={mode}>
        <dl>
          <dt>Java execution</dt><dd>{method}</dd>
          <dt>HTTP flow</dt><dd>{flow}</dd>
          <dt>Browser URL</dt><dd><code>{newRequest ? '/servlet2' : '/first'}</code></dd>
          <dt>Client requests</dt><dd>{newRequest ? '2' : '1'}</dd>
          <dt>Request attributes</dt><dd>{newRequest ? 'R2 · greeting absent' : firstRequest}</dd>
          <dt>Response state</dt><dd>{response}</dd>
          <dt>Browser output</dt><dd>{step === dispatchStages.length - 1 ? 'End of Servlet2' : 'Waiting for the target body'}</dd>
        </dl>
        <strong>Console output</strong><Output>{consoleOutput}</Output>
      </Panel>
    })}</div>
    <p>The forward path models a synchronous dispatch with an initially uncommitted response. The redirect handler returns after sending its 302 response. The browser may then follow the Location header with a separate request.</p>
  </Frame>
}

function Integrated() {
  const [id, setId] = useState('101')
  const [phase, setPhase] = useState(0)
  const valid = /^[1-9][0-9]*$/.test(id) && BigInt(id) <= 9223372036854775807n
  const exists = id === '101' || id === '102'
  const start = ['Browser submits GET /student-app/students/' + encodeURIComponent(id), 'Connector → Engine → Host → Context → Wrapper', 'doGet() reads id and validates it']
  const stages = valid ? [...start, 'StudentService → StudentDao → prepared SQL', exists ? 'Result row mapped to Student(' + id + ')' : 'No matching student row', exists ? '200 OK · HTML student details' : '404 Not Found · helpful student message'] : [...start, '400 Bad Request · positive Java long ID required; DAO not called']
  return <Frame title="Integrated web application explorer"><label>Student ID<input value={id} onChange={e => { setId(e.target.value); setPhase(0) }} /></label><div className="lab-controls"><button disabled={phase === stages.length} onClick={() => setPhase(phase + 1)}>Advance request</button><StepPlayback step={phase} last={stages.length} onStep={setPhase}/><button onClick={() => setPhase(0)}>Reset</button></div><div className="request-path" data-pending={phase<stages.length} role="group" aria-label="Student request">
    <span>{phase?'GET':'Ready'}</span>
    <span data-stop={phase>=3&&!valid}>{phase<3?'Validation':!valid?'Invalid ID':phase===3?'Valid ID':'DAO'}</span>
    <span data-stop={phase===stages.length&&(!valid||!exists)}>{phase<stages.length?'Pending':!valid?'400':exists?'200':'404'}</span>
  </div><Output>{stages.slice(0, phase).join('\n') || 'Try ID 101, 102 or an unknown ID.'}</Output><p>The real Maven WAR uses MySQL and JDBC; this model uses two synthetic rows. The same layered flow separates HTTP details, rules and persistence.</p></Frame>
}

export function Chapter11Lab({ id }: { id: string }) {
  switch (id) {
    case 'url-anatomy': return <UrlAnatomy />
    case 'client-server': return <Frame title="Student lookup from browser to database"><ClientLookup/></Frame>
    case 'request-cycle': return <Journey />
    case 'tomcat-routing': return <Journey architecture />
    case 'http-inspector': return <RequestBuilder />
    case 'method-dispatch': return <Methods />
    case 'static-dynamic': return <StaticDynamic />
    case 'form-data': return <FormData />
    case 'response-builder': return <Response />
    case 'json-response': return <Response jsonOnly />
    case 'response-buffer': return <Buffering />
    case 'servlet-lifecycle': return <Lifecycle />
    case 'servlet-mapping': return <Mapping />
    case 'shared-state': return <SharedState />
    case 'error-diagnosis': return <Errors />
    case 'init-config': return <InitConfig />
    case 'forward-redirect': return <DispatchComparison />
    case 'integrated-dashboard': return <Integrated />
    default: return <p role="status">Unknown Chapter 11 experiment: {id}</p>
  }
}
