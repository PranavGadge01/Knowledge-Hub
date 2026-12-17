export type EntityState = 'absent' | 'transient' | 'managed' | 'detached' | 'removed'
export type EntityModel = {
  state: EntityState; object: string | null; managed: string | null; snapshot: string | null;
  committed: string | null; working: string | null; active: boolean; open: boolean;
  pending: string[]; sql: string[]; message: string; merged: boolean;
}
export function initialEntity(): EntityModel {
  return { state: 'absent', object: null, managed: null, snapshot: null, committed: null, working: null,
    active: false, open: true, pending: [], sql: [], merged: false,
    message: 'Create Student A, begin a transaction, then persist. Assigned ID 101 keeps INSERT deferred in this model.' }
}
export type EntityAction = 'create'|'begin'|'persist'|'modify'|'flush'|'commit'|'rollback'|'detach'|'merge'|'remove'|'find'|'refresh'|'clear'|'close'|'open'
export function entityAction(s: EntityModel, a: EntityAction): EntityModel {
  const fail = (message: string): EntityModel => ({...s, message})
  if (a === 'create') return s.object !== null ? fail('Student A already exists. Reset to create a fresh object.') : {...s,state:'transient',object:'Pranav',message:'new Student(101, "Pranav") creates Java object A only. No database row.'}
  if (a === 'open') return s.open ? fail('A Session is already open. Close it before opening a fresh context.') : {...s,open:true,managed:null,snapshot:null,pending:[],merged:false,message:'A new Session has an empty persistence context. Existing Java objects remain detached.'}
  if (!s.open) return fail('Session is closed. Open a new Session first.')
  if (a === 'begin') return s.active ? fail('Transaction already active.') : {...s,active:true,working:s.committed,message:'Transaction begun. Its uncommitted row starts from the committed database state.'}
  if (a === 'close') return {...s,open:false,active:false,managed:null,snapshot:null,pending:[],merged:false,working:s.committed,state:s.object === null?'absent':s.state==='transient'?'transient':'detached',message:'Session closed; managed objects become detached. This model rolls back an unfinished transaction. Always end transactions explicitly in Java.'}
  if (a === 'detach' || a === 'clear') return s.managed === null ? fail('No managed object to detach.') : {...s,state:'detached',managed:null,snapshot:null,pending:[],merged:false,message:'Object detached. Future field edits are not tracked. This simplified one-object model drops unflushed work for it; already executed SQL remains transactional.'}
  if (a === 'modify') {
    if (s.object === null) return fail('Create or find Student 101 first.')
    const name = s.object === 'Pranav' ? 'Updated' : 'Pranav'
    if (s.state === 'removed') return fail('Object is marked for removal; roll back or reset before editing.')
    return {...s,object:name,managed:s.state==='managed'&&!s.merged?name:s.managed,message:s.state==='managed'&&!s.merged?'A is managed. Its field changed; dirty checking will compare it with the snapshot at flush. No SQL has run yet.':'Only detached/transient A changed. Hibernate is not tracking this object. After merge, managed B is a different reference.'}
  }
  if (a === 'find') {
    if (s.managed !== null && s.state!=='removed') return {...s,message:'find(Student, 101) returns the same managed reference. No new SELECT in this identity lookup.'}
    const row=s.active?s.working:s.committed
    if (row===null) return {...s,sql:[...s.sql,'SELECT ... FROM students WHERE id=101 → no row'],message:'find returns null: there is no visible row for ID 101.'}
    return {...s,state:'managed',object:row,managed:row,snapshot:row,merged:false,sql:[...s.sql,'SELECT ... FROM students WHERE id=101'],message:'A row became a managed Java object. This Session now holds the identity Student#101.'}
  }
  if (!s.active && ['persist','merge','remove','refresh','flush','commit','rollback'].includes(a)) return fail('Begin a transaction first for this experiment.')
  if (a === 'persist') {
    if(s.state!=='transient') return fail('persist expects a new transient object here. Use merge for a detached copy.')
    if(s.working!==null) return fail('ID 101 already exists. A duplicate assigned primary key would fail at flush.')
    return {...s,state:'managed',managed:s.object,snapshot:s.object,pending:['INSERT Student#101'],message:'A is now managed. INSERT is queued. An IDENTITY strategy could require an earlier INSERT; this lab uses assigned IDs.'}
  }
  if(a==='merge') {
    if(s.state!=='detached') return fail('Detach A and edit it before merge.')
    return {...s,state:'managed',managed:s.object,snapshot:s.working,merged:true,pending:s.working===null?['INSERT Student#101']:[],message:'merge(A) copied A into managed B and returned B. Original A remains detached; this display tracks B as the managed identity.'}
  }
  if(a==='remove') return s.managed===null ? fail('Load or persist a managed object first.') : {...s,state:'removed',pending:['DELETE Student#101'],message:'Managed object marked removed. The committed row still exists until a successful commit.'}
  if(a==='refresh') return s.managed===null || s.working===null ? fail('refresh needs a managed object with a visible database row.') : {...s,managed:s.working,object:s.merged?s.object:s.working,snapshot:s.working,pending:[],sql:[...s.sql,'SELECT ... FROM students WHERE id=101 (refresh)'],message:'refresh reloaded the row, replacing local field changes.'}
  if(a==='rollback') return {...s,active:false,working:s.committed,managed:null,snapshot:null,pending:[],merged:false,state:s.object===null?'absent':'detached',message:'Rollback undid transactional SQL. Java field values were not rewound. Discard the unit of work and reload in a fresh Session.'}
  if(a==='flush' || a==='commit') {
    const deleting=s.pending.some(p=>p.startsWith('DELETE')); const inserting=s.pending.some(p=>p.startsWith('INSERT'));
    const dirty=s.managed!==null&&s.managed!==s.snapshot
    const statement=deleting?'DELETE FROM students WHERE id=101':inserting?`INSERT INTO students(id,name) VALUES (101, '${s.managed}')`:dirty?`UPDATE students SET name='${s.managed}' WHERE id=101`:null
    const working=deleting?null:inserting||dirty?s.managed:s.working
    return {...s,working,sql:statement?[...s.sql,statement]:s.sql,pending:[],snapshot:s.managed,active:a==='commit'?false:s.active,committed:a==='commit'?working:s.committed,
      ...(a==='commit'&&s.state==='removed'?{managed:null,snapshot:null,merged:false,state:'detached' as const}:{}),
      message:a==='commit'?'Flush (if needed) then COMMIT succeeded. The committed rows now include this transaction. The Session remains open.':'Flush synchronized changes using SQL inside the transaction. The committed rows did not change. Rollback can still undo this work.'}
  }
  return s
}

export type RelationshipKind = 'many-to-one' | 'one-to-many' | 'one-to-one' | 'many-to-many'
export function flushAssociation(relation: RelationshipKind, linked: boolean, owningSideChanged: boolean, inverseChanged: boolean): { linked: boolean; sql: string; message: string } {
  if (!owningSideChanged) return { linked, sql: 'No association SQL.', message: inverseChanged ? 'Inverse-only edit: stored foreign key or join-table link is unchanged.' : 'No association changed; stored link is unchanged.' }
  const sql = relation === 'many-to-many'
    ? linked ? 'No INSERT: this student/course link is already stored.' : 'INSERT INTO enrollments(student_id,course_id) VALUES(101,7)'
    : relation === 'one-to-one'
      ? linked ? 'No UPDATE: Student#101 already owns Profile#7.' : 'UPDATE students SET profile_id=7 WHERE id=101'
      : linked ? 'No UPDATE: Student#101 already belongs to Department#7.' : 'UPDATE students SET department_id=7 WHERE id=101'
  return { linked: true, sql, message: inverseChanged ? 'Owning link is synchronized and both Java sides agree.' : 'Owning link is synchronized; the inverse Java side still needs synchronization.' }
}

export type FetchStrategy = 'lazy one by one' | 'eager secondary selects' | 'batch of 4' | 'fetch join'
export type FetchModel = { count: number; strategy: FetchStrategy; open: boolean; accessed: number; initialized: number; queries: number; message: string }
export function initialFetching(count = 10, strategy: FetchStrategy = 'lazy one by one'): FetchModel {
  const eager = strategy === 'eager secondary selects'
  const joined = strategy === 'fetch join'
  return { count, strategy, open: true, accessed: 0, initialized: eager || joined ? count : 0, queries: eager ? 1 + count : 1, message: eager ? 'Fresh load: one department query and one secondary SELECT per department initialize all collections.' : joined ? 'Fresh load: one join query initializes every shown collection.' : 'Fresh load: one department query; collections start uninitialized.' }
}
export function readCollection(s: FetchModel): FetchModel {
  if (s.accessed >= s.count) return { ...s, message: 'All collections in this load have already been read.' }
  if (s.accessed < s.initialized) return { ...s, accessed: s.accessed + 1, message: 'Read an initialized collection. No additional SQL, even if the Session has closed.' }
  if (!s.open) return { ...s, message: 'LazyInitializationException: this collection is uninitialized and its original Session is closed. Load fresh objects in a new Session.' }
  const initialized = s.strategy === 'batch of 4' ? Math.min(s.count, s.initialized + 4) : s.initialized + 1
  return { ...s, accessed: s.accessed + 1, initialized, queries: s.queries + 1, message: s.strategy === 'batch of 4' ? 'One secondary SELECT initializes up to four collections in this sequential batch model.' : 'One secondary SELECT initializes this collection.' }
}
