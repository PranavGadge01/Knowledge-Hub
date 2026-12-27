import { AliasHeap } from './Machines'
import { bars,bits,cells,line,outcome,range,stack,wires,type Experiments } from './Drawing'

export const objects:Experiments={
  'student-ref':['Assign b, then rename its Student',['b = a','b = new Student','b = null'],i=><AliasHeap target={i}/>],
  classroom:['Edit the original marks array',range(10,100,88),n=><>
    {bars([['Caller [0]',n],['Student [0]',85]],100)}
    {outcome('The classroom still grades 85. Its Student made a defensive copy.')}</>],
  'class-scope':['Where is the type visible?',['Inside create','Other method','Outer.Nested'],i=><>
    {wires(['Local class','Static nested'],['Inside create','Class scope'],[i===1?-1:0,1],i===2?1:0)}
    {outcome(['A local class name is in scope after its declaration.','A different method cannot name the local class.','An accessible static nested class needs no Outer instance.'][i],i===1)}</>],
  escape:['Let create() return',['Keep result','Discard result'],i=><>
    {wires(['main.local','create gone'],['Student #1'],[i?-1:0,-1])}
    {outcome(i?'With no other live path, the Student is eligible for collection.':'The frame is gone. The returned reference still reaches the Student.')}</>],
  'constructor-fields':['Choose a constructor argument',range(100,109,101),n=><>
    {wires(['roll = '+n,'studentName'],['this.name · Amit','this.rollNumber · '+n],[1,0])}
    {outcome('Each new Student keeps its own roll number, here '+n+'.')}</>],
  chaining:['Enter through an overload',['Student(int)','Student(int, String)'],i=><>
    {stack(['caller',...(!i?['Student(101)']:[]),'Student(101, '+(i?'Amit':'Unknown')+')'],i?2:3)}
    {outcome(i?'Direct initialization. One constructor body runs.':'The delegated body completes first. Both initialize a single object.')}</>],
  'bank-encapsulation':['Withdraw from a balance of 100',range(0,150,60),n=><>
    {bars([['Requested',n],['Balance',n>100?100:100-n]],150)}
    {outcome(n>100?'The method refuses the overdraft and preserves the field.':'The public operation validates the amount before writing balance.',n>100)}</>],
  dispatch:['Choose the actual receiver',['Dog','Cat'],i=><>
    {wires(['Animal a'],['Dog.sound()','Cat.sound()'],[i])}
    {outcome('a.sound() → '+(i?'Meow':'Woof')+' · the declared type is unchanged.')}</>],
  upcasting:['Choose a method through Animal',['sound()','fetch()'],i=><>
    {wires(['Dog dog','Animal a'],['same Dog #1'],[0,0],1)}
    {outcome(i?'fetch is declared only by Dog. a.fetch() fails at compile time.':'Animal declares sound. The Dog override can run.',!!i)}</>],
  'object-lifecycle':['Clear live references',range(0,2,1),n=><>
    {wires(['local','cache'],['Object A'],[n?-1:0,n===2?-1:0])}
    {outcome(n===2?'Eligible for collection. The JVM decides when to reclaim memory.':(2-n)+' live path(s) remain.')}</>],
  resources:['Fail inside try-with-resources',['Body','Close','Both'],i=><>
    {cells([i===1?'ok':'throws',i===0?'ok':'throws'],i===1?1:0,['execute','close'])}
    {outcome(['The body exception escapes after cleanup.','close supplies the primary exception.','The body stays primary. The close failure is suppressed.'][i])}</>],
  'two-ints':['Replace the first int',range(-10,15,10),n=><>{cells([n,20,n+20],2,['int','int','sum'])}{outcome('The compiler still selects add(int, int).')}</>],
  'three-ints':['Supply the last parameter',['Omit','Pass 0','Pass 30'],i=><>{line([10,20,i===2?30:0],i?[0,1,2]:[0,1],[i===2?60:30])}{outcome(i?'Three arguments select the three-int overload.':'Two arguments select the two-int overload.')}</>],
  doubles:['Change a literal',['2 + 3','2 + 3.5','2.5 + 3.5'],i=><>{wires(['add(...)'],['int, int','double, double'],[i?1:0])}{outcome(['5 · int','5.5 · 2 widens to double.','6.0 · both arguments already match.'][i])}</>],
  'fixed-sender':['Change notification channel',['Email','SMS'],i=><>{wires(['Service'],['new EmailSender','SMS'],[0])}{outcome(i?'The service still creates email. Its source must change.':'The internal construction matches this request.',!!i)}</>],
  'sender-interface':['Inject a sender',['Email','SMS','Test fake'],i=><>{wires(['send()'],['Inbox','Phone','Test log'],[i])}{outcome(['Email delivery','SMS delivery','Captured locally'][i]+' through the same contract.')}</>],
  pair:['Bind K and V',['Integer, String','String, Integer'],i=><>{wires(['key()','value()'],['101 · Integer','Amit · String'],[i,1-i])}{outcome('key() now returns '+(i?'String':'Integer')+'. Reversing the arguments reverses the accessor types.')}</>],
  'generic-method':['Infer T at the call site',['"Java"','7','true'],i=><>{wires([[ '"Java"','int 7','boolean true'][i]],['String','Integer','Boolean'],[i])}{outcome('T is '+['String','Integer','Boolean'][i]+(i?' after boxing.':'.')+' The method returns no value.')}</>],
  bound:['Call a Number-bounded method',['7','7.5','"7"'],i=><>{wires(['Integer','Double','String'],['Number'],[0,0,-1],i)}{outcome(i===2?'String violates the upper bound.':(i?'7.5':'7.0')+' from doubleValue().',i===2)}</>],
  'page-18':['Sever one reference',['Both live','Clear name','Clear local'],i=><>{wires(['main.local','Student.name'],['Student A','String C'],[i===2?-1:0,i===1?-1:1])}{outcome(['Two hops reach the text.','Student A remains reachable without C.','This root no longer reaches either object, even if A still points to C.'][i])}</>],
  'page-26':['Reuse a cached method',['Cold','Compiled','Invalidated'],i=><>{cells(['Bytecode',i===0?'empty':i===1?'native v1':'retired'],i===1?1:0,['Interpreter','Code cache'])}{outcome(['The interpreter can execute the bytecode.','The next call can reuse v1.','New calls must use another valid entry or the interpreter.'][i])}</>],
  'page-32':['Observe a static int',['Verify','Prepare','Initialize'],i=><>{cells([['verifying','prepared','initialized'][i],['—',0,25][i]],1,['Class','static score'])}{outcome(['Verification checks bytecode constraints.','score = 0 before the explicit assignment.','score = 25 after the initializer.'][i])}</>],
  'page-41':['Remove external owners',['Two','One','None','Self-cycle'],i=><>{wires(['p','q','self'],['count = '+[2,1,0,1][i]],[i>1?-1:0,i?-1:0,i===3?0:-1])}{outcome(i===3?'A cycle defeats naive counting. A tracing collector can still reclaim it.':i===2?'The simplified counter reaches zero.':'This model keeps the object.')}</>],
  'page-48':['Write the old object’s child',['null','Young node','Old node'],i=><>{wires(['Old.child'],['Young Y','Old O'],[i-1])}{outcome(['No cross-generation edge.','A write barrier can record this source for young collection.','No young target through this edge.'][i])}</>],
  'page-59':['Inspect a phantom reference',['Live','Processed','Dequeued'],i=><>{cells([i?'gone':'live',i===1?'reference':'empty',i===2?'released':'open'],i,['Owner','Queue','Handle'])}{outcome('get() → null · '+['the strong owner still exists.','the queue can signal eligibility.','release the external handle using separate state.'][i])}</>],
  'page-63':['Retain requests in a static cache',range(0,12,6),n=><>{bars([['Requests',n],['MiB held',2*n]],24)}{outcome(n+' entries × 2 MiB. A finished request can still be retained.')}</>],
  'page-66':['Close the screen',['Still registered','Unregister'],i=><>{wires(['Manager','Listener'],['Listener','Screen'],[i?-1:0,1])}{outcome(i?'The listener still knows its owner, but the manager no longer roots it.':'The registration keeps the screen alive after close.')}</>],
  'page-78':['Give arrays another owner',range(0,3,1),n=><>{bars([['Retained by cache',(3-n)*10,' MiB'],['Still reachable',n*10,' MiB']],30)}{outcome('Removing the cache alone can release '+(3-n)*10+' MiB of array payload.')}</>],
  'page-90':['Choose a classpath root',['out','out/com','app'],i=><>{cells([['out/','out/com/','app/'][i]+'com/example/school/app/Main.class'],0,[i?'Wrong lookup path':'Resolved class file'])}{outcome(i?'The VM still appends com/example/school/app/Main.class, so the path misses.':'The binary name resolves from out.',!!i)}</>],
  'page-101':['Create Inner through an owner',['outerA','outerB'],i=><>{wires(['Inner.this'],['Outer A · 100','Outer B · 200'],[i])}{outcome('The associated Outer supplies '+(i?200:100)+', even after the local goes away.')}</>],
  'page-109':['Change the local after capture',['Leave alone','Reassign'],i=><>{wires(['number = 100'],['LocalTask · 100'],[i?-1:0])}{outcome(i?'A reassigned local is not effectively final. Compilation fails.':'The task can still read 100 after createTask returns.',!!i)}</>],
  'page-155':['Validate typed scores',['85','120','8x'],i=><>{cells([['85','120','8x'][i],i===2?'invalid':i?120:85,i?'[]':'[85]'],i===2?1:2,['Input','Parse','Scores'])}{outcome(['An Integer enters the list.','Parsing works, but the score exceeds 100.','Parsing fails before validation.'][i],!!i)}</>],
  'page-166':['Append to Java',['Discard result','Reassign'],i=><>{wires(['language','original'],['Java','Java SE'],[i,0])}{outcome(i?'The variable moves. The original text stays unchanged.':'The concatenation result is unused. language still reads Java.')}</>],
  'page-187':['Concatenate a numeric score',range(0,100,85),n=><>{line(['Amit',n],[0,1],['Amit'+n])}{outcome('The result holds '+(4+String(n).length)+' UTF-16 units. The name alone still has four.')}</>],
  'page-214':['Consume decimal digits',range(1,3,2),n=><>{cells([1,2,3],n-1)}{outcome([ '0 × 10 + 1 = 1','1 × 10 + 2 = 12','12 × 10 + 3 = 123'][n-1])}</>],
  'page-221':['Box, then recover the int',range(0,127,10),n=><>{bits(n)}{wires(['valueOf('+n+')','valueOf('+n+')'],['cached '+n],[0,0])}{outcome('intValue() returns '+n+'. This whole slider is in the required cache range.')}</>],
  'page-229':['Read missing marks',['Unbox','Use default','Supply 85'],i=><>{wires(['int marks'],['default · 0','Integer · 85'],[i-1])}{outcome(['No receiver for intValue(). NullPointerException.','A null check selects 0 before unboxing.','intValue() returns 85.'][i],!i)}</>],
  'page-250':['Choose a view of List<Integer>',['List<Number>','? extends Number'],i=><>{cells([10,20,'3.14 ×'],2)}{outcome(i?'The view can read Number, but add(3.14) is rejected.':'The writable alias is rejected before a Double can enter.',!i)}</>],
  'page-270':['Pass an Object through the bridge',['Integer','String','null'],i=><>{wires([['Integer 7','String "7"','null'][i]],['set(Integer)','Cast failed'],[i===1?1:0])}{outcome(['The checked argument reaches the override.','ClassCastException inside the bridge.','A null reference passes this cast. The method receives null.'][i],i===1)}</>],
  'page-278':['Write using a raw list',['"100"','100'],i=><>{wires([i?'Integer 100':'String 100'],['String reader'],[i?-1:0])}{outcome(i?'The unchecked write succeeds. The later String cast fails.':'The unchecked write happens to store the expected type.',!!i)}</>],
  'page-284':['Import a score row',['Amit,85','Amit,xb','Amit,105'],i=><>{line(['Amit',['85','xb','105'][i]],[0,1],i?[]:['Amit · 85'])}{outcome(['One saved record. Average 85.','Bad digits stop parsing.','A parsed value fails the range check.'][i],!!i)}</>]
}
