import { useState, type ReactElement } from 'react'
import '../java-core-next/java-core-next.css'
import { Action, JavaSample, Metrics, NumberField, ResetButton, Select, SimulationShell, Slider, Stage, StepControls, TextField } from '../java-core-next/controls'

type Student = { id: number; name: string; department: number; email: string }
const seed: Student[] = [{ id: 1, name: 'Asha', department: 1, email: 'asha@example.edu' }, { id: 2, name: 'Ravi', department: 2, email: 'ravi@example.edu' }, { id: 3, name: 'Mina', department: 1, email: 'mina@example.edu' }]
const departments: Record<number, string> = { 1: 'Computer Science', 2: 'Business' }
function Rows({ rows }: { rows: Student[] }) { return <div className="table-scroll" tabIndex={0}><table><thead><tr><th>ID · primary key</th><th>Name</th><th>Email · unique</th><th>Department · foreign key</th></tr></thead><tbody>{rows.map(row => <tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.email}</td><td>{row.department} · {departments[row.department] ?? 'missing'}</td></tr>)}</tbody></table></div> }

function TableExplorer() { const [selected, setSelected] = useState(1); const row = seed.find(s => s.id === selected)!; return <SimulationShell title="Database table explorer" instruction="Choose a row to connect a Java Student object with its database columns."><Select label="Student row" value={String(selected)} options={seed.map(s => String(s.id))} onChange={value => setSelected(Number(value))} /><Rows rows={seed} /><JavaSample>{JSON.stringify(row, null, 2)}</JavaSample><p>The selected row is one durable record; the object shown is one Java representation created by mapping its column values.</p></SimulationShell> }

function KeyRelationships() { const [department, setDepartment] = useState(1); const [message, setMessage] = useState('Choose a department key, then attempt the insert.'); return <SimulationShell title="Primary and foreign key visualizer" instruction="A student must refer to an existing department. The database checks this relationship even if Java forgets to validate it."><NumberField label="New student's department_id" value={department} min={1} max={4} onChange={setDepartment} /><Metrics rows={[[ 'Existing department keys', '1 = Computer Science; 2 = Business' ], ['Reference target', departments[department] ?? 'No matching department' ]]} /><div className="sim-controls"><Action onClick={() => setMessage(departments[department] ? 'Insert accepted: the foreign key has a matching parent row.' : 'Insert rejected: foreign-key constraint prevents a missing department reference.')}>Attempt insert</Action></div><p role="status">{message}</p></SimulationShell> }

function Crud({ dashboard = false }: { dashboard?: boolean }) { const [rows, setRows] = useState<Student[]>(seed); const [id, setId] = useState(4); const [name, setName] = useState('Noor'); const [email, setEmail] = useState('noor@example.edu'); const [department, setDepartment] = useState(1); const [query, setQuery] = useState(''); const [notice, setNotice] = useState('Choose an action. Every write validates keys and unique email.'); function write(update: boolean) { if (!name.trim() || !email.includes('@')) { setNotice('Rejected: name and a basic email value are required.'); return } if (!departments[department]) { setNotice('Rejected: foreign key department does not exist.'); return } if (rows.some(s => s.email === email && (!update || s.id !== id))) { setNotice('Rejected: duplicate email violates UNIQUE.'); return } if (update) { if (!rows.some(s => s.id === id)) { setNotice('0 rows changed: student ID not found.'); return } setRows(v => v.map(s => s.id === id ? { id, name, email, department } : s)); setNotice('1 row updated using bound values.'); } else { if (rows.some(s => s.id === id)) { setNotice('Rejected: duplicate primary key.'); return } setRows(v => [...v, { id, name, email, department }]); setNotice('1 row inserted.'); setId(v => v + 1); } } return <SimulationShell title={dashboard ? 'Integrated Student Management dashboard' : 'SQL CRUD simulator'} instruction="Create, search, update and delete synthetic students. Inputs are values; the browser never executes SQL."><div className="jn-grid"><NumberField label="Student ID" value={id} min={1} max={999} onChange={setId} /><TextField label="Name" value={name} onChange={setName} /><TextField label="Email" value={email} onChange={setEmail} /><NumberField label="Department ID" value={department} min={1} max={4} onChange={setDepartment} /><TextField label="Search name" value={query} onChange={setQuery} /></div><div className="sim-controls"><Action onClick={() => write(false)}>INSERT student</Action><Action onClick={() => write(true)}>UPDATE selected ID</Action><Action onClick={() => { const found = rows.some(s => s.id === id); setRows(v => v.filter(s => s.id !== id)); setNotice(found ? '1 row deleted.' : '0 rows deleted: ID not found.'); }}>DELETE selected ID</Action><ResetButton onClick={() => { setRows(seed); setId(4); setQuery(''); setNotice('Reset to seed rows.'); }} /></div><Rows rows={rows.filter(s => s.name.toLowerCase().includes(query.toLowerCase()))} /><p role="status">{notice}</p><JavaSample>{'SELECT id, name, email, department_id FROM students WHERE name LIKE ?;\nBound value: ' + JSON.stringify('%' + query + '%')}</JavaSample></SimulationShell> }

function JoinExplorer() { const [join, setJoin] = useState('INNER JOIN'); const tables = [{ id: 1, name: 'Computer Science' }, { id: 2, name: 'Business' }, { id: 3, name: 'Arts (no students)' }]; return <SimulationShell title="SQL join explorer" instruction="Compare which department rows survive when related students are missing."><Select label="Join" value={join} options={['INNER JOIN', 'LEFT JOIN']} onChange={setJoin} /><div className="table-scroll"><table><thead><tr><th>Department</th><th>Student</th></tr></thead><tbody>{tables.flatMap(d => { const matches = seed.filter(s => s.department === d.id); return matches.length ? matches.map(s => <tr key={d.id + '-' + s.id}><td>{d.name}</td><td>{s.name}</td></tr>) : join === 'LEFT JOIN' ? [<tr key={d.id}><td>{d.name}</td><td>SQL NULL</td></tr>] : [] })}</tbody></table></div><p>{join === 'INNER JOIN' ? 'Only matching department/student pairs are returned.' : 'Every department remains; the missing student side is SQL NULL.'}</p></SimulationShell> }

function IndexSearch() {
  const [target, setTarget] = useState(7)
  const [indexed, setIndexed] = useState(false)
  const [step, setStep] = useState(0)
  const sorted = [1, 2, 3, 4, 5, 6, 7, 8]
  const probes = indexed
    ? (() => { let low = 0; let high = sorted.length - 1; const path: number[] = []; while (low <= high) { const middle = Math.floor((low + high) / 2); path.push(sorted[middle]); if (sorted[middle] === target) break; if (sorted[middle] < target) low = middle + 1; else high = middle - 1; } return path })()
    : sorted.slice(0, sorted.indexOf(target) + 1)
  const visited = probes.slice(0, step)
  const found = step >= probes.length
  return <SimulationShell title="Index search visualizer" instruction="Advance a real comparison path through a tiny sorted list. This teaching model is not a MySQL execution plan.">
    <NumberField label="Find ID" value={target} min={1} max={8} onChange={value => { setTarget(value); setStep(0) }} />
    <label><input type="checkbox" checked={indexed} onChange={event => { setIndexed(event.target.checked); setStep(0) }} /> Use binary-search index model</label>
    <ol className="jn-cells">{sorted.map(id => <li key={id} aria-current={found && id === target ? 'step' : undefined}>{id}{visited.includes(id) ? ' · compared' : ''}</li>)}</ol>
    <Metrics rows={[[ 'Mode', indexed ? 'Binary search model' : 'Linear scan' ], ['Comparisons made', visited.length], ['Probe order', visited.join(' → ') || 'not started'], ['Outcome', found ? 'ID ' + target + ' found' : 'Next probe: ' + probes[step] ]]} />
    <div className="sim-controls"><Action onClick={() => setStep(value => Math.min(probes.length, value + 1))} disabled={found}>Compare next</Action><ResetButton onClick={() => setStep(0)} /></div>
    <p>Real database indexes use page-oriented structures and query optimizers. Measure with EXPLAIN; an index costs storage and write maintenance.</p>
  </SimulationShell>
}

const jdbcSteps = [
  { label: 'Open a database connection', code: 'Connection con = DriverManager.getConnection(url, user, password);' },
  { label: 'Create a prepared statement', code: 'PreparedStatement ps = con.prepareStatement(\n    "SELECT id, name FROM students WHERE id = ?");' },
  { label: 'Bind the student ID', code: 'ps.setInt(1, studentId);' },
  { label: 'Execute the query through the driver', code: 'ResultSet rs = ps.executeQuery();' },
  { label: 'Move the cursor', code: 'boolean found = rs.next();' },
  { label: 'Read the columns and map the result', code: 'StudentSummary student = found\n    ? new StudentSummary(rs.getInt("id"), rs.getString("name")) : null;' },
  { label: 'Report the result', code: 'System.out.println(student == null ? "No matching student" : student);' },
]

function Pipeline() {
  const [studentId, setStudentId] = useState('1')
  const [step, setStep] = useState(0)
  const row = seed.find(student => String(student.id) === studentId)
  const mapped = row ? `StudentSummary[id=${row.id}, name=${row.name}]` : 'null'
  const result = step < 3 ? 'Query has not run' : row ? `1 row returned · ${row.id}, ${row.name}` : '0 rows returned'
  const cursor = step < 3 ? 'No ResultSet' : step === 3 ? 'Before the first row' : row ? `On row ${row.id}` : 'No current row · next() returned false'

  return <SimulationShell title="JDBC execution pipeline" instruction="Trace one modeled read from Java through JDBC and the driver to the database. Select student 4 to see the empty-result path.">
    <Select label="Student ID" value={studentId} options={['1', '2', '3', '4']} onChange={value => { setStudentId(value); setStep(0) }} />
    <StepControls step={step} last={jdbcSteps.length - 1} onStep={setStep} />
    <p role="status">Step {step + 1} of {jdbcSteps.length} · {jdbcSteps[step].label}</p>
    <div className="jn-grid">
      <div className="jn-trace-code" role="region" aria-label="JDBC source excerpt" tabIndex={0}>
        {jdbcSteps.map(({ label, code }, index) => <pre key={label} data-active={step === index} aria-current={step === index ? 'step' : undefined}><code>{code}</code></pre>)}
      </div>
      <div>
        <Metrics rows={[
          ['Java references', step < 1 ? 'Connection' : step < 3 ? 'Connection, PreparedStatement' : 'Connection, PreparedStatement, ResultSet'],
          ['Bound value', step < 2 ? 'Unbound' : `Parameter 1 = ${studentId}`],
          ['Driver and database', result], ['ResultSet cursor', cursor],
          ['Mapped Java value', step < 5 ? 'Pending' : mapped],
          ['Console output', step < 6 ? 'No output yet' : row ? mapped : 'No matching student'],
        ]} />
        <Rows rows={seed} />
      </div>
    </div>
    <p className="sim-caption">Browser simulation of a JDBC code excerpt. The runnable project uses try-with-resources to close JDBC resources.</p>
  </SimulationShell>
}

function DriverTypes() { const [type, setType] = useState('Type 4'); const paths: Record<string, string> = { 'Type 1': 'Java → JDBC bridge → ODBC → database', 'Type 2': 'Java → JDBC native driver → native database library → database', 'Type 3': 'Java → JDBC network driver → middleware server → database', 'Type 4': 'Java → pure Java driver → database wire protocol → database' }; return <SimulationShell title="JDBC driver architecture selector" instruction="See the historical dependency path for each driver type."><Select label="Driver type" value={type} options={['Type 1', 'Type 2', 'Type 3', 'Type 4']} onChange={setType} /><Stage title="Communication path">{paths[type]}</Stage><p>{type === 'Type 4' ? 'MySQL Connector/J uses this modern thin-driver model.' : 'Historical or specialized architecture; check vendor support before choosing it.'}</p></SimulationShell> }

function UrlBuilder() { const [host, setHost] = useState('localhost'); const [port, setPort] = useState(3306); const [database, setDatabase] = useState('java_master_notes'); return <SimulationShell title="JDBC URL builder" instruction="Build a MySQL JDBC URL from the server location and database name. Credentials belong outside the URL in this example."><div className="jn-grid"><TextField label="Host" value={host} onChange={setHost} /><NumberField label="Port" value={port} min={1} max={65535} onChange={setPort} /><TextField label="Database" value={database} onChange={setDatabase} /></div><JavaSample>{'jdbc:mysql://' + host + ':' + port + '/' + database}</JavaSample><p>jdbc selects JDBC syntax, mysql selects the MySQL driver, and the host/port/database identify the destination.</p></SimulationShell> }

function ConnectionLifecycle() { const [open, setOpen] = useState(false); const [pooled, setPooled] = useState(true); const [notice, setNotice] = useState('No connection borrowed.'); return <SimulationShell title="Connection lifecycle" instruction="Compare opening a physical connection with borrowing a logical pooled connection."><label><input type="checkbox" checked={pooled} onChange={e => { setPooled(e.target.checked); setOpen(false); }} /> Use a pool</label><Metrics rows={[[ 'Application handle', open ? 'open' : 'closed' ], ['Physical session', pooled ? 'pool owns and reuses it' : open ? 'connected' : 'closed' ]]} /><div className="sim-controls"><Action disabled={open} onClick={() => { setOpen(true); setNotice(pooled ? 'Borrowed a logical Connection from the pool.' : 'Created a physical database connection.'); }}>getConnection()</Action><Action disabled={!open} onClick={() => { setOpen(false); setNotice(pooled ? 'close() returned the logical connection to the pool.' : 'close() closed this physical connection.'); }}>close()</Action></div><p role="status">{notice}</p></SimulationShell> }

function StatementComparison({ binding = false }: { binding?: boolean }) { const [text, setText] = useState("asha@example.edu' OR '1'='1"); const [prepared, setPrepared] = useState(true); return <SimulationShell title={binding ? 'Parameter-binding experiment' : 'Statement and PreparedStatement comparison'} instruction="Type quote marks and SQL-looking text. Observe whether input is mixed into SQL code or held as one value."><TextField label="Email input" value={text} onChange={setText} /><label><input type="checkbox" checked={prepared} onChange={e => setPrepared(e.target.checked)} /> Bind with PreparedStatement</label><JavaSample>{prepared ? 'SELECT id FROM students WHERE email = ?;\nParameter 1 (String) = ' + JSON.stringify(text) : "SELECT id FROM students WHERE email = '" + text + "';"}</JavaSample><Metrics rows={[[ 'Parsing boundary', prepared ? 'SQL code and input value are separate' : 'Input changes the SQL source string' ], ['Safety lesson', prepared ? 'Quote marks remain data within the value slot' : 'Concatenation can change query meaning' ]]} /><p>Placeholders bind values. They cannot replace table names, sort direction or SQL operators; choose those through a trusted allow-list.</p></SimulationShell> }

function Cursor() {
  type CursorRow = Student & { graduationYear: number | null }
  const rows: CursorRow[] = seed.map((row, index) => ({ ...row, graduationYear: [2027, null, 0][index] }))
  const [position, setPosition] = useState(-1)
  const [mapped, setMapped] = useState<Student | null>(null)
  const [consoleLines, setConsoleLines] = useState<string[]>([])
  const [notice, setNotice] = useState('Cursor is before the first row.')
  const current = position >= 0 && position < rows.length ? rows[position] : null

  function advance() {
    const next = Math.min(position + 1, rows.length)
    setPosition(next)
    setMapped(null)
    setNotice(next < rows.length ? 'next() returned true; the cursor is on a row.' : 'next() returned false; there is no current row.')
  }

  function mapCurrentRow() {
    if (!current) return
    setMapped({ id: current.id, name: current.name, email: current.email, department: current.department })
    setNotice('Mapped row ' + current.id + ' to a Java Student object. getInt(graduation_year) = ' + (current.graduationYear ?? 0) + '; wasNull() = ' + String(current.graduationYear === null) + '.')
  }

  function printStudent() {
    if (!mapped) return
    setConsoleLines(lines => [...lines, mapped.id + ' · ' + mapped.name + ' · ' + mapped.email])
    setNotice('Printed the mapped Student values to the console.')
  }

  return <SimulationShell title="ResultSet cursor simulator" instruction="Advance next(), map the current row and print the mapped Student. Compare SQL NULL with a stored zero.">
    <div className="table-scroll" tabIndex={0}><table><thead><tr><th>Cursor</th><th>ID</th><th>Name</th><th>Email</th><th>graduation_year · nullable example</th></tr></thead><tbody>{rows.map((row, index) => <tr key={row.id} aria-current={position === index ? 'true' : undefined}><td>{position === index ? '→ Current row' : '—'}</td><td>{row.id}</td><td>{row.name}</td><td>{row.email}</td><td>{row.graduationYear ?? 'SQL NULL'}</td></tr>)}</tbody></table></div>
    <Metrics rows={[[ 'Cursor', position < 0 ? 'before first' : position >= rows.length ? 'after last' : 'row ' + (position + 1) ], ['next() result', position < 0 ? 'not called' : position >= rows.length ? 'false' : 'true' ]]} />
    <div className="jn-grid">
      <Stage title="Column getter → Java value">{current ? 'getInt(graduation_year) → ' + (current.graduationYear ?? 0) + '; wasNull() → ' + String(current.graduationYear === null) + '; Integer graduationYear → ' + String(current.graduationYear) : 'No column can be read before the first row or after the last.'}</Stage>
      <Stage title="Java Student reference">{mapped ? <JavaSample>{JSON.stringify(mapped, null, 2)}</JavaSample> : <code>student = null</code>}</Stage>
      <Stage title="Console output"><JavaSample>{consoleLines.join('\n') || 'No rows printed yet.'}</JavaSample></Stage>
    </div>
    <div className="sim-controls">
      <Action onClick={advance} disabled={position >= rows.length}>next()</Action>
      <Action onClick={() => setNotice(current ? 'getString("name") = ' + current.name : 'Invalid cursor state: call next() to reach a row.')}>getString(&quot;name&quot;)</Action>
      <Action onClick={mapCurrentRow} disabled={!current}>Map row to Student</Action>
      <Action onClick={printStudent} disabled={!mapped}>Print mapped Student</Action>
      <ResetButton onClick={() => { setPosition(-1); setMapped(null); setConsoleLines([]); setNotice('Cursor is before the first row.') }} />
    </div>
    <p role="status">{notice}</p>
    <p>The synthetic graduation_year projection is the section's nullable-column example; it is not part of the chapter's students table or mapped Student object. Both SQL NULL and stored zero return 0 from getInt; wasNull distinguishes them immediately after that getter. Advancing clears the current mapping in this workbench; it does not change an already-created Java object.</p>
  </SimulationShell>
}

function SqlNull() { const [value, setValue] = useState('SQL NULL'); return <SimulationShell title="SQL NULL experiment" instruction="Compare a missing number with an actual zero and a nonzero value."><Select label="Stored graduation_year" value={value} options={['SQL NULL', '0', '2027']} onChange={setValue} /><Metrics rows={[[ 'getInt()', value === 'SQL NULL' ? 0 : Number(value) ], ['wasNull()', value === 'SQL NULL' ? 'true' : 'false' ], ['Nullable Java value', value === 'SQL NULL' ? 'null' : value ]]} /><p>Check wasNull immediately after the relevant primitive getter. A primitive int alone cannot distinguish SQL NULL from a stored zero.</p></SimulationShell> }

function Batch() { const [pending, setPending] = useState(0); const [completed, setCompleted] = useState(0); const [fail, setFail] = useState(false); const [transaction, setTransaction] = useState(true); const [notice, setNotice] = useState('Queue parameters before executeBatch.'); return <SimulationShell title="Batch-processing visualizer" instruction="Queue several parameter sets and choose whether the demonstration groups them in one transaction."><label><input type="checkbox" checked={fail} onChange={e => setFail(e.target.checked)} /> Third item fails</label><label><input type="checkbox" checked={transaction} onChange={e => setTransaction(e.target.checked)} /> All-or-nothing transaction</label><Metrics rows={[[ 'Queued parameter sets', pending], ['Committed inserts', completed], ['Mode', transaction ? 'One transaction' : 'Independent statement model' ]]} /><div className="sim-controls"><Action onClick={() => setPending(v => Math.min(10, v + 1))}>addBatch()</Action><Action disabled={!pending} onClick={() => { const failing = fail && pending >= 3; setCompleted(v => v + (failing ? transaction ? 0 : 2 : pending)); setNotice(failing ? transaction ? 'Third insert fails; rollback keeps none of this batch.' : 'Third insert fails after two independent commits in this model.' : 'All queued inserts completed.'); setPending(0); }}>executeBatch()</Action><ResetButton onClick={() => { setPending(0); setCompleted(0); }} /></div><p role="status">{notice}</p><p>Real driver continuation and update-count rules vary; handle BatchUpdateException and use a transaction when atomicity is required.</p></SimulationShell> }

function Transactions({ savepoints = false, autoCommitOnly = false }: { savepoints?: boolean; autoCommitOnly?: boolean }) { const [auto, setAuto] = useState(autoCommitOnly); const [committed, setCommitted] = useState<[number, number]>([1000, 500]); const [working, setWorking] = useState<[number, number]>([1000, 500]); const [savepoint, setSavepoint] = useState<{ balances: [number, number]; debit: boolean; credit: boolean } | null>(null); const [debit, setDebit] = useState(false); const [credit, setCredit] = useState(false); const [notice, setNotice] = useState('Transfer ₹200 from A to B.'); function apply(next: [number, number], text: string) { setWorking(next); if (auto) setCommitted(next); setNotice(text + (auto ? ' Auto-commit keeps this statement immediately.' : ' Pending until commit.')); } function reset() { setWorking([1000, 500]); setCommitted([1000, 500]); setDebit(false); setCredit(false); setSavepoint(null); setNotice('Transfer reset.'); } return <SimulationShell title={savepoints ? 'Savepoint experiment' : autoCommitOnly ? 'Auto-commit experiment' : 'Commit and rollback simulator'} instruction="Keep committed values separate from uncommitted work, then simulate failure between debit and credit."><label><input type="checkbox" checked={auto} onChange={e => { reset(); setAuto(e.target.checked); }} /> Auto-commit</label><div className="jn-grid"><Stage title="Committed database values">A ₹{committed[0]} · B ₹{committed[1]}</Stage><Stage title="Current transaction values">A ₹{working[0]} · B ₹{working[1]}</Stage></div><Metrics rows={[[ 'Uncommitted change', working[0] !== committed[0] || working[1] !== committed[1] ? 'Yes' : 'No' ], ['Total in transaction', '₹' + (working[0] + working[1]) ]]} /><div className="sim-controls"><Action disabled={debit} onClick={() => { setDebit(true); apply([working[0] - 200, working[1]], 'Debited account A.'); }}>Debit A ₹200</Action><Action disabled={!debit || credit} onClick={() => { setCredit(true); apply([working[0], working[1] + 200], 'Credited account B.'); }}>Credit B ₹200</Action><Action onClick={() => setNotice(auto ? 'Failure: earlier statement is already committed. A later rollback cannot undo it.' : 'Failure: changes remain uncommitted; rollback is required.')} >Simulate failure</Action><Action disabled={auto} onClick={() => { setCommitted(working); setSavepoint(null); setNotice(credit && debit ? 'Committed a complete transfer.' : 'Committed the current values; the application must choose a correct boundary.'); }}>Commit</Action><Action disabled={auto} onClick={() => { setWorking(committed); setSavepoint(null); setDebit(false); setCredit(false); setNotice('Rolled back current uncommitted changes.'); }}>Rollback</Action>{savepoints && <><Action disabled={auto} onClick={() => { setSavepoint({ balances: working, debit, credit }); setNotice('Saved a transaction marker.'); }}>Set savepoint</Action><Action disabled={auto || !savepoint} onClick={() => { if (savepoint) { setWorking(savepoint.balances); setDebit(savepoint.debit); setCredit(savepoint.credit); setNotice('Rolled back to savepoint; outer transaction still needs commit or rollback.'); } }}>Rollback to savepoint</Action></>}<ResetButton onClick={reset} /></div><p role="status">{notice}</p></SimulationShell> }

function Isolation() { const [level, setLevel] = useState('READ COMMITTED'); const [pending, setPending] = useState(false); const [committed, setCommitted] = useState(false); const [reads, setReads] = useState<string[]>([]); const first = reads[0]; const value = level === 'READ UNCOMMITTED' && pending ? 900 : committed ? 900 : 1000; const visible = level === 'REPEATABLE READ' && first ? first : String(value); return <SimulationShell title="Transaction isolation visualizer" instruction="Transaction A reads while transaction B changes a balance. This simplified model illustrates visibility; exact database behavior varies."><Select label="A isolation level" value={level} options={['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ']} onChange={v => { setLevel(v); setReads([]); }} /><Metrics rows={[[ 'B uncommitted write', pending ? '900' : 'none' ], ['B committed value', committed ? 900 : 1000 ], ['A reads so far', reads.join(' → ') || 'none' ]]} /><div className="sim-controls"><Action onClick={() => setReads(v => [...v, visible])}>A reads balance</Action><Action onClick={() => setPending(true)} disabled={pending || committed}>B writes 900</Action><Action onClick={() => { setPending(false); setCommitted(true); }} disabled={!pending}>B commits</Action><Action onClick={() => { setPending(false); setCommitted(false); }} disabled={!pending}>B rolls back</Action><ResetButton onClick={() => { setReads([]); setPending(false); setCommitted(false); }} /></div><p>{level === 'READ UNCOMMITTED' ? 'A can observe a dirty value before B commits.' : level === 'READ COMMITTED' ? 'A ignores B’s uncommitted value but can see a later committed value on a new read.' : 'This model keeps A’s first snapshot value for repeat reads; locking reads can behave differently.'}</p></SimulationShell> }

function LostUpdate() { const [balance, setBalance] = useState(500); const [a, setA] = useState<number | null>(null); const [b, setB] = useState<number | null>(null); const [atomic, setAtomic] = useState(false); const [notice, setNotice] = useState('Two withdrawals each subtract ₹100.'); return <SimulationShell title="Lost-update simulator" instruction="Let both transactions read before either writes, then compare stale replacement with an atomic database update."><label><input type="checkbox" checked={atomic} onChange={e => { setAtomic(e.target.checked); setBalance(500); setA(null); setB(null); }} /> Use atomic UPDATE balance = balance - 100</label><Metrics rows={[[ 'Database balance', balance ], ['A local read', a ?? 'not read' ], ['B local read', b ?? 'not read' ]]} /><div className="sim-controls"><Action onClick={() => setA(balance)}>A reads</Action><Action onClick={() => setB(balance)}>B reads</Action><Action disabled={a === null} onClick={() => { setBalance(v => atomic ? v - 100 : a! - 100); setA(null); setNotice(atomic ? 'Database subtracts from the current value.' : 'A writes a replacement based on its earlier read.'); }}>A writes withdrawal</Action><Action disabled={b === null} onClick={() => { setBalance(v => atomic ? v - 100 : b! - 100); setB(null); setNotice(atomic ? 'Both withdrawals can produce ₹300.' : 'B can overwrite A’s change with ₹400: lost update.'); }}>B writes withdrawal</Action><ResetButton onClick={() => { setBalance(500); setA(null); setB(null); }} /></div><p role="status">{notice}</p></SimulationShell> }

type Request = { id: number; state: 'borrowed' | 'waiting' | 'complete' }
function ConnectionPool() { const [capacity, setCapacity] = useState(2); const [requests, setRequests] = useState<Request[]>([]); const borrowed = requests.filter(r => r.state === 'borrowed'); const waiting = requests.filter(r => r.state === 'waiting'); function finish() { const first = borrowed[0]; const next = waiting[0]; if (!first) return; setRequests(v => v.map(r => r.id === first.id ? { ...r, state: 'complete' } : next && r.id === next.id ? { ...r, state: 'borrowed' } : r)); } return <SimulationShell title="Database connection-pool simulator" instruction="Requests borrow a finite pool. When one returns its connection, the oldest waiting request can proceed."><Slider label="Pool capacity" value={capacity} min={1} max={5} onChange={v => { setCapacity(v); setRequests([]); }} /><Metrics rows={[[ 'Available', capacity - borrowed.length], ['Borrowed', borrowed.length], ['Waiting requests', waiting.length], ['Completed', requests.filter(r => r.state === 'complete').length]]} /><div className="sim-controls"><Action onClick={() => setRequests(v => [...v, { id: v.length + 1, state: borrowed.length < capacity ? 'borrowed' : 'waiting' }])}>Incoming request</Action><Action onClick={finish} disabled={!borrowed.length}>Complete / return connection</Action><ResetButton onClick={() => setRequests([])} /></div><ol>{requests.map(r => <li key={r.id}>Request {r.id} · {r.state}</li>)}</ol><p>Changing capacity resets the synthetic queue. Real pools add timeouts, validation and lifecycle rules; more connections do not automatically improve throughput.</p></SimulationShell> }

function StudentDashboard() {
  const [students, setStudents] = useState<Student[]>(seed)
  const [catalog, setCatalog] = useState([{ id: 1, name: 'Computer Science' }, { id: 2, name: 'Business' }])
  const [courses, setCourses] = useState([{ id: 1, code: 'DB201', capacity: 2 }])
  const [enrollments, setEnrollments] = useState<{ student: number; course: number }[]>([])
  const [id, setId] = useState(4)
  const [name, setName] = useState('Noor')
  const [email, setEmail] = useState('noor@example.edu')
  const [department, setDepartment] = useState(1)
  const [search, setSearch] = useState('')
  const [departmentName, setDepartmentName] = useState('Arts')
  const [courseId, setCourseId] = useState(1)
  const [courseCode, setCourseCode] = useState('WEB101')
  const [capacity, setCapacity] = useState(2)
  const [notice, setNotice] = useState('Use the same keys across student, department, course and enrollment tables.')
  function studentWrite(update: boolean) {
    if (!name.trim() || !email.includes('@')) { setNotice('Rejected: enter a name and email.'); return }
    if (!catalog.some(value => value.id === department)) { setNotice('Rejected: department foreign key is missing.'); return }
    if (students.some(value => value.email === email && (!update || value.id !== id))) { setNotice('Rejected: email must be unique.'); return }
    const exists = students.some(value => value.id === id)
    if (exists !== update) { setNotice(update ? 'No student matched the update.' : 'Rejected: student primary key already exists.'); return }
    const student = { id, name: name.trim(), email: email.trim(), department }
    setStudents(values => update ? values.map(value => value.id === id ? student : value) : [...values, student])
    setNotice(update ? 'Student update committed.' : 'Student insert committed.')
  }
  function enroll() {
    const student = students.find(value => value.id === id)
    const course = courses.find(value => value.id === courseId)
    if (!student || !course) { setNotice('Enrollment rolled back: a student or course key is missing.'); return }
    if (enrollments.some(value => value.student === id && value.course === courseId)) { setNotice('Enrollment rolled back: duplicate student/course pair. Seat count is unchanged.'); return }
    if (enrollments.filter(value => value.course === courseId).length >= course.capacity) { setNotice('Enrollment rolled back: no course seat remains.'); return }
    setEnrollments(values => [...values, { student: id, course: courseId }])
    setNotice('Enrollment committed: pair and seat count changed together.')
  }
  return <SimulationShell title="Integrated Student Management dashboard" instruction="Use four related synthetic tables. Every operation checks a meaningful rule; no SQL or Java executes in the browser.">
    <div className="jn-grid"><NumberField label="Student ID" value={id} min={1} max={999} onChange={setId} /><TextField label="Student name" value={name} onChange={setName} /><TextField label="Student email" value={email} onChange={setEmail} /><NumberField label="Student department ID" value={department} min={1} max={999} onChange={setDepartment} /><TextField label="Search student name" value={search} onChange={setSearch} /></div>
    <div className="sim-controls"><Action onClick={() => studentWrite(false)}>Add student</Action><Action onClick={() => studentWrite(true)}>Update student</Action><Action onClick={() => { if (enrollments.some(value => value.student === id)) { setNotice('Delete rejected: enrollment references this student.'); return } const found = students.some(value => value.id === id); setStudents(values => values.filter(value => value.id !== id)); setNotice(found ? 'Student deleted.' : 'No student matched.'); }}>Delete student</Action></div>
    <div className="table-scroll"><table><thead><tr><th>Student ID</th><th>Name</th><th>Email</th><th>Department</th></tr></thead><tbody>{students.filter(value => value.name.toLowerCase().includes(search.toLowerCase())).map(value => <tr key={value.id}><td>{value.id}</td><td>{value.name}</td><td>{value.email}</td><td>{catalog.find(d => d.id === value.department)?.name}</td></tr>)}</tbody></table></div>
    <div className="jn-grid"><TextField label="New department name" value={departmentName} onChange={setDepartmentName} /><NumberField label="Selected department ID" value={department} min={1} max={999} onChange={setDepartment} /></div>
    <div className="sim-controls"><Action onClick={() => { if (!departmentName.trim() || catalog.some(value => value.name === departmentName.trim())) { setNotice('Department name must be nonblank and unique.'); return } const next = Math.max(0, ...catalog.map(value => value.id)) + 1; setCatalog(values => [...values, { id: next, name: departmentName.trim() }]); setDepartment(next); setNotice('Department inserted with key ' + next); }}>Add department</Action><Action onClick={() => { if (students.some(value => value.department === department)) { setNotice('Department delete rejected: student foreign key references it.'); return } const found = catalog.some(value => value.id === department); setCatalog(values => values.filter(value => value.id !== department)); setNotice(found ? 'Department deleted.' : 'No department matched.'); }}>Delete department</Action></div>
    <p>Departments: {catalog.map(value => value.id + ' = ' + value.name).join(' · ') || 'none'}</p>
    <div className="jn-grid"><NumberField label="Selected course ID" value={courseId} min={1} max={999} onChange={setCourseId} /><TextField label="New course code" value={courseCode} onChange={setCourseCode} /><NumberField label="New course capacity" value={capacity} min={1} max={10} onChange={setCapacity} /></div>
    <div className="sim-controls"><Action onClick={() => { if (!courseCode.trim() || courses.some(value => value.code === courseCode.trim())) { setNotice('Course code must be nonblank and unique.'); return } const next = Math.max(0, ...courses.map(value => value.id)) + 1; setCourses(values => [...values, { id: next, code: courseCode.trim(), capacity }]); setCourseId(next); setNotice('Course inserted with key ' + next); }}>Add course</Action><Action onClick={() => { if (enrollments.some(value => value.course === courseId)) { setNotice('Course delete rejected: enrollments reference it.'); return } const found = courses.some(value => value.id === courseId); setCourses(values => values.filter(value => value.id !== courseId)); setNotice(found ? 'Course deleted.' : 'No course matched.'); }}>Delete course</Action><Action onClick={enroll}>Enroll selected student / course</Action></div>
    <ul>{courses.map(value => <li key={value.id}>Course {value.id} · {value.code} · {enrollments.filter(pair => pair.course === value.id).length}/{value.capacity} seats used</li>)}</ul>
    <p>Enrollment pairs: {enrollments.map(value => '(' + value.student + ', ' + value.course + ')').join(', ') || 'none'}</p>
    <p role="status">{notice}</p>
    <ResetButton onClick={() => { setStudents(seed); setCatalog([{ id: 1, name: 'Computer Science' }, { id: 2, name: 'Business' }]); setCourses([{ id: 1, code: 'DB201', capacity: 2 }]); setEnrollments([]); setId(4); setDepartment(1); setCourseId(1); setNotice('Reset all four tables.'); }} />
  </SimulationShell>
}

const registry: Record<string, () => ReactElement> = {
  'table-explorer': TableExplorer, 'key-relationships': KeyRelationships, 'sql-crud': () => <Crud />, 'sql-joins': JoinExplorer, 'index-search': IndexSearch,
  'jdbc-pipeline': Pipeline, 'driver-types': DriverTypes, 'jdbc-url': UrlBuilder, 'connection-lifecycle': ConnectionLifecycle,
  'statement-comparison': () => <StatementComparison />, 'parameter-binding': () => <StatementComparison binding />,
  'resultset-cursor': Cursor, 'sql-null': SqlNull, 'batch-processing': Batch,
  'auto-commit': () => <Transactions autoCommitOnly />, transactions: () => <Transactions />, savepoints: () => <Transactions savepoints />,
  isolation: Isolation, 'lost-update': LostUpdate, 'connection-pool': ConnectionPool, 'student-dashboard': StudentDashboard,
}
export function Chapter10Lab({ id }: { id: string }) { const Lab = registry[id]; return Lab ? <Lab /> : <p role="status">Unknown Chapter 10 lab: {id}</p> }
