import { Roots } from './Machines'
import type { ReactNode } from 'react'
import { bars,cells,line,stack,wires } from './Drawing'

type Diagram=(selection:number)=>ReactNode

// The two snapshots use the same scales, so learners can see the change.
const storage:Record<string,Diagram>={
  '3':i=>wires(['main()','Student A','Student.class','native code'],['Frame',i===4?'GC eligible':'Heap','Metaspace','Code cache'],[0,1,2,3],i===4?1:i),
  '7':i=>cells([i?'null':'p',i?'eligible':'freed'],1,['pointer','allocation']),
  '9':i=>wires(['T1.local','T2.local'],['A · score '+(i===2?90:80)],[0,0],i===2?-1:i),
  '10':i=>cells([i?'paused':'2 + 3 → 5',i?'A.score → 85':'paused'],i,['T1 · iadd','T2 · getfield']),
  '14':i=>i?line([10,20],[0,1],[30]):wires(['operand · 30'],['local[0]','local[1]'],[1]),
  '20':i=>cells(['lock','class','fields','padding'],i),
  '21':i=>i===2?wires(['T1','T2'],['Object A'],[0,0]):bars([['T1 cursor',i?1:3],['T2 cursor',i?3:1]],5),
  '23':i=>wires(['Class metadata'],['PermGen','Metaspace'],[i]),
  '25':i=>wires(['a',i?'c':'b'],['Pool literal','new String'],[0,i]),
  '28':i=>cells(['Student',i===1?1:0,i===2?101:'—'],i,['Class','count','s1.roll']),
  '38':i=><Roots isolated={!!i}/>,
  '42':i=>cells([...('ABCDEFGH')].map((c,j)=>i===2&&![0,2,3,6].includes(j)?'·':c),i?[0,2,3,6]:[]),
  '43-2':i=>line(['A','B','C','D'],[0,2],i?['A','C']:[]),
  '46':i=>wires(['Object A'],['Eden','Survivor · age 1','Old'],[i]),
  '50':i=><div className="gc-strips">{['App','GC 1','GC 2'].map((t,j)=><div key={t}><b>{t}</b>{Array.from({length:8},(_,n)=>
    <i key={n} data-running={j===0?(i===2?n!==2:n<2||n>=(i?4:6)):j===1?n>=2&&n<(i===1?4:6):i===1&&n>=2&&n<4}/>)}</div>)}</div>,
  '51':i=>i?cells(['O','F','H','H','S','F'],[2,3]):cells(['E','E','S','O','O','F'],[5]),
  '54':i=>wires(['Reference'],['Retained','GC may clear','get() = null'],[[0,1,1,2][i]]),
  '81':i=>bars([['Occupied',i?25:96,' MiB'],['Free',i?103:32,' MiB']],128),
  '95':i=>wires(['Nested type'],['Class','Outer object','Enclosing block','Expression'],[i]),
  '98':i=>cells([i?'yes':'no','no'],i,['Nested instance needed','Outer instance needed']),
  '134':i=>i===3?bars([['After GC 1',24,' MiB'],['After GC 2',26,' MiB']],32):wires(['main',i===2?'returned':'create'],['Stack frame','Student A'],i===0?[0,-1]:i===1?[0,1]:[1,-1]),
  '163':i=>cells(i?['4A','61','76','61']:['00','4A','00','61','00','76','00','61'],i?[0,1,2,3]:[1,3,5,7]),
  '166-2':i=>wires(['saved','language'],['Java','Java Programming'],[0,1],i),
  '169':i=>wires([i===2?'c':'a',['b','c','d'][i]],['Pooled','Object C','Object D'],[[0,0],[0,1],[1,2]][i]),
  '182':i=>cells(i?['Amit','int','int']:['text','text','text'],i?[1,2]:[],['Name','Roll','Marks']),
  '190':i=>cells([...Array.from('Java'),...Array(12).fill('·')],Array.from({length:i?12:4},(_,j)=>i?j+4:j)),
  '206':i=>i?wires(['b','copy'],['Integer · 10'],[0,0]):cells([10,10],1,['a','copy']),
  '210':i=>wires(i?['boolean','char']:['int','double'],i?['Boolean','Character']:['Integer','Double'],[0,1]),
  '225':i=>wires(['a','b'],i?['1000 · A','1000 · B possible']:['cached 100'],[0,i]),
  '234':i=>cells([i?'Box<String>':'Object box',i?'rejected':'100',i?'—':'cast fails'],i?1:2,['Storage','Write','Read String']),
  '245':i=>wires([i?'String':'Integer'],['Number'],[i?-1:0]),
  '249':i=>wires([i?'List<Integer>':'Integer'],[i?'List<Number>':'Number'],[i?-1:0]),
  '259':i=>wires(i?['Integer 7']:['List<Integer>'],i?['List<Object>']:['Number n'],[0]),
  '267':i=>wires(['Box<Integer>','Box<String>'],i?['Box.class']:['Integer','String'],[0,i?0:1]),
  '280':i=>wires(i?['Long id']:['Student'],i?['Optional<Student>']:['save(entity)'],[0]),
  '294':i=>cells(['Amit',i?'Integer 85':'"85"',i===2?'added':'—'],i,['Name','Score','Records']),
  '75-tool-323':i=>i?bars([['Threads t₁',12],['Threads t₂',28]],32):bars([['Heap t₁',90,' MiB'],['Heap t₂',25,' MiB']],100),
  '75-tool-325':i=>bars([['Live instances',i?240:100],['Requests',50]],250),
  '75-tool-326':i=>i?wires(['Root','Manager'],['Manager','Listener'],[0,1]):bars([['Shallow',1,' MiB'],['Retained',31,' MiB']],32),
  '75-tool-327':i=>bars([['Allocation rate',i?10:95,' MB/s'],['GC pause',i?45:0,' ms']],100)
}

const concepts:Record<string,Diagram>={

  'JVM architecture explorer':i=>wires([['Define','Instance','Metadata','Frame','Instruction','Native frame','Execution','Reclaim','Boundary'][i]],['VM service','Shared data','Per thread'],[[0,1,1,2,2,2,0,0,0][i]]),
  'Class-loading lifecycle':i=>cells([i<2?'—':i===4?'25':'0',['loading','verified','prepared','resolved','initialized'][i]],i===4||i===2?0:1,['static count','Class']),
  'JAR packaging explorer':i=>cells([['Library.class','Main.class','Main.class','Main.java','index.html'][i],['resource','Main-Class','dependencies','source','API pages'][i]],1,['Entry','Packaged with']),
  'Debugging error explorer':i=>cells([['String → int','10 / 0','3 + 4','Class.forName','link type'][i],['type error','ArithmeticException','7 ≠ 12','class absent','definition unavailable'][i]],1,['Operation','Failure']),
  'chapter-02-cheat-sheet':i=>cells([['int i = 0','i < 3','return i'][i],[0,2,3][i]],1,['Statement','i']),
  'james-gosling':i=>wires(['Hello.class'],['Windows JVM','Linux JVM'],[i]),
  'edition-java-se':i=>wires(['read()'],['local file','remote host file'],[i]),
  'edition-jakarta-ee':i=>i?wires(['Server A','Server B'],['Shared store'],[0,0]):wires(['Balancer'],['Server A','Server B'],[0]),
  'edition-java-me':i=>wires([i?'Device VM':'Sensor · 21°C'],[i?'Display · 21°C':'Device VM'],[0]),
  'oop-dashboard':i=>i?wires(['turn()'],['Hydraulic','Electric'],[1]):cells(['wheel','turn()','left'],1),
  'restaurant-kitchen':i=>line(i?['Prepared ingredients']:['Recipe','Ingredients'],[0,1],i?['Cooked dish']:['Prepared ingredients']),
  'ide-intellij':i=>cells(['Main.java','main()','Hello'],i,['Project','Editor','Output']),
  'ide-eclipse':i=>cells(['Main.java',i?'main()':'—',i===2?'Hello':'—'],i,['Package Explorer','Outline','Console']),
  'ide-vscode':i=>wires(['Main.java'],['JDK','Console'],[i]),
  'compilation-overview':i=>wires([['Main.java','Bytecode','Hot method'][i]],[['javac → Main.class','Interpreted result','Native code'][i]],[0]),
  'chapter-03-oop-preview':i=>wires([['Car A','setSpeed','Car','Animal'][i]],[['Car.class','validate','Vehicle','Dog.sound'][i]],[0]),
  values:i=>cells([['101','Amit','87.5','true'][i],['+ 1','length()','(int)','!'][i],[102,4,87,'false'][i]],2,['Input','Operation','Result']),
  ownership:i=>wires([['local','s1.name','college','argument'][i]],['Frame','Instance','Class field','Parameter'],[i]),
  shared:i=>wires(['s1','s2'],i?['Student A','Student B']:['Student.college'],[0,i===1?1:0]),
  kinds:i=>i?wires(['a','copy'],['int[] A'],[0,0]):cells([42,42],1,['int a','int copy']),
  width:i=>bars([['Signed width',8*2**i,' bits']],64),
  rounding:i=>cells(['0.1 + 0.2',i?String(0.1+0.2):'0.3'],1,['Input',i?'double':'decimal']),
  locals:i=>i?wires(['student','copy'],['Student A'],[0,0]):cells([21,22],1,['age','changed copy']),
  exception:i=>i?stack(['main','A','B','C'],4,'throw site'):wires(['catch (e)'],['Exception object'],[0]),
  'procedural-oop':i=>i?cells(['Student B','Amit · 101'],1):<>{cells(['Amit','B'],0)}{cells([101,102],0)}</>,
  'oop-examples':i=>i===1?wheel(-42):wires([['withdraw(200)','turn()','Car','pay()'][i]],[['balance 100','Steering','Vehicle','Card'][i]],[i?0:-1]),
  blueprint:i=>cells([i?'Neha':'Amit','Ada'],i?0:-1,['Student A','Student B']),
  final:i=>wires([['Reassign','Override','Extend'][i]],[['final field','final method','final class'][i]],[-1]),
  polymorphism:i=>wires([i?'sound()':'add(2, 3)'],['Compiler','Runtime'],[i]),
  'abstract-or-interface':i=>wires(i?['Printer','Screen']:['Checking','Savings'],[i?'Printable':'Account.balance'],[0,0]),
  solid:i=>cells(['S','O','L','I','D'],i),
  'project-overview':i=>wires([['Student','Result','StandardGrading','SchoolApp'][i]],[['Result','GradingPolicy','Grade','Classroom'][i]],[0]),
  'mental-model':i=>cells([['a = b','new','static','private','sound()','extends','remove','equals'][i],['alias','instance','shared','guard','dispatch','subtype','unlink','content'][i]],1),
  access:i=>cells(['public','protected','package','private'],Array.from({length:i+1},(_,j)=>j)),
  driving:i=>wheel(i?0:48),
  'spring-ecosystem':i=>wires([['Endpoint','Boot','MVC','Service','JVM'][i]],[['Enrollment service','Auto-configuration','Controller','List<String>','Method frames'][i]],[0]),
  oop:i=>i===3?wheel(-32):wires([['setAge','Car','sound()'][i]],[['private age','Vehicle','Dog'][i]],[0]),
  'windows-env':i=>cells(['jdk-21',i?'jdk-21/bin':'—',i===2?'javac 21':'—'],i,['JAVA_HOME','Path entry','New terminal'])
}

function wheel(angle:number){
  return <svg className="ex-wheel" viewBox="0 0 180 68" role="img" aria-label={angle?'Steering angle '+angle+' degrees':'Braking with wheel straight'}>
    <g style={{transform:'rotate('+angle+'deg)'}} fill="none" stroke="var(--accent)" strokeWidth="4">
      <circle cx="55" cy="34" r="27"/><path d="M28 30L55 36L82 30M55 36V61"/>
    </g>
    <path d="M106 12V56M160 12V56" stroke="var(--strong-line)" strokeDasharray="5 4"/>
    <rect x="124" y="18" width="18" height="32" rx="5" fill={angle?'var(--accent)':'var(--danger)'} style={{transform:'rotate('+angle/2+'deg)'}}/>
  </svg>
}

export function CaseDrawing({id,active}:{id:string;active:number}) {
  const draw=storage[id]??concepts[id]
  if(!draw) return null
  return <div className="case-demonstration" data-case={id}>{draw(active)}</div>
}
