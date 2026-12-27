import { BufferView,BucketMap } from './Machines'
import { ReductionTree,Monitor } from './Pipelines'
import { bars,cells,line,outcome,range,stack,wires,type Experiments } from './Drawing'


export const execution:Experiments={
  division:['Choose the divisor',range(-4,4,0),n=><>
    {wires(['10 / '+n],['Continue try','catch'],[n?0:1])}
    {outcome(n?'Integer division returns '+(Math.trunc(10/n))+'. The catch is skipped.':'ArithmeticException skips the next statement in try.',!n)}</>],
  unwind:['Move the nearest matching catch',['main','A','B','C'],i=>{
    const frames=['main','A','B','C']
    return <>{stack(frames,i+1,'catch')}{outcome((3-i)+' discarded frame(s). Control resumes in '+frames[i]+'.')}</>
  }],
  utf8:['Encode file contents',['Hi','é','☕','😀'],i=>{
    const bytes=Array.from(new TextEncoder().encode(['Hi','é','☕','😀'][i]))
    return <>{cells(bytes.map(v=>v.toString(16).toUpperCase()),-1,bytes.map((_,j)=>'byte '+j))}
      {outcome(bytes.length+' UTF-8 bytes · '+[2,1,1,2][i]+' UTF-16 code units in Java.')}</>
  }],
  partial:['Write the last read',['bytesRead','buffer.length'],i=><>
    {line(['E','B','C','D'],i?[0,1,2,3]:[0],i?['E','B','C','D']:['E'])}
    {outcome(i?'EBCD includes three stale bytes from ABCD.':'Only slot zero was filled by the second read.',!!i)}</>],
  bytebuffer:['Switch buffer mode',['put × 3','flip','get','clear'],i=><>
    <BufferView phase={[1,2,3,5][i]}/>
    {outcome(['Three writes advance position to 3.','The old position becomes the new limit.','Reading A advances position by one.','clear restores the full writable range. The old bytes remain.'][i])}</>],
  bucket:['Choose a power-of-two capacity',['8 slots','16 slots','32 slots'],i=><BucketMap power={i}/>],
  lambda:['Swap the lambda body',['a + b','a − b','a × b'],i=><>
    {line([10,5],[0,1],[[15,5,50][i]])}{outcome('The arguments stay 10 and 5. The implementation now returns '+[15,5,50][i]+'.')}</>],
  sam:['Check Calculator compatibility',['(a,b) → a+b','a → a','(a,b) → true'],i=><>
    {cells([i===1?1:2,i===2?'boolean':'int'],i===1?0:1,['parameters','return type'])}
    {outcome(['Matches calculate(int,int).','One argument cannot fill two slots.','A boolean is not an int result.'][i],!!i)}</>],
  linkage:['Invoke a lambda call site',['First use','Later use'],i=><>
    {wires(['invokedynamic', 'bootstrap'],['bootstrap','linked target'],i?[1,-1]:[0,1],0)}
    {outcome(i?'The linked call site can reuse its target.':'The bootstrap method supplies the target for this site.')}</>],
  greeting:['Pass a name to greet',['Amit','Neha','Empty'],i=><>
    {cells([['Amit','Neha','""'][i],'Hello '+['Amit','Neha',''][i],'void'],1,['input','printed','return'])}
    {outcome('The console changes. There is no String result to assign.')}</>],
  conflict:['Resolve two default methods',['No override','A.super','B.super'],i=><>
    {wires(['C.show()'],['A.show()','B.show()'],[i-1])}
    {outcome(i?'The override explicitly chooses '+(i===1?'A':'B')+'.':'Unrelated defaults conflict. C must override show().',!i)}</>],
  'even-stream':['Filter before multiplying',['Even','Odd','Above 2'],i=>{
    const keep=[[1],[0,2],[2]][i]
    return <>{line([1,2,3],keep,keep.map(j=>(j+1)*10))}{outcome(keep.length+' element(s) reach map. Each is multiplied by ten.')}</>
  }],
  infinite:['Limit an unbounded source',range(0,7,5),n=><>
    {cells([...Array.from({length:n},(_,i)=>i+1),'…'],Array.from({length:n},(_,i)=>i))}
    {outcome(n?'Only the first '+n+' elements are requested. The remaining sequence is never materialized.':'limit(0) yields an empty stream.')}</>],
  lazy:['Start evaluation',['No terminal','findFirst','count'],i=><>
    {bars([['Tested',[0,2,3][i]],['Passed',i?1:0]],3)}
    {outcome(['Pipeline construction tests nothing.','The first even number is 2. Element 3 is skipped.','All three elements are tested. The count is 1.'][i])}</>],
  flatten:['Choose the middle list',['[]','[X]','[X,Y]'],i=>{
    const mid=['X','Y'].slice(0,i)
    return <>{line(['[A,B]','['+mid+']','[C]'],i?[0,1,2]:[0,2],['A','B',...mid,'C'])}
      {outcome('flatMap emits '+(3+i)+' values. map would retain three groups.')}</>
  }],
  reduction:['Change the reduction identity',['0','1','10'],i=>{
    const seed=[0,1,10][i]
    return <><ReductionTree seed={seed}/>
      {outcome(i?'Each of four partitions adds '+seed+'. A sequential fold would give '+(36+seed)+'.':'Zero is neutral. Four partitions and one fold both give 36.',!!i)}</>
  }],
  pattern:['Match instanceof String',['42','"Java"','null'],i=><>
    {wires(['Object value'],['String text','No binding'],[i===1?0:1])}
    {outcome(i===1?'Inside the branch text.length() returns 4.':'The pattern fails, so text cannot be read here.')}</>],
  orders:['Set a minimum paid order',range(0,250,100),n=>{
    const paid=[100,200].filter(v=>v>=n)
    return <>{line([100,'pending 400',200],paid.map(v=>v===100?0:2),paid)}
      {outcome('Sum '+paid.reduce((a,b)=>a+b,0)+' · '+(paid.length?'max = Optional[200]':'max = Optional.empty'))}</>
  }],
  report:['Change the source order',['A first','Java first','Empty'],i=><>
    {line(i===2?[]:i?['Java','A']:['A','Java'],[0,1],i===2?[]:i?[4,1]:[1,4])}
    {outcome('findFirst → '+['Optional[1]','Optional[4]','Optional.empty'][i]+'. A sum would ignore order.')}</>],
  reentrant:['Trace monitor ownership',['outer','inner','Exit inner','Exit outer'],i=><>
    {stack(['outer()','inner()'],[1,2,1,0][i],'owns monitor')}
    {bars([['Hold count',[1,2,1,0][i]]],2)}
    {outcome(i===3?'Count reaches zero. A competitor may enter.':'The same thread retains the monitor.')}</>],
  join:['When does main inspect result?',['After start','After join','Timed out'],i=><>
    {wires(['worker · 42'],['main reads'],[i===1?0:-1])}
    {outcome(i===1?'Successful termination observed. The write of 42 is visible.':'Completion is not established. Do not rely on reading 42.',i!==1)}</>],
  publish:['Place the volatile write',['After data','Before data','Plain flag'],i=><>
    {cells(i===1?['ready = true','data = 42']:['data = 42','ready = true'],i===2?-1:i===1?0:1,['write 1','write 2'])}
    {outcome(['Seeing volatile ready = true publishes the earlier data write.','The later data write is outside the publication guarantee.','A plain flag alone supplies no happens-before edge.'][i],!!i)}</>],
  monitor:['Wake a waiting consumer',['notify','Release','Reacquire','Recheck'],i=><>
    <Monitor phase={i+2}/>
    {outcome(['notify does not release the lock.','After unlock, the consumer can compete.','wait returns with the monitor held.','Test the condition again before removing anything.'][i])}</>],
  take:['Take from a FIFO queue',range(0,4,1),n=><>
    {line(['A','B','C'],[0,1,2].filter(j=>j>=n),['A','B','C'].slice(n))}
    {outcome(n===4?'The fourth take blocks until an item arrives.':n?'Removed '+['A','B','C'].slice(0,n).join(', ')+' in arrival order.':'The head is A.')}</>],
  roadmap:['Choose the next milestone',['Build','Distribute','Operate'],i=><>
    {wires([['Build','Distribute','Operate'][i]],[['Boot application','Service boundary','Release health'][i]],[0])}
    {outcome(['Wire a tested student service.','Separate enrollment and decide how requests cross the boundary.','Deploy a packaged service and check its health.'][i])}</>],
  compiler:['Compile Hello.java',['Valid','Missing brace'],i=><>{wires(['Hello.java'],['Hello.class','Diagnostic'],[i])}{outcome(i?'Correct the syntax before running a new build.':'The output contains bytecode. main has not run.',!!i)}</>],
  execution:['Follow a running method',['Interpreted','JIT compiled'],i=><>{wires(['Bytecode'],['Interpreter','Native code'],[i])}{outcome(i?'The CPU can execute the compiled method directly.':'The CPU executes the interpreter, which reads bytecodes.')}</>],
  security:['Open a protected page',['Anonymous','Wrong role','Reader'],i=><>{cells([['none','signed in','signed in'][i],['—','denied','reader'][i],[401,403,200][i]],i,['Session','Role check','Example HTTP'])}{outcome(['This example requests sign-in.','Authenticated but forbidden, HTTP 403.','The request reaches the controller.'][i],i<2)}</>],
  hardwired:['Change the available engine',['Petrol','Electric only'],i=><>{wires(['new PetrolEngine()'],['Petrol','Electric'],[i?-1:0])}{outcome(i?'The hard-coded constructor cannot select Electric.':'The dependency is fixed in Car.',!!i)}</>],
  container:['Resolve Engine beans',['One','Two','One primary'],i=><>{wires(['Car(Engine)'],['Petrol','Electric'],[i===1?-1:i===2?1:0])}{outcome(['One candidate resolves.','Two equally eligible beans are ambiguous.','The primary Electric bean wins.'][i],i===1)}</>],
  'data-layer':['Who maps the result?',['JDBC','JdbcTemplate','JPA'],i=><>{wires(['Result row'],['Caller','RowMapper','Provider'],[i])}{outcome(['Read columns explicitly.','A callback extracts values.','Entity mappings guide hydration.'][i])}</>]
}
