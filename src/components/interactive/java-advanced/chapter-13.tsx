import { useReducer, useState } from 'react'
import { Action, NumberField, Select, SimulationShell, TextField } from '../java-core-next/controls'
import { entityAction, initialEntity, flushAssociation, initialFetching, readCollection, type EntityAction, type FetchStrategy, type RelationshipKind } from './hibernate-model'

function Panel({ title, value }: { title: string; value: string }) {
  return <div className="lab-panel"><h5>{title}</h5><pre className="lab-log">{value}</pre></div>
}
function Lifecycle({ mode }: { mode: string }) {
  const [s, dispatch] = useReducer(entityAction, undefined, initialEntity)
  const actions: [EntityAction,string][] = [['create','Create Student A'],['begin','Begin transaction'],['persist','Persist A'],['find','Find ID 101'],['modify','Modify A'],['flush','Flush'],['commit','Commit'],['rollback','Rollback'],['detach','Detach'],['merge','Merge A → B'],['remove','Remove managed object'],['refresh','Refresh'],['clear','Clear context'],['close','Close Session'],['open','Open new Session']]
  return <SimulationShell title={mode==='student-dashboard'?'Hibernate Student Management dashboard':mode==='persist-merge'?'Persist versus merge: two Java references':'Student entity lifecycle and transaction workbench'} instruction="Follow the same Student#101 through Java memory, the Session and the database. Assigned IDs and one row make the timing explicit." className="advanced-lab">
    <div className="lab-controls">{actions.map(([action,label])=><Action key={action} onClick={()=>dispatch(action)}>{label}</Action>)}</div>
    <p className="lab-status" role="status">{s.message}</p>
    <div className="lab-grid">
      <Panel title="Java objects" value={s.object===null?'No Student objects':`A: Student(101, ${s.object})${s.merged?' · detached':''}${s.merged?`\nB: Student(101, ${s.managed}) · managed copy`: ''}\nTracked identity state: ${s.state}`} />
      <Panel title="Persistence context" value={`${s.open?'Session open':'Session closed'}\n${s.managed===null?'Empty':`Student#101 → ${s.merged?'B':'A'}\nname: ${s.managed}\nsnapshot: ${s.snapshot??'no row'}`}`} />
      <Panel title="Pending operations" value={[...s.pending,...(s.managed!==null&&s.managed!==s.snapshot&&s.state!=='removed'?['Dirty fields detected at next flush']:[])].join('\n')||'No queued changes'} />
      <Panel title="Executed SQL (history)" value={s.sql.join('\n')||'No SQL yet'} />
      <Panel title="Transaction-visible row" value={`${s.active?'Transaction active':'No active transaction'}\n${s.working===null?'No row':`101 | ${s.working}`}`} />
      <Panel title="Committed database rows" value={s.committed===null?'No committed row':`101 | ${s.committed}`} />
    </div><p className="lab-note">Conceptual execution model: no MySQL runs in the browser. find uses identity lookup; queries can flush earlier. Failed transactions should be discarded. Reset reloads only this lab.</p>
  </SimulationShell>
}
function Mapping({ mode }: { mode: string }) {
  const [entity,setEntity]=useState(true), [generated,setGenerated]=useState(false), [transient,setTransient]=useState(false)
  const [strategy,setStrategy]=useState('IDENTITY'), [next,setNext]=useState(101), [sql,setSql]=useState('No ID allocated yet.')
  return <SimulationShell title={mode==='identifiers'?'Identifier allocation experiment':'Student annotations and object-to-table mapping'} instruction="Change a mapping decision and inspect its effect. Column constraints still need database enforcement and input validation." className="advanced-lab">
    <div className="lab-controls"><label><input type="checkbox" checked={entity} onChange={e=>setEntity(e.target.checked)} />@Entity</label><label><input type="checkbox" checked={generated} onChange={e=>setGenerated(e.target.checked)} />@GeneratedValue</label><label><input type="checkbox" checked={transient} onChange={e=>setTransient(e.target.checked)} />@Transient on displayLabel</label><Select label="ID strategy" value={strategy} options={['IDENTITY','SEQUENCE','UUID','assigned']} onChange={setStrategy}/><Action onClick={()=>{setSql(!entity?'Not an entity: mapping is not registered.':!generated||strategy==='assigned'?'Application supplies ID 101; duplicate keys fail. INSERT may be deferred.':strategy==='IDENTITY'?`INSERT students ... → database generated ID ${next}. An early insert is needed to obtain it.`:strategy==='SEQUENCE'?`SELECT next sequence value → ${next}. INSERT can wait. Sequence support depends on the database; MySQL has no native SQL sequences.`:'UUID allocated in Java before INSERT. Choose a suitable column representation.');setNext(next+1)}}>Persist next object</Action><Action onClick={()=>{setNext(101);setSql('No ID allocated yet.')}}>Reset IDs</Action></div>
    <div className="lab-grid"><Panel title="Java mapping" value={`${entity?'@Entity\n@Table(name="students")\n':''}class Student {\n  @Id ${generated?'@GeneratedValue':''} Long id;\n  @Column(nullable=false, length=100) String name;\n  ${transient?'@Transient ':''}String displayLabel;\n}`} /><Panel title="Database shape" value={entity?`students\nid PRIMARY KEY${generated?' (generated)':' (assigned)'}\nname VARCHAR(100) NOT NULL${transient?'':'\ndisplayLabel VARCHAR(...)'}`:'No mapped table for this class.'}/></div><p className="lab-status" role="status">{sql}</p>
    <p className="lab-note">This is a mapping preview, not a dialect DDL generator. IDENTITY, SEQUENCE and UUID are different strategies; AUTO selects provider/database behavior.</p>
  </SimulationShell>
}
function Comparison() {
  const [step,setStep]=useState(0)
  const stages=['Choose Student ID 101','Bind ID parameter','Execute SELECT via JDBC','Read ResultSet and create Student','Return a usable Student']
  return <SimulationShell title="JDBC and Hibernate: follow the same read" instruction="Both paths still reach the same relational database. Step through the work and see who performs it." className="advanced-lab"><div className="lab-controls"><Action onClick={()=>setStep(Math.min(4,step+1))}>Next stage</Action><Action onClick={()=>setStep(0)}>Reset</Action></div><p className="lab-status" role="status">{step+1}. {stages[step]}</p><div className="lab-grid"><Panel title="JDBC application code" value={['long id = 101;','ps.setLong(1, id);','ResultSet rs = ps.executeQuery();','new Student(rs.getLong("id"), rs.getString("name"));','return student;'][step]}/><Panel title="Hibernate application / provider" value={['session.find(Student.class, 101L);','Hibernate binds the key using mapping metadata.','Hibernate asks JDBC to execute SQL.','Hibernate maps the row and registers identity in the context.','Returns managed Student or null.'][step]}/></div><p>Hibernate removes repetitive mapping code. You still choose transaction boundaries, validate input, handle failures and inspect SQL.</p></SimulationShell>
}
function Query() {
  const [query,setQuery]=useState('name filter'), [name,setName]=useState('Pra'), [page,setPage]=useState(0),[run,setRun]=useState(false)
  const students=['Pranav','Priya','Asha','Dev','Prajwal']; const matched=students.filter(n=>query==='name filter'?n.toLowerCase().includes(name.toLowerCase()):true);
  const hql=query==='name filter'?'select s from Student s where lower(s.name) like :name order by s.id':query==='count'?'select count(s) from Student s':'update Student s set s.name = :name where s.id = :id'
  return <SimulationShell title="HQL to SQL conceptual inspector" instruction="HQL uses entity and property names. Bind values separately; table names, columns and pagination syntax belong to SQL and the dialect." className="advanced-lab"><div className="lab-controls"><Select label="Operation" value={query} options={['name filter','count','bulk update']} onChange={v=>{setQuery(v);setRun(false)}}/><TextField label="Bound name value" value={name} onChange={v=>{setName(v);setRun(false)}}/><NumberField label="Zero-based page" value={page} min={0} max={3} onChange={setPage}/><Action onClick={()=>setRun(true)}>Execute modeled query</Action></div><div className="lab-grid"><Panel title="HQL" value={`${hql}\n:name = ${JSON.stringify(query==='name filter'?'%'+name.toLowerCase()+'%':name)}\nfirstResult=${page*2}, maxResults=2`} /><Panel title="Conceptual MySQL SQL" value={query==='name filter'?'SELECT ... FROM students WHERE lower(name) LIKE ? ORDER BY id LIMIT ? OFFSET ?':query==='count'?'SELECT count(*) FROM students':'UPDATE students SET name=? WHERE id=?'} /><Panel title="Result" value={!run?'Execute to inspect results.':query==='count'?String(students.length):query==='bulk update'?'Affected-row count returned. Bulk DML bypasses managed-object dirty checking. Clear/refresh stale context state afterward.':matched.slice(page*2,page*2+2).join('\n')||'Empty page'}/></div><p className="lab-note">Generated SQL is illustrative. Real SQL varies by mapping, dialect and Hibernate version; bulk DML also affects version and lifecycle semantics.</p></SimulationShell>
}
function Relationships() {
  const [relation, setRelation] = useState<RelationshipKind>('many-to-one')
  const [owner, setOwner] = useState(false)
  const [inverse, setInverse] = useState(false)
  const [cascade, setCascade] = useState(false)
  const [orphan, setOrphan] = useState(false)
  const [linked, setLinked] = useState(false)
  const [log, setLog] = useState('The stored association starts empty. Set the owning side, then flush.')
  const many = relation === 'many-to-many'
  const profile = relation === 'one-to-one'
  const target = many ? 'Course#7' : profile ? 'Profile#7' : 'Department#7'
  const graph = many
    ? 'Student#101.courses: ' + (owner ? '[Course#7]' : '[]') + '\nCourse#7.students: ' + (inverse ? '[Student#101]' : '[]')
    : profile
      ? 'Student#101.profile: ' + (owner ? 'Profile#7' : 'null') + '\nProfile#7.student: ' + (inverse ? 'Student#101' : 'null')
      : 'Student#101.department: ' + (owner ? 'Department#7' : 'null') + '\nDepartment#7.students: ' + (inverse ? '[Student#101]' : '[]')
  const storage = many ? 'enrollments(student_id,course_id)\n' + (linked ? '101 | 7' : 'no link') : 'students(id,' + (profile ? 'profile_id UNIQUE' : 'department_id') + ')\n101 | ' + (linked ? '7' : 'NULL')
  function changeRelation(value: RelationshipKind) { setRelation(value); setOwner(false); setInverse(false); setLinked(false); setCascade(false); setOrphan(false); setLog('Fresh mapping model: no stored association.') }
  function flush() { const outcome = flushAssociation(relation, linked, owner, inverse); setLinked(outcome.linked); setLog(outcome.sql + '\n' + outcome.message) }
  function remove() {
    setOwner(false); setInverse(false)
    if (!linked) { setLog('There is no stored link to remove.'); return }
    setLinked(false)
    setLog(many ? 'DELETE FROM enrollments WHERE student_id=101 AND course_id=7;\nOnly the association row is removed. The shared Course remains.' : orphan && relation === 'one-to-many' ? 'Remove Student from Department and synchronize Student.department.\nDELETE FROM students WHERE id=101; (orphan removal at flush)' : 'UPDATE students SET ' + (profile ? 'profile_id' : 'department_id') + '=NULL WHERE id=101;\nOnly the optional link is removed. The related entity remains.')
  }
  return <SimulationShell title="Relationships: ownership, cascade and orphan removal" instruction="Change Java sides, then flush. The owning side writes the link; inverse-only edits leave the stored association unchanged." className="advanced-lab">
    <div className="lab-controls"><Select label="Relationship" value={relation} options={['many-to-one','one-to-many','one-to-one','many-to-many']} onChange={changeRelation}/><label><input type="checkbox" checked={owner} onChange={event=>setOwner(event.target.checked)}/>Assign owner to {target}</label><label><input type="checkbox" checked={inverse} onChange={event=>setInverse(event.target.checked)}/>Synchronize inverse Java side</label><label><input type="checkbox" checked={cascade} onChange={event=>setCascade(event.target.checked)}/>Cascade PERSIST from selected parent</label><label><input type="checkbox" checked={orphan} disabled={relation!=='one-to-many'} onChange={event=>setOrphan(event.target.checked)}/>orphanRemoval (one-to-many)</label><Action onClick={flush}>Flush association</Action><Action onClick={()=>setLog(cascade?'persist(parent) cascades persist to new related entities. INSERTs are scheduled. This does not imply cascade REMOVE.':'Without cascade, explicitly persist new related entities; an unsaved-reference failure is otherwise possible.')}>Persist new graph</Action><Action onClick={remove}>Remove link and synchronize / flush</Action></div>
    <div className="lab-grid"><Panel title="Java graph" value={graph}/><Panel title="Relational storage" value={storage}/><Panel title="Mapping rule" value={many?'@ManyToMany + @JoinTable on Student owner\nmappedBy on Course inverse\nUse Enrollment entity when the link has date/grade.':profile?'Student.profile: @OneToOne + @JoinColumn(profile_id, unique=true)\nProfile.student: @OneToOne(mappedBy="profile")':'Student.department: @ManyToOne + @JoinColumn(department_id)\nDepartment.students: @OneToMany(mappedBy="department")'}/></div>
    <p className="lab-status" role="status">{log}</p><p>These examples allow a nullable link to illustrate unlinking. The complete project may require a department, in which case assign a replacement or follow an explicit deletion rule. Unchecking the assignment control does not delete stored data; the explicit remove action demonstrates that operation. Ownership, cascade and orphan removal answer separate questions.</p>
  </SimulationShell>
}
function Fetching() {
  const [s, setState] = useState(()=>initialFetching())
  const [generation, setGeneration] = useState(1)
  function fresh(count = s.count, strategy: FetchStrategy = s.strategy) { setState(initialFetching(count,strategy)); setGeneration(value=>value+1) }
  return <SimulationShell title="Lazy loading and N+1 query counter" instruction="A fresh load creates Department objects and their collections. Track which collections are initialized before closing the original Session." className="advanced-lab">
    <div className="lab-controls"><NumberField label="Departments (reloads objects)" value={s.count} min={1} max={20} onChange={value=>fresh(value)}/><Select label="Fetching strategy (reloads objects)" value={s.strategy} options={['lazy one by one','eager secondary selects','batch of 4','fetch join']} onChange={value=>fresh(s.count,value)}/><Action onClick={()=>setState(readCollection)}>Read next students collection</Action><Action disabled={!s.open} onClick={()=>setState(value=>({...value,open:false,message:'Original Session closed. Initialized collections remain usable; uninitialized collections cannot fetch through it.'}))}>Close Session</Action><Action onClick={()=>fresh()}>Load fresh objects in new Session</Action></div>
    <div className="lab-grid"><Panel title="Objects and query count" value={'Object load #'+generation+' · '+(s.open?'Session open':'Session closed')+'\nCollections read: '+s.accessed+'/'+s.count+'\nCollections initialized: '+s.initialized+'/'+s.count+'\nTotal SQL queries: '+s.queries}/><Panel title="Execution model" value={s.strategy==='fetch join'?'SELECT d.*, s.* FROM departments d LEFT JOIN students s ON ...\nOne joined result; repeated department columns increase volume.':s.strategy==='eager secondary selects'?'SELECT ... FROM departments\nThen one SELECT per students collection, during this modeled eager load.':s.strategy==='batch of 4'?'SELECT ... FROM departments\nSequential access loads up to four collections using one IN query.':'SELECT ... FROM departments\nEach first collection access can add one SELECT.'}/></div><p className="lab-status" role="status">{s.message}</p><p>Loading in a new Session creates fresh objects; it does not reattach the old detached collections. This model assumes no shared cache, distinct departments and batch size four. EAGER requires availability, not a single SQL query. Entity graphs specify a fetch plan; collection join fetching with pagination needs a deliberate plan.</p>
  </SimulationShell>
}
function Cache() {
  const [context,setContext]=useState(1), [loaded,setLoaded]=useState(false),[queries,setQueries]=useState(0),[log,setLog]=useState('No Student is managed.')
  return <SimulationShell title="Persistence-context identity and cache boundaries" instruction="Use identity lookup twice, then clear or replace the context. A query is not automatically skipped just because its entities are managed." className="advanced-lab"><div className="lab-controls"><Action onClick={()=>{setQueries(queries+(loaded?0:1));setLoaded(true);setLog(loaded?`find returns SAME object A${context}; no SELECT.`:`SELECT row 101; create managed object A${context}.`)}}>Find Student 101</Action><Action onClick={()=>{setQueries(queries+1);setLoaded(true);setLog(`HQL executes SELECT. Existing Student#101 resolves to A${context} if already managed; identity is preserved.`)}}>Run HQL selecting 101</Action><Action onClick={()=>{setLoaded(false);setContext(context+1);setLog('clear detached existing objects. Next find needs a row load; second-level cache is disabled in this model.')}}>Clear context</Action><Action onClick={()=>{setLoaded(false);setContext(context+1);setLog('New Session, new first-level context. A previously returned object remains detached.')}}>New Session</Action><Action onClick={()=>{setContext(1);setLoaded(false);setQueries(0);setLog('No Student is managed.')}}>Reset</Action></div><div className="lab-grid"><Panel title="Current context" value={loaded?`Student#101 → A${context}`:'Empty'} /><Panel title="SQL executed" value={String(queries)} /></div><p className="lab-status" role="status">{log}</p><p>Second-level cache is optional shared state configured by entity/region and provider. Query cache stores query result information and needs invalidation. Neither means every request can ignore the database.</p></SimulationShell>
}
function Locking() {
  const [version,setVersion]=useState(0),[a,setA]=useState<number|null>(null),[b,setB]=useState<number|null>(null),[name,setName]=useState('Pranav'),[log,setLog]=useState('Both editors must load before saving.')
  function save(who: 'A'|'B') { const loaded=who==='A'?a:b; if(loaded===null){setLog(`Editor ${who} must load first.`);return} if(loaded!==version){setLog(`UPDATE ... WHERE id=101 AND version=${loaded} affected 0 rows → optimistic-lock failure. Roll back, reload and resolve the conflict.`);return}setVersion(version+1);setName('Edited by '+who);setLog(`Editor ${who} saved; version ${version} → ${version+1}. A stale editor cannot silently overwrite it.`)}
  return <SimulationShell title="Two editors and optimistic locking" instruction="A @Version column detects conflicting writes. Load A and B, save A, then try B without reloading." className="advanced-lab"><div className="lab-controls"><Action onClick={()=>{setA(version);setLog('A loaded current row.')}}>A: load</Action><Action onClick={()=>{setB(version);setLog('B loaded current row.')}}>B: load</Action><Action onClick={()=>save('A')}>A: save</Action><Action onClick={()=>save('B')}>B: save</Action><Action onClick={()=>{setVersion(0);setA(null);setB(null);setName('Pranav');setLog('Both editors must load before saving.')}}>Reset</Action></div><div className="lab-grid"><Panel title="Committed row" value={`101 | ${name} | version ${version}`}/><Panel title="Editor snapshots" value={`A: ${a??'not loaded'}\nB: ${b??'not loaded'}`}/></div><p className="lab-status" role="status">{log}</p><p>Pessimistic locking instead asks the database to lock selected rows while a short transaction runs. It can block, time out or deadlock. Do not keep either transaction open while waiting for a person to edit a form.</p></SimulationShell>
}
function Schema() {
  const [mode,setMode]=useState('validate'), [schema,setSchema]=useState('old column name'),[rows,setRows]=useState(12),[log,setLog]=useState('Choose an action, then bootstrap.')
  return <SimulationShell title="Schema actions and migration choices" instruction="The mapping expects a name column; the existing schema has full_name. Observe effects on rows. This model intentionally refuses to infer a safe rename." className="advanced-lab"><div className="lab-controls"><Select label="hibernate.hbm2ddl.auto" value={mode} options={['none','validate','update','create','create-drop','migration']} onChange={setMode}/><Action onClick={()=>{if(mode==='validate')setLog(schema==='current'?'Validation succeeds; no schema mutation.':'Bootstrap fails: expected column name is missing. Existing rows stay untouched.');else if(mode==='none')setLog('No automatic schema action. Later SQL may fail if mapping and schema disagree.');else if(mode==='update')setLog('May add a new name column; cannot infer that full_name should be renamed. Data migration and constraints need deliberate scripts.');else if(mode==='migration'){setSchema('current');setLog('Reviewed migration renames full_name to name; preserves 12 rows, then validate checks mapping. Versioned scripts are reviewed and tested.')}else{setRows(0);setSchema('current');setLog('Drop/recreate destroyed the original rows. create-drop also drops mapped schema at shutdown.')}}}>Bootstrap / migrate</Action><Action onClick={()=>{if(mode==='create-drop'){setSchema('absent');setRows(0);setLog('Factory close dropped the schema.')}else setLog('No shutdown schema drop for this selected action.')}}>Close factory</Action><Action onClick={()=>{setSchema('old column name');setRows(12);setLog('Restored demonstration snapshot.')}}>Reset schema</Action></div><div className="lab-grid"><Panel title="Schema state" value={schema}/><Panel title="Surviving rows" value={String(rows)}/></div><p className="lab-status" role="status">{log}</p></SimulationShell>
}
function StudentDashboard() {
  const [selected, setSelected] = useState('Student CRUD / lifecycle')
  const [generation, setGeneration] = useState(0)
  const panels = ['Student CRUD / lifecycle', 'Department / Course relationships', 'Student query', 'Fetching and query count']
  return <div className="advanced-lab">
    <h4>Hibernate Student Management dashboard</h4>
    <p>Explore the same application's student records, related departments/courses, querying and fetching. Each panel is an independent browser-local teaching model with its own data and Session state. A commit in the lifecycle panel does not change the query or relationship panels. The downloadable application supplies the integrated runtime.</p>
    <div className="lab-controls" aria-label="Student dashboard panels">{panels.map(panel=><button key={panel} type="button" className="button" aria-pressed={selected===panel} onClick={()=>setSelected(panel)}>{panel}</button>)}<Action onClick={()=>setGeneration(value=>value+1)}>Reset all dashboard models</Action></div>
    <div key={generation}>
      <div hidden={selected!==panels[0]}><Lifecycle mode="crud"/></div>
      <div hidden={selected!==panels[1]}><Relationships/></div>
      <div hidden={selected!==panels[2]}><Query/></div>
      <div hidden={selected!==panels[3]}><Fetching/></div>
    </div>
  </div>
}
export function Chapter13Lab({ id }: { id: string }) {
  const [generation,setGeneration]=useState(0)
  if (id==='student-dashboard') return <StudentDashboard/>
  if (['lifecycle','crud','dirty-checking','flush-commit','persist-merge'].includes(id)) return <div><Action onClick={()=>setGeneration(generation+1)}>Reset complete lifecycle</Action><Lifecycle key={generation} mode={id}/></div>
  if (['mapping','annotations','identifiers'].includes(id)) return <Mapping mode={id}/>
  if(id==='jdbc-vs-hibernate') return <Comparison/>
  if(id==='hql') return <Query/>
  if(['relationships','ownership','join-table','cascade','orphan-removal'].includes(id)) return <Relationships/>
  if(['fetching','n-plus-one','fetch-strategies'].includes(id)) return <Fetching/>
  if(['identity','cache'].includes(id)) return <Cache/>
  if(id==='optimistic-locking') return <Locking/>
  if(id==='schema') return <Schema/>
  return <p role="status">Unknown Hibernate lab: {id}</p>
}
