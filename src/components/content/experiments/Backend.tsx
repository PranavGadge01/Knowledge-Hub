import { Cursor,ServletRoute,Dispatch,Transaction,Mediation } from './Pipelines'
import {bars,cells,line,outcome,range,stack,wires,type Experiments} from './Drawing'

export const backend:Experiments={
  'driver-call':['Prepare a SELECT',['Bound ID','Missing binding','Closed connection'],i=><>
    {cells([i===2?'closed':'open',i===2?'—':i?'unset':7,i?'blocked':'executed'],[2,1,0][i],['Connection','Parameter 1','Query'])}
    {outcome(['The driver executes with parameter 7.','The driver needs a value for parameter 1.','The closed connection cannot prepare this query.'][i],!!i)}</>],
  'result-cursor':['Move the ResultSet cursor',['Before first','next()','next() again'],i=><>
    <Cursor position={i}/>
    {outcome(['Call next before reading columns.','true · getString("name") returns Amit.','false · there is no current row to read.'][i],i!==1)}</>],
  parameter:['Bind student ID',range(6,9,7),n=><>
    {cells([6,7,8],[n-6],['Neha','Amit','Ada'])}
    {outcome('setInt(1, '+n+') → '+(n===9?'0 rows. next() is false.':['Neha','Amit','Ada'][n-6]+'. The SQL template stays fixed.'))}</>],
  'hello-request':['Send a request',['GET /hello','POST /hello','GET /other'],i=><>
    {wires(['Router'],['doGet','Unsupported','No mapping'],[i])}
    {outcome(['200 · Hello','405 · this servlet implements only GET.','404 · this app has no matching route.'][i],!!i)}</>],
  'servlet-life':['Requests to one servlet instance',range(0,8,3),n=><>
    {bars([['init',1],['service',n],['destroy',0]],8)}
    {outcome('After successful init, service runs once per request here. destroy waits for shutdown.')}</>],
  tomcat:['Match the request path',['/student-app/students','/other/students','/student-app/help'],i=><>
    <ServletRoute request={i}/>
    {outcome(['The context consumes /student-app. The wrapper matches /students.','No /other context is deployed in this model.','The context matches, but no /help mapping exists.'][i],!!i)}</>],
  'sql-request':['Trace an ID from HTTP to SQL',['7','abc','99'],i=><>
    {cells([['7','abc','99'][i],i===1?'skipped':'borrowed',i===1?'—':i===2?0:1],i===1?0:2,['id','connection','rows'])}
    {outcome(['Amit becomes the response model.','400 before a connection is borrowed.','Valid parameter, no matching row. The controller returns 404.'][i],!!i)}</>],
  'request-trip':['Find the source of latency',range(0,200,60,' ms SQL'),n=><>
    {bars([['Network',30,' ms'],['App',15,' ms'],['Database',n,' ms']],200)}
    {outcome('Sequential example · '+(45+n)+' ms total. '+(n>30?'The query dominates.':'Network time is at least as large as database time.'))}</>],
  'mvc-list':['Change the dispatch',['Forward','Redirect','Filter rejects'],i=><>
    <Dispatch mode={i}/>
    {outcome(['The same request carries Amit and Neha to the JSP.','The browser creates another request. The attribute does not follow it.','The filter stops the chain before the controller builds the list.'][i],!!i)}</>],
  rollback:['Inspect the insert',['persist','flush','rollback'],i=><>
    {cells(['Neha',i===1?'Neha':'—','—'],i,['Object A','Transaction','Committed'])}
    {outcome(['Insert queued in this model.','The transaction sees its own uncommitted insert.','The insert is undone. Rollback does not rewind Java fields.'][i])}</>],
  merge:['Edit a detached object after merge',['Merge A','Edit A','Edit B'],i=><>
    {wires(['Caller · A','Session · B'],[i===1?'A · Ada':'A · Neha',i===2?'B · Ada':'B · Neha'],[0,1],i===1?0:1)}
    {outcome('A remains detached. The managed name at flush is '+(i===2?'Ada':'Neha')+'.')}</>],
  'tx-end':['Finish a transaction',['Flush','Commit','Rollback'],i=><>
    <Transaction stage={i}/>
    {outcome(['Flush sends the update. The committed value is still 70.','The committed score becomes 90.','The database stays at 70. Discard stale session state.'][i])}</>],
  factory:['Open concurrent requests',range(1,5,2),n=><>
    {wires(Array.from({length:n},(_,j)=>'Request '+(j+1)),Array.from({length:n},(_,j)=>'Session '+(j+1)),Array.from({length:n},(_,j)=>j))}
    {outcome('One shared SessionFactory creates '+n+' independent session'+(n===1?'':'s')+'.')}</>],
  'orm-read':['Look up Student 7 twice',['Same session','Clear first','No row'],i=><>
    {bars([['find calls',2],['SELECTs',i?2:1]],2)}
    {outcome(['The second lookup finds the managed instance.','Clearing removes the first-level entry. The second read queries again.','No entity is managed after a miss. Both reads query in this model.'][i])}</>],
  'field-map':['Choose the ID mapping',['student_id','id'],i=><>
    {wires(['Student.id'],['student_id','name'],[i?-1:0])}
    {outcome(i?'The table has no id column. The mapping needs correction.':'The Java field maps to students.student_id.',!!i)}</>],
  'manual-wiring':['Construct stores manually',['Share S1','Create twice'],i=><>
    {wires(['Student service','Report service'],['Store S1','Store S2'],[0,i])}
    {outcome('student.store == report.store → '+(!i)+'. The listener chose the object identities.')}</>],
  'spring-wiring':['Change store scope',['Singleton','Prototype'],i=><>
    {wires(['Student bean','Report bean'],i?['S1','S2']:['S1 in context'],[0,i])}
    {outcome(i?'Two resolutions create distinct stores at injection time.':'One bean definition in this context yields a shared instance.')}</>],
  'student-store':['Resolve StudentService',['All present','No store','No factory'],i=><>
    {stack(['StudentService','StudentStore','SessionFactory'],[3,1,2][i],'resolving')}
    {outcome(['The store can use F1.','The constructor is missing its store.','The store cannot be built, so the dependent service also fails.'][i],!!i)}</>],
  'report-store':['Replace the reporting dependency',['Shared store','Reporting replica'],i=><>
    {wires(['Student → S1',i?'Report → S2':'Report → S1'],['Factory F1','Factory F2'],[0,i],1)}
    {outcome(i?'Report reads through F2. StudentService stays on F1.':'Both dependency chains reach the same factory.')}</>],
  'compile-path':['Supply javac with',['JDK only','Spring classpath'],i=><>
    {wires(['ApplicationContext'],['JDK classes','spring-context'],[i?1:-1])}
    {outcome(i?'The compiler can resolve the imported interface.':'An import names a type. It does not download its JAR.',!i)}</>],
  'run-path':['Remove a runtime entry',['None','Probe directory','Spring JAR'],i=><>
    {wires(['Launcher','Probe'],['LibraryProbe','Spring type'],[i===1?-1:0,i? -1:1],i===1?0:1)}
    {outcome(['The class literal resolves.','The launcher cannot locate the main class.','Loading the referenced type fails at runtime despite successful compilation.'][i],!!i)}</>],
  'cold-cache':['Resolve a release version',['Online','Offline','Local hit'],i=><>
    {wires(['Requested JAR'],['Local repository','Remote repository'],[i===1?-1:i?0:1])}
    {outcome(['A miss fetches the JAR and stores a local copy.','An offline miss cannot fetch the artifact.','The cached release can be reused.'][i],i===1)}</>],
  dependency:['Set dependency scope',['compile','test','runtime'],i=><>
    {line(['compile','test','runtime'],[[0,1,2],[1],[1,2]][i],[['all three','tests only','tests + runtime'][i]])}
    {outcome(['Available when compiling and running the app and tests.','Production code cannot rely on this dependency.','Main code cannot compile against this entry alone.'][i])}</>],
  cached:['Repeat a cached release build',range(1,6,3),n=><>
    {bars([['Initial fetch',1],['Cache hits',n-1]],6)}
    {outcome('One download for '+n+' builds, assuming unchanged coordinates and an intact local repository.')}</>],
  'left-path':['Order equal-depth dependencies',['A first','B first'],i=><Mediation first={i}/>],
  'right-path':['Change the path through B',['Transitive','Direct 2.0','Exclude A’s parser'],i=><>
    {cells([i===2?'excluded':2,i===1?1:2],i?1:0,['1.0 depth','2.0 depth'])}
    {outcome(['At equal depth A was declared first.','The direct declaration is nearer than A’s transitive 1.0.','Only the path through B remains. Check compatibility with A.'][i])}</>]
}
