import { springFrames } from './SpringFrames'
import { BufferView,AliasHeap,HotMethod,ShiftRegister } from './Machines'
import { ReductionTree,Monitor,Cursor } from './Pipelines'
import type { ReactNode } from 'react'
import { bars,bits,cells,line,stack,wires } from './Drawing'

type Frame=(step:number)=>ReactNode
const fill=(values:(string|number)[],n:number)=>cells(values.map((v,i)=>i<n?v:'·'),n-1)
const chain=(names:string[],s:number)=>wires(names.slice(0,-1),names.slice(1),names.slice(1).map((_,i)=>i<s?i:-1),Math.max(0,s-1))

// A message travels between actors, including return trips to earlier actors.
// Put the carrier on the actor's lane so it stays aligned at every width.
function message(actors:string[],positions:number[],payload:string[],step:number){
  return <div className="ex-message">
    {actors.map(name=><span key={name}>{name}</span>)}
    <div><b style={{width:100/actors.length+'%',transform:'translateX('+100*positions[step]+'%)'}}>{payload[step]}</b></div>
  </div>
}

const basics:Record<string,Frame>={
  'native-host':s=>cells(['Main.cpp',s?'Windows x64':'—',s===2?'PE · .exe':'—'],s,['Source','Target','Binary']),
  'bytecode-host':s=>cells(['Main.java',s?'javac':'—',s===2?'CA FE BA BE':'—'],s,['Source','Tool','Class header']),
  'thread-life':s=>cells([['NEW','RUNNABLE','Paused','RUNNABLE','TERMINATED'][s],s?'used':'available',['no','eligible','waiting','eligible again','ended'][s]],s===1?1:2,['State','start()','CPU']),
  'jvm-path':s=>message(['Disk','JVM','Host'],[0,1,1,1,2],['.class','load','data','execute','JNI'],s),
  archive:s=>s===2?cells(['Application.jar'],0):line(['Classes','Assets','Manifest'],s?[0,1,2]:[],s?['ZIP entries']:[]),
  'run-java':s=>message(['Editor','JDK','JVM','CPU'],[0,1,1,2,3],['.java','check','bytes','execute','native'],s),
  println:s=>s<2?wires(['System.out'],['PrintStream A'],[0],s):cells(['48','65','6C','6C','6F','…'],[0,1,2,3,4]),
  compile:s=>message(['Editor','Compiler','JVM','Console'],[0,1,1,2,2,2,3],['.java','check','.class','load','init','main','Hello'],s),
  parents:s=>stack(['Application','Platform','Bootstrap'],s+1,'lookup'),
  hotspot:s=><HotMethod calls={[1,4,5,9][s]}/>,
  'int-range':s=>bits([-2147483648,0,2147483647][s],32,1),
  overflow:s=><>{bits(s===2?2147483648:2147483647,32,1)}{s===1&&cells(['+ 1','carry → sign'],1)}</>,
  widen:s=>cells(['byte','short','int','long','float','double'].map((v,i)=>i===s?v+' −5':v),s),
  'char-code':s=>cells([['char','int','long','float','double'][s],[16,32,64,32,64][s],["'A'",65,'65L','65.0f','65.0'][s]],2,['Type','Bits','Value']),
  narrow:s=><>{bits(130,s===0?32:8,s===2?1:s===0?24:0)}{s===2&&cells(['−128','+ 2','−126'],2)}</>,
  promote:s=>bits(10,s?32:8),
  'sum-types':s=>line([10,20],s?[0,1]:[1],s?[30]:[]),
  'null-guard':s=>cells(['false',s?'skipped':'length()'],s,['name != null','right operand']),
  'and-test':s=>fill(['true','2 > 0','true'],s+1),
  shift:s=><><ShiftRegister distance={s===2?1:0}/>{s===1&&cells(['4 → 8','1 → 2','0 enters'],[0,1,2])}</>,
  parse:s=>cells(['"85"',s?85:'—',s===2?90:'—'],s,['String','int','+5']),
  marks:s=>cells([85,90,75,80,95],s,['[0]','[1]','[2]','[3]','[4]']),
  allocate:s=>wires(['numbers'],[s===2?'0 · 0 · 0 · 0':'int[4]'],[s?0:-1]),
  alias:s=>wires(['a','b'],[s===2?'A[0] = 99':'array A'],[0,0],s===0?1:-1),
  clone:s=>wires(['a','b'],['Array A','Copy B'],[0,s?1:-1],s===0?0:s===1?1:-1),
  row:s=>wires(['M[0]','M[1]'],['Row A',s===2?'B · index 0':'Row B'],[0,1],s?1:-1),
  method:s=>cells([s?'10':'—',s===2?'20':'—',s===2?'30':'—'],s,['a','b','return']),
  varargs:s=>s===0?cells([10,20,30]):s===1?wires(['values'],['10, 20, 30'],[0]):bars([['+10',10],['+20',30],['+30',60]],60),
  grade:s=>message(['Read','Check','Store','Report'],[0,1,2,3,3,3],['80, 90','2 valid','int[2]','85','grade','85.00'],s)
}

const references:Record<string,Frame>={
  'student-ref':s=><AliasHeap target={0} phase={s}/>,
  classroom:s=>message(['Person','Student','Classroom','Policy'],[1,0,1,1,2,3],['new','name','roll','marks','add','grade'],s),
  'class-scope':s=>cells(['create()','Student','Class','Nested'],s,['Frame','Heap','Metadata','Type']),
  escape:s=>wires([s===3?'main.result':'main',s>=2?'returned':'create'],[s===0?'—':s===3?'println → 85':'A · score 85'],[s>=2?0:-1,s===1?0:-1],s>=2?0:1),
  'constructor-fields':s=>wires(s?['roll · 101','studentName · Amit']:['roll','studentName'],s===2?['rollNumber = 101','name = Amit']:['rollNumber = 0','name = null'],s===2?[0,1]:[-1,-1]),
  chaining:s=>stack(['Student(int)','Student(int, String)'],[1,2,2,1][s],s>=2?'print':'enter'),
  'bank-encapsulation':s=>cells([30,s?'30 ≤ 100':'pending',s===2?70:100],s,['Withdraw','Check','Private balance']),
  dispatch:s=>wires([['Animal a','a → Dog','a.sound()','Dog receiver'][s]],['Animal.sound',s===3?'Dog.sound runs':'Dog.sound'],[s<2?0:1],0),
  upcasting:s=>wires(['dog','animal'],['Dog #1'],[0,s?0:-1],s===1?1:-1),
  'object-lifecycle':s=>wires(['Root'],[['Allocated','Live','Unreachable','Eligible','Free'][s]],[s<2?0:-1]),
  resources:s=>cells([['Opening','Open','Leaving','Closed'][s],s===3?'called':'pending'],s===3?1:0,['Session','close()']),
  'two-ints':s=>line([10,20],s?[0,1]:[],s===2?[30]:[]),
  'three-ints':s=>line([10,20,30],s?[0,1,2]:[],s===2?[60]:[]),
  doubles:s=>line([2.5,3.5],s?[0,1]:[],s===2?['6.0']:[]),
  'fixed-sender':s=>wires(['Service'],['EmailSender'],[s?0:-1]),
  'sender-interface':s=>chain(['Service','MessageSender','Implementation'],s),
  pair:s=>cells(s===0?['K','V']:s===1?['Integer','String']:[101,'Amit'],s===0?-1:[0,1],['Key','Value']),
  'generic-method':s=>cells([s===2?'String':'T',s?'void':'—',s===2?'"Java"':'—'],s,['Type variable','Return','Argument']),
  bound:s=>cells([7.5,['T','T extends Number','Number','doubleValue()','double'][s],s===4?'7.5':'—'],s===4?2:s?1:0,['Input','Available type or call','Result']),
  'page-18':s=>chain(['main','Student A','name C','String'],s),
  'page-26':s=><HotMethod calls={[1,4,5,9][s]}/>,
  'page-32':s=>cells([['Loaded','Verified','Prepared','Linked','Initialized'][s],s<2?'—':s===4?25:0],s<2?0:1,['Class','static count']),
  'page-41':s=>wires(['a','b'],['count = '+(2-s)],[s?-1:0,s===2?-1:0]),
  'page-48':s=>wires(['Old.child'],['Young Node'],[s?0:-1],s===2?0:-1),
  'page-59':s=>cells([s?'gone':'live',s===2?'reference':s===3?'drained':'empty',s===3?'closed':'open'],[0,0,1,2][s],['Strong link','Queue','Handle']),
  'page-63':s=>chain(['Live class','cache','ArrayList','byte[]'],s),
  'page-66':s=>chain(['Manager','Listener','Owner','Data'],s),
  'page-78':s=>bars([['Root',1],['Cache',s?1:0],['Payload',s===2?30:0,' MiB']],30),
  'page-90':s=>cells([['com.example.school.app.Main','com/example/school/app/Main.class','out/com/example/school/app/Main.class'][s]],0,[['Binary name','Relative file','Classpath root + relative file'][s]]),
  'page-101':s=>chain(['main','Inner','Outer','100'],s),
  'page-109':s=>cells([s<2?100:'gone',s?100:'—',s===3?100:'—'],[0,1,0,2][s],['Local','Capture','Result']),
  'page-155':s=>message(['Input','Parser','List','Service'],[0,1,2,3],['"85"','85','[85]','85 ✓'],s),
  'page-166':s=>wires(['language'],['Java'],[0],s?0:-1),
  'page-187':s=>message(['javac','JVM','Caller'],[0,0,1,2],['a + b','indy','link','Amit85'],s),
  'page-214':s=>s===1?bars([['1',1],['12',12],['123',123]],123):cells(s?[123]:['1','2','3'],0),
  'page-221':s=>message(['int','Factory','Wrapper'],[0,1,2,2,0],['10','valueOf','cached','intValue','10 + 0'],s),
  'page-229':s=>wires([['Integer x','x.intValue()','NullPointerException'][s]],['null'],[s?-1:0]),
  'page-250':s=>wires([s===3?'Integer read fails':'List<Integer>',s?'Number view?':'no alias'],[s<2?'10, 20':'10, 20, 3.14'],[0,s>1?0:-1],s===1||s===2?1:0),
  'page-270':s=>wires([['Object · 7','set(Object)','(Integer) 7','Integer · 7'][s]],['Bridge','set(Integer)'],[s===3?1:0]),
  'page-278':s=>cells([s?'100':'—',s>1?'(String) 100':'—',s===3?'Cast failed':'—'],[0,0,1,2][s],['List slot','Typed read','Result']),
  'page-284':s=>message(['CSV','Parse','Storage','Report'],[0,1,1,2,2,3],['Amit,85','split','85','record','save','85.0'],s)
}

const operations:Record<string,Frame>={
  division:s=>cells([['enter','10 / 0','throw','skipped','exited','exited'][s],['—','—','ArithmeticException','search','caught','handled'][s],s===5?'runs':'waiting'],[0,0,1,0,1,2][s],['Try block','Exception','After']),
  unwind:s=>stack(['main','A','B','C'],[2,3,4,4,1,1][s],s===3?'throws':s===4?'searching':s===5?'caught':'executes'),
  utf8:s=>message(['Folder','File','Memory'],[0,1,1,2,2],['notes','create','48 69','decode','Hi'],s),
  partial:s=><>{cells(s===0?['—','—','—','—']:s===1?['41','42','43','44']:['45','42','43','44'],s===0?[]:s===1?[0,1,2,3]:[0])}{cells([['41 42 43 44 45','45','EOF next','write 1','EOF'][s],s===0?'—':s===4?'41 42 43 44 45':'41 42 43 44'],s===4?1:0,['Input / action','Copied bytes'])}</>,
  bytebuffer:s=><BufferView phase={[0,1,2,4,5][s]}/>,
  bucket:s=><>{bits(s===2?12:2236,16,s===2?12:0)}{cells([['hashCode = 2236','2236 XOR 0 = 2236','2236 & 15 = 12'][s]],0)}</>,
  lambda:s=>line([10,5],s?[0,1]:[],s===2?[15]:[]),
  sam:s=>cells([s?'int, int':'Calculator',s>=2?'a + b':'—',s===3?'10 + 5 = 15':'—'],[0,0,1,2][s],['Contract','Lambda','Invocation']),
  linkage:s=>message(['Compiler','Class file','Runtime'],[0,0,1,2,2],['lambda','target','metadata','link','7'],s),
  greeting:s=>wires([['Greeting','greet(String)','name → print','greet("Amit")'][s]],['void',s===3?'Hello Amit':'Lambda'],[s<2?0:1]),
  conflict:s=>wires([['A or B?','C · ambiguous','C overrides','A.super.show()','return to C'][s]],['A.show','B.show'],[s>=3?0:-1]),
  'even-stream':s=>line([1,2,3],s?[1]:[0,1,2],s===2?[20]:[]),
  infinite:s=><>{fill([1,2,3,4,5],[1,2,2,5][s])}{cells([s<2?'unbounded':s===2?5:0],0,['Remaining demand'])}</>,
  lazy:s=><>{line([1,2,3],s===3?[1]:[0,1,2],s===3?[2]:[])}{cells([['filter(even)','deferred','count()','count = 1'][s],s===3?3:0],0,['Pipeline','Predicate calls'])}</>,
  flatten:s=>line(['[A,B]','[]','[C]'],[[],[0],[1,2],[0,1,2]][s],[[],['A','B'],['C'],['A','B','C']][s]),
  reduction:s=><ReductionTree seed={0} step={s}/>,
  pattern:s=>wires(['42','Java'],[s===3?'length = 4':'String text'],[-1,s>=2?0:-1],s===1?0:1),
  orders:s=>line([200,'Pending',100],s?[0,2]:[0,1,2],s===2?[300]:s===3?[200]:[]),
  report:s=>message(['Source','Function','Result'],[0,1,1,2,2],['input','length','1, 4','first 1','record'],s),
  reentrant:s=><>{stack(['outer','inner'],[1,2,2,1,0][s],s===1?'entering':s===3?'inner released':'owns lock')}{bars([['Hold count',[1,1,2,1,0][s]]],2)}</>,
  join:s=>message(['Worker','Join','Main'],[0,0,0,1,2],['start','42','done','return','42'],s),
  publish:s=>cells([42,s>0?'true':'false',['—','—','ready = true','data = 42'][s]],[0,1,2,2][s],['data','volatile ready','reader']),
  monitor:s=><Monitor phase={s}/>,
  take:s=>line(['A','B','C'],s===2?[1,2]:[0,1,2],s===2?['B','C']:s?['A','B','C']:[])
}

const service:Record<string,Frame>={
  'driver-call':s=>message(['Java','Driver','Database'],[0,1,2],['query','bind','SELECT'],s),
  'result-cursor':s=>s===0?cells([7,'Amit'],0,['id','name']):<Cursor position={s-1}/>,
  parameter:s=>message(['Java','JDBC','Database'],[0,1,1,2,0],['id 7','bind','request','lookup','Student'],s),
  'hello-request':s=>message(['Browser','Tomcat','Servlet'],[0,1,2,2,0],['GET','route','doGet','Hello','200'],s),
  'servlet-life':s=>cells([s?'S1':'Class',['loaded','allocated','ready','doGet','destroyed'][s],s===3?1:0],s===3?2:1,['Instance','Container state','Active requests']),
  tomcat:s=>message(['Network','Container','Servlet'],[0,1,1,1,2,0],['GET','Engine','Host','Context','Wrapper','HTML'],s),
  'sql-request':s=>message(['HTTP','DAO','Pool','DB'],[0,1,1,2,3],['GET','find','SQL','borrow','row'],s),
  'request-trip':s=>message(['Client','Web','Service','Data'],[0,0,1,1,2,3,0],['URL','GET','map','id 7','find','row','200'],s),
  'mvc-list':s=>message(['Browser','Filter','Controller','View'],[0,1,2,2,3,0],['GET','check','list','model','JSP','HTML'],s),
  rollback:s=>cells([s<2?'Student':'Neha',['transient','managed','dirty','flushed','discard session'][s],s===3?'pending':s===4?'rolled back':'—'],s>=3?2:1,['Object','Context','DB write']),
  merge:s=>wires(['Caller','Session'],[s<2?'A':'A · Neha',s===3?'B · Neha':'—'],[0,[0,-1,-1,1][s]]),
  'tx-end':s=>cells([s>1?90:'A',['transient','managed','dirty','flushed','ended'][s],s===3?'UPDATE':s===4?'commit / rollback':'—'],s<3?1:2,['Entity','State','Transaction']),
  factory:s=>cells([s===0?'settings':s===5?'closed':'F1',s<2?'—':s<4?'S1':'closed',s<3?'—':s===3?'T1':'ended'],[0,0,1,2,1,0][s],['Factory','Session','Transaction']),
  'orm-read':s=>message(['Session','Mapping','JDBC'],[0,1,2,0],['find','table','SQL','Student'],s),
  'field-map':s=>chain(['id','student_id','SQL','row 7'],s),
  roadmap:s=>line(['Java','Data','Web','Tests','Service','Ship'],[s],[['Student.java','SELECT','Spring Boot','verified','enroll()','release'][s]]),
  compiler:s=>cells(['Hello.java',s?'javac Hello.java':'—',s===2?'Hello.class':'—'],s,['Input','Command','Output']),
  execution:s=>message(['Class','JVM','OS','CPU'],[0,1,1,1,2,3],['bytes','load','main','print','write','execute'],s),
  security:s=>wires([['GET /students','Session role','ADMIN?'][s]],['Filter chain','Role check','Allow / deny'],[s]),
  hardwired:s=>chain(['Car','new','PetrolEngine'],s),
  container:s=>chain(['Container','Engine','Car'],s),
  'data-layer':s=>wires([['PreparedStatement','JdbcTemplate','Student entity','findById(101)'][s]],['SQL + bindings','RowMapper','ORM mapping','Repository'],[s]),
  ...springFrames
}

export const playback:Record<string,Frame>={...basics,...references,...operations,...service}

