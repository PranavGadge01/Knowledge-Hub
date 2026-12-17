import type { Assessment, Assignment, InterviewQuestion, OutputChallenge, Question } from '../../../types'

export const interview: InterviewQuestion[] = [
  ['What repetitive JDBC work does Hibernate reduce?','It maps values between rows and objects, generates mapped SQL and tracks managed identities/changes. We still design SQL access patterns, schema and transactions.',1],
  ['How do Hibernate and Jakarta Persistence differ?','Jakarta Persistence specifies annotations and API contracts. Hibernate is a provider implementing them and offering additional APIs.',2],
  ['Does @Entity immediately create a database row?','No. It defines a mapped type. An object becomes managed through operations such as persist/load, and SQL/commit have separate timing.',3],
  ['Why can IDENTITY change insert timing?','The database generates the ID during insertion, so Hibernate can need an early INSERT to obtain it. Not every persist is merely deferred until commit.',4],
  ['Can a SessionFactory be shared between servlet threads?','Yes; it is designed as a thread-safe shared factory. A Session is not thread-safe and belongs to a bounded unit of work.',5],
  ['Must every non-locking SELECT always have an explicit transaction?','That absolute claim is incorrect. Some reads are permitted outside one, but an explicit transaction is a good predictable application boundary and locks/writes require appropriate transactions.',6],
  ['What does merge return?','A managed instance containing copied state. The detached argument remains detached; later edits to that argument are not automatically tracked.',7],
  ['Why can two finds return the same Java reference?','The persistence context maintains one managed instance per entity identity. This is first-level identity reuse, not universal query caching.',8],
  ['Can rollback undo flushed SQL?','Yes, within the database transaction. Flush is synchronization, not commit. Java object field values are not automatically rewound.',9],
  ['Why can bulk HQL leave stale objects?','Bulk DML updates rows directly and bypasses ordinary per-entity state tracking. Flush appropriately and clear/refresh affected context data.',10],
  ['Which side owns a Department–Student link?','The Student mapping with department_id owns the foreign-key relationship. The mappedBy collection is inverse. Keep both Java directions consistent.',11],
  ['Does EAGER guarantee one SQL query?','No. It requires availability in the fetch plan; secondary selects may still produce N+1 behavior. Inspect actual SQL.',12],
  ['How do JDBC batching and batch fetching differ?','JDBC batching groups compatible writes. Batch fetching groups selected lazy association reads. Their settings and limitations differ.',13],
  ['Why is schema update not a migration strategy?','It cannot infer every rename/backfill or provide a reviewed migration history and recovery plan. Use deliberate versioned changes, then validate mapping.',14],
  ['Does @Version alone detect an old browser form?','Only if the edit contract carries/checks the original version or preserves its intended comparison. Loading the latest entity and blindly applying old form fields can hide the stale form.',15],
].map(([question,answer,section],index)=>({id:`java-advanced-13-interview-${index+1}`,question:String(question),answer:String(answer),sectionAnchor:`section-13-${section}`}))

const choices: [string,string[],number,string][] = [
  ['Which layer talks to the database driver beneath Hibernate?',['JDBC','JSP','CSS','A browser cookie'],0,'Hibernate uses JDBC for relational database communication.'],
  ['Which name belongs to the persistence specification?',['HikariCP','Jakarta Persistence','MySQL Connector/J','Tomcat JSP compiler'],1,'Jakarta Persistence defines contracts; Hibernate implements them.'],
  ['Where is field access selected in our Student mapping?',['By @Id on the field','By the database password','By a GET request','By String name'],0,'Annotation placement establishes the default access strategy.'],
  ['What does an unpersisted new Student represent?',['A committed row','A removed row','A transient Java object','A shared second-level cache'],2,'A new object is not automatically managed or stored.'],
  ['Which object can safely be shared as a factory?',['One Session','One ResultSet','One transaction','SessionFactory'],3,'Factory services are thread-safe; individual units of work are not.'],
  ['After merge(detached), which reference should be edited?',['Always the detached argument','The returned managed reference','The servlet instance','The cookie value'],1,'Merge copies state and returns a managed instance; it does not reattach the argument.'],
  ['Flush succeeded. What is still possible before commit?',['Rollback of that transactional SQL','Guaranteed visibility to every reader','Automatic schema deletion','Every Java edit is rewound'],0,'Flush is not commit and Java object state is separate.'],
  ['What can cause SQL before commit?',['Only a browser refresh','Only closing Tomcat','Explicit/automatic flush or generated identity needs','A CSS change'],2,'SQL timing depends on operations, identifiers and flush rules.'],
  ['HQL normally names what?',['Only physical table names','Entity types and mapped properties','HTML elements','Session IDs'],1,'The provider translates the entity query to SQL.'],
  ['What does mappedBy identify?',['A Java association property on the owning side','The database account','A JDBC URL','Always a SQL column name'],0,'It points to the property mapping the same relationship.'],
  ['When should Enrollment be an entity?',['Never','Only with Spring','When the link has data such as grade or date','Whenever CSS uses a grid'],2,'An association with its own attributes needs explicit modeling.'],
  ['Ten departments plus one students query for each means how many queries?',['1','10','20','11'],3,'Under the described fetch plan, one initial query plus ten association queries is eleven.'],
  ['Which fix is usually more deliberate than making everything eager?',['Load the screen’s required data within a bounded service operation','Hide all exceptions','Share a Session globally','Disable constraints'],0,'Choose projections/fetch plans for the actual use case and inspect SQL.'],
  ['Which schema action can destroy existing rows at startup?',['validate','none','create','A read-only DTO'],2,'Create recreates mapped schema; it is for disposable data.'],
  ['What should follow a failed versioned update?',['Ignore the failure','Roll back, reload and resolve the conflict','Share the same failed Session forever','Delete the version field'],1,'An optimistic conflict is a business decision, not silent success.'],
]
export const quiz: Question[] = choices.map(([question,options,correct,explanation],index)=>({id:`java-advanced-13-quiz-${index+1}`,question,options,correct,explanation}))
export const assignments: Assignment[] = [
  {id:'java-advanced-13-assignment-1',title:'Map Student by hand',description:'Draw a Java Student, its row and annotation effects. Add an enum, LocalDate and an embedded address. Explain each stored column.',difficulty:'Beginner'},
  {id:'java-advanced-13-assignment-2',title:'Trace a rollback',description:'Persist, flush and roll back in an isolated test. Assert no row through a fresh Session and record Java field values separately.',difficulty:'Intermediate'},
  {id:'java-advanced-13-assignment-3',title:'Prove merge copies',description:'Detach a Student, edit it, merge it, then assert the returned reference differs and only managed changes are tracked.',difficulty:'Intermediate'},
  {id:'java-advanced-13-assignment-4',title:'Measure N+1',description:'Seed ten departments, count SELECTs for lazy iteration, then compare a fetch join, batch fetching and a DTO projection. Record row volume as well as count.',difficulty:'Advanced'},
  {id:'java-advanced-13-assignment-5',title:'Synchronize an association',description:'Demonstrate inverse-only versus owning-side edits. Introduce an Enrollment entity with a unique pair constraint and grade.',difficulty:'Intermediate'},
  {id:'java-advanced-13-assignment-6',title:'Resolve concurrent edits',description:'Load one student in two Sessions, save the first, then observe the version conflict. Extend the edit form to carry/check its original version.',difficulty:'Advanced'},
  {id:'java-advanced-13-assignment-7',title:'Review a migration',description:'Write and test a versioned rename/backfill migration with existing data. Explain why hbm2ddl update cannot infer the business intent.',difficulty:'Intermediate'},
  {id:'java-advanced-13-assignment-8',title:'Verify the complete web evolution',description:'Build the WAR, run isolated tests, then run the README MySQL/Tomcat smoke checklist. Compare each JDBC feature with its Hibernate equivalent and record actual evidence.',difficulty:'Advanced'},
]
export const challenges: OutputChallenge[] = [
  {id:'java-advanced-13-output-1',title:'Identity lookup',code:'Student a = session.find(Student.class, 101L);\nStudent b = session.find(Student.class, 101L);\nSystem.out.println(a == b);',output:'true (assuming row 101 exists in this context)',explanation:'The persistence context maintains one managed identity. This does not promise every HQL query is skipped.',sectionAnchor:'section-13-8'},
  {id:'java-advanced-13-output-2',title:'Merge reference',code:'// a is detached, row exists, transaction active\nStudent b = session.merge(a);\nSystem.out.println(a == b);',output:'false for this detached-instance scenario',explanation:'Merge copies state into a managed instance. The detached argument remains detached.',sectionAnchor:'section-13-7'},
  {id:'java-advanced-13-output-3',title:'Flushed then rolled back',code:'// row 101 initially says Old; transaction active\nsession.find(Student.class, 101L).setName("New");\nsession.flush();\ntransaction.rollback();\n// fresh Session/transaction reads row 101',output:'Old',explanation:'UPDATE executed inside the rolled-back transaction. Its Java object can still contain New.',sectionAnchor:'section-13-9'},
]
const assessment: Assessment = {quiz, interview, assignments, challenges,assignmentInstruction:'All questions, answers and exercises in this assessment are supplementary teaching additions. The original six source pages provide explanations, not a recoverable assessment bank.'}
export default assessment
