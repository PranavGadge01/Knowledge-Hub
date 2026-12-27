import { HotMethod,ShiftRegister } from './Machines'
import { bars,bits,cells,line,outcome,range,stack,wires,type Experiments } from './Drawing'

const marks=[85,90,75,80,95]
const widths=['byte','short','int','long','float','double']

export const fundamentals:Experiments={
  println:['Where does System.out write?',['Terminal','Redirect to file'],i=><>
    {wires(['PrintStream'],['Console','log.txt'],[i])}
    {outcome('Hello Java ↵   ·   '+(i?'captured in log.txt':'visible on screen'))}</>],
  compile:['Break one part of Home.java',['Valid','Syntax error','No entry point'],i=><>
    {cells([i===1?'syntax error':'compiled',i===1?'—':'Home.class',['Hello Java','skipped','no main'][i]],i===1?0:2,['javac','File','Launcher'])}
    {outcome(['main prints Hello Java.','Compilation stops. No new class file is written.','The class can compile. The launcher cannot find main.'][i],!!i)}</>],
  parents:['Which loader can supply this class?',['String','java.sql.Driver','MyApp'],i=><>
    {wires(['java.lang.String','java.sql.Driver','MyApp'],['Bootstrap','Platform','Application'],[0,1,2],i)}
    {outcome(['The bootstrap loader supplies core Java classes.','In a standard modern JDK the platform loader defines java.sql.Driver.','The parents miss. The application loader looks on its own class path.'][i])}</>],
  hotspot:['Call count in a toy JIT',range(1,12,7,' calls'),n=><>
    <HotMethod calls={n}/>
    {outcome(n<=5?'The model profiles the first five calls.':'The next '+(n-5)+' use compiled code. Real JVM thresholds vary.')}</>],
  'int-range':['Locate a signed int',['Minimum','Zero','Maximum'],(i,s)=>{
    const p=s<0?i:s
    return <>{bits([-2147483648,0,2147483647][p],32,1)}
      {cells([[-2147483648,0,2147483647][p],p===0?1:0],0,['Decimal','Sign bit'])}{outcome(['Only the sign bit is set.','All 32 bits are clear.','31 low bits are set. The sign bit stays clear.'][p])}</>
  }],
  overflow:['Increment past Integer.MAX_VALUE',range(0,4,1),n=><>
    {bits(2147483647+n,32,1)}{outcome('2,147,483,647 + '+n+' → '+((2147483647+n)|0).toLocaleString('en-US')+(n?' · carry leaves 32 bits':' · largest signed int'))}</>],
  widen:['Extend a signed byte',range(-8,8,-5),n=><>
    {bits(n)}{bits(n,16,8)}
    {outcome('short = '+n+' · copy the sign bit '+(n<0?'1':'0')+' into all eight new positions.')}</>],
  'char-code':['Read a UTF-16 code unit',['A','a','0','Ω'],i=>{
    const c=['A','a','0','Ω'][i],n=c.charCodeAt(0)
    return <>{bits(n,16)}{cells([c,n,n+'.0'],i===2?1:0,['char','int','double'])}{outcome(i===2?'The character 0 has numeric code 48.':'Widening preserves this nonnegative code unit.')}</>
  }],
  narrow:['Cast int to byte',range(120,265,130),n=><>
    {bits(n,32,24)}{bits(n)}
    {outcome('Discard the upper 24 bits. '+(n&255)+' interpreted as signed → '+(n<<24>>24)+'.')}</>],
  promote:['Which type does arithmetic use?',widths.slice(0,4),i=><>
    {wires([widths[i]+' a = 10','literal 1'],['int addition','long addition'],[+(i===3),+(i===3)])}
    {outcome('a + 1 → 11 · '+(i===3?'long wins over int.':'The operands are promoted to int.'))}</>],
  'sum-types':['Assign a + b to a byte',range(10,127,20),n=><>
    {cells([10,n,n+10,(10+n)<<24>>24],3,['a','b','int sum','(byte) sum'])}
    {outcome(n>117?'The explicit cast wraps past 127.':'The sum has type int even when the value fits in a byte.',n>117)}</>],
  'null-guard':['Change the boolean operator',['&&','&'],i=><>
    {cells(['false',i?'called':'skipped',i?'NPE':'false'],1,['name != null','length()','Result'])}
    {outcome(i?'& evaluates both sides. null.length() throws NullPointerException.':'false ends the test. length() is skipped.',!!i)}</>],
  'and-test':['Evaluate both guards',['Hi','Empty string','null'],i=><>
    {cells([i===2?'false':'true',i===2?'skipped':i?'0 > 0':'2 > 0',i?'false':'true'],i===2?0:1,['name ≠ null','length','&&'])}
    {outcome(['Both checks pass.','An empty string exists but has length zero.','The missing receiver is never dereferenced.'][i])}</>],
  shift:['Shift 5 left',range(0,7,1,' bits'),n=><>
    <ShiftRegister distance={n}/>
    {outcome('5 << '+n+' = '+(5<<n)+' · the int keeps bits beyond the low byte.')}</>],
  parse:['Parse text before adding 5',['85','085','8.5','85x'],i=>{
    const v=['85','085','8.5','85x'][i]
    return <>{line([...v],[0,1,2].filter(j=>/\d/.test(v.charAt(j))),i<2?[85,'+',5,'=',90]:[])}
      {outcome(i<2?'Decimal parsing gives 85. String concatenation would give '+v+'5.':'An invalid digit stops parseInt. No partial number is returned.',i>1)}</>
  }],
  marks:['Read an array slot',range(0,5,2), (n,s)=>{
    const at=s<0?n:s
    return <>{bars(marks.map((m,i)=>['['+i+']'+(at===i?' ◀':''),m]),100)}
      {outcome(at===5?'Index 5 is outside a length-5 array.':'marks['+at+'] = '+marks[at],at===5)}</>
  }],
  allocate:['Choose an int[] length',range(-1,8,4),n=><>
    {cells(Array(Math.max(0,n)).fill(0),-1,Array.from({length:Math.max(0,n)},(_,i)=>'['+i+']'))}
    {outcome(n<0?'NegativeArraySizeException before assignment.':n?'All '+n+' slots begin at zero.':'The array exists, but it has no valid index.',n<0)}</>],
  alias:['Write through b[0]',range(0,99,99),n=><>
    {wires(['a','b'],['A · ['+n+', 2]'],[0,0],1)}{outcome('a[0] reads '+n+'. The assignment copied one reference.')}</>],
  clone:['Copy, then change b',['Share A','Clone A','Clone and write'],i=><>
    {wires(['a','b'],['A · [1, 2]',i===2?'B · [99, 2]':'B · [1, 2]'],[0,i?1:0],1)}
    {outcome('a == b → '+(!i)+(i?' · primitive slots are independent.':' · both names identify A.'))}</>],
  row:['Follow a jagged array',['[0][1]','[1][0]','[1][1]'],i=><>
    {wires(['M[0]','M[1]'],['A · 10, 20','B · 30'],[0,1],i?1:0)}
    {outcome(['Row A has two elements. Index 1 returns 20.','Row B starts at 30.','Row B has length 1. The second index fails.'][i],i===2)}</>],
  method:['Change the caller’s second argument',range(-20,30,20),n=><>
    {wires(['10',String(n)],['int a','int b'],[0,1])}{outcome('add returns '+(10+n)+'. Its two local parameter slots disappear.')}</>],
  varargs:['How many arguments reach sum?',range(0,5,3),n=>{
    const entries=[10,20,30,40,50].slice(0,n)
    return <>{cells(entries,n-1)}{bars([['Running sum',entries.reduce((a,b)=>a+b,0)]],150)}{outcome('values.length = '+n+(n?' · one array parameter':' · an empty array, not null'))}</>
  }],
  grade:['Validate the second mark',range(0,110,90),n=><>
    {bars([['First',80],['Second',n],['Mean',n>100?0:(80+n)/2]],110)}
    {outcome(n>100?'Reject the score before assigning a grade.':'(80 + '+n+') / 2.0 = '+((80+n)/2).toFixed(2),n>100)}</>],
  'native-host':['Binary target',['Windows','Linux'],i=><>{cells([i?'ELF':'PE','Windows'],0,['binary','host'])}{outcome(i?'This loader cannot launch an ELF executable directly.':'The Windows loader understands this file format.',!!i)}</>],
  'bytecode-host':['Read a Java 21 class file',['JDK 17','JDK 21'],i=><>{bars([['Class',65],['VM limit',i?65:61]],65)}{outcome(i?'Version 65 accepted.':'UnsupportedClassVersionError.',!i)}</>],
  'thread-life':['Try start() again',['NEW','RUNNABLE','TERMINATED'],i=><>{wires([['NEW','RUNNABLE','TERMINATED'][i]+' · start()'],['RUNNABLE','IllegalThreadStateException'],[i?1:0])}{outcome(i?'IllegalThreadStateException. A Thread can start only once.':'The first start makes this thread runnable.',!!i)}</>],
  'jvm-path':['Which subsystem handles this?',['Define class','Call method','Native call'],i=><>{wires(['Class bytes','Locals','C routine'],['Loader','Stack','JNI'],[0,1,2],i)}{outcome(['The VM defines a runtime type.','A new frame holds invocation state.','The call crosses the Java/native boundary.'][i])}</>],
  archive:['Change the manifest',['Main-Class','No entry','Wrong class'],i=><>{stack(['App.jar','Main.class',i===1?'No Main-Class':i?'Main-Class: Other':'Main-Class: Main'],i===1?2:3,'manifest')}{outcome(['java -jar can locate Main.','The classes are packaged, but no entry is declared.','The launcher cannot load Other.'][i],!!i)}</>],
  'run-java':['Stop the toolchain',['javac only','java Main','Missing JVM'],i=><>{cells(['Main.class',['not launched','loaded','unavailable'][i],i===1?'runs':'—'],i,['File','JVM','main()'])}{outcome(['Main.class exists. No output yet.','The CPU executes instructions supplied by the runtime.','A class file alone cannot execute on the host.'][i],i===2)}</>]
}
