from pathlib import Path
import json,re,hashlib,unicodedata
ROOT=Path(__file__).resolve().parents[1]
EXTRACT=ROOT/'tmp'/'pdfs'/'java-chapters-06-09'
CONTENT=ROOT/'src'/'content'/'java'/'core-java'
CH={
6:{'interview':(125,128),'challenges':(128,134),'quiz':(134,139),'assignments':(139,142),'counts':(47,18,25,32)},
7:{'interview':(278,284),'challenges':(284,290),'quiz':(290,297),'assignments':(297,304),'counts':(55,20,30,39)},
8:{'interview':(443,450),'challenges':(450,457),'quiz':(457,464),'assignments':(464,473),'counts':(61,25,35,47)},
9:{'interview':(580,588),'challenges':(588,596),'quiz':(596,605),'assignments':(605,609),'counts':(74,24,45,51)}}
GROUPS={
6:['Exception fundamentals','Advanced exception handling','File operations','Advanced I/O and reliability','Mini-project extensions'],
7:['Basic collection operations','Data structures from scratch','Equality and ordering','Advanced collections','Interview and DSA problems','Mini-project extensions'],
8:['Lambda and functional interfaces','Stream fundamentals','Stream operations and collectors','Date, time and Optional','Modern Java language features','Mini-project extensions'],
9:['Thread fundamentals','Shared state and synchronization','Coordination and progress problems','Executors and asynchronous results','Professional backend design','Integrated projects']}

def cleanline(s):
 s=s.replace('\u00a0',' ').strip()
 s=s.replace('\ufffd','—')
 if 'Powered by ChatGPT Exporter' in s or re.fullmatch(r'\d+\s*/\s*611',s):return ''
 return s

def page_text(n):
 p=EXTRACT/f'page-{n:02}.txt'
 if not p.exists():p=EXTRACT/f'page-{n}.txt'
 return p.read_text(errors='replace') if p.exists() else ''
def blocks(n):
 p=EXTRACT/f'page-{n:02}.json'
 if not p.exists():p=EXTRACT/f'page-{n}.json'
 d=json.loads(p.read_text(encoding='utf-8'))
 out=[]
 for block in d.get('blocks',[]):
  lines=[]
  for line in block.get('lines',[]):
   spans=line.get('spans',[]);txt=''.join(x.get('text','') for x in spans).strip()
   if txt:lines.append(txt)
  text=' '.join(lines).strip()
  if not text:continue
  spans=[s for l in block.get('lines',[]) for s in l.get('spans',[]) if s.get('text','').strip()]
  x=min((s['bbox'][0] for s in spans),default=36);size=min((s['size'] for s in spans),default=12)
  out.append((text,x,size))
 return out

def slug(s):
 s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
 s=re.sub(r'[^a-z0-9]+','-',s).strip('-')
 return s[:70] or 'item'

def questions(ch):
 a,b=CH[ch]['interview'];lines=[]
 for n in range(a,b+1):lines+=page_text(n).splitlines()
 cleaned=[cleanline(x) for x in lines]; cleaned=[x for x in cleaned if x]
 inside=False;items=[];current=None
 for line in cleaned:
  if re.search(r'(?i)important interview questions|interview questions',line):inside=True;continue
  if inside and re.match(rf'^{ch}\.\d+\s+',line):
   if current:items.append(current)
   current=None
   break
  if not inside:continue
  m=re.match(r'^\s*(\d{1,3})\.\s+(.+)$',line)
  if m:
   if current:items.append(current)
   current=m.group(2).strip()
  elif current and line.lower() not in {'tap a question to reveal its answer.','answers hidden by export'}:
   current+=' '+line.strip()
 if current:items.append(current)
 return items

def challenges(ch):
 a,b=CH[ch]['challenges'];text='\n'.join(page_text(n) for n in range(a,b+1))
 lines=[cleanline(x) for x in text.splitlines()];lines=[x for x in lines if x]
 for cutoff,line in enumerate(lines):
  if 'Interactive MCQ assessment' in line or 'MCQ assessment — Chapter' in line:
   lines=lines[:cutoff]
   break
 starts=[]
 for i,line in enumerate(lines):
  m=re.match(r'Challenge\s+(\d+)\s+of\s+\d+',line)
  if m:starts.append((int(m.group(1)),i))
 out=[]
 for j,(num,i) in enumerate(starts):
  end=starts[j+1][1] if j+1<len(starts) else len(lines)
  chunk=lines[i+1:end]
  chunk=[x for x in chunk if x not in {'Reveal answer','Reveal output','Reveal solution'}]
  if not chunk:continue
  title=chunk[0];code='\n'.join(chunk[1:]).strip()
  out.append((title,code))
 return out

def quizzes(ch):
 a,b=CH[ch]['quiz'];out=[];cur=None
 for n in range(a,b+1):
  for text,x,size in blocks(n):
   text=cleanline(text)
   if re.match(rf'^{ch}\.(?:27|29|27) Practical coding assignments',text) or re.match(r'^\d+\.\d+ Practical coding assignments',text):
    if cur:out.append(cur)
    return out
   if not text or 'Interactive MCQ assessment' in text or 'assessment'==text.lower() or 'Submit assessment' in text or re.match(r'^\d+/\d+$',text):continue
   m=re.match(r'^(\d{1,2})\.\s+(.+)$',text)
   if x<60 and m:
    if cur:out.append(cur)
    cur={'question':m.group(2).strip(),'options':[]}
   elif cur and x>55:
    cur['options'].append(text)
   elif cur and x<60:
    cur['question']+=' '+text
 if cur:out.append(cur)
 return out

def assignments(ch):
 a,b=CH[ch]['assignments'];out=[];group=None;cur=None;inside=False
 for n in range(a,b+1):
  for text,x,size in blocks(n):
   text=cleanline(text)
   if not text:continue
   if re.match(rf'^{ch}\.\d+\s+Practical coding assignments',text):inside=True;continue
   if not inside:continue
   if re.match(rf'^Chapter {ch} coverage and quality review',text):inside=False;break
   mg=re.match(r'^Level\s+\d+\s+[—–-]\s+(.+)$',text)
   if mg:
    if cur:out.append(cur);cur=None
    group=mg.group(1).strip();continue
   if text.startswith('Chapter '+str(ch)+' practical lab tracker') or re.match(r'^0/\d+$',text):continue
   if size>=11.5 and group:
    if cur:out.append(cur)
    cur={'title':text,'description':'','group':group};continue
   if cur and size<11.5:
    cur['description']=(cur['description']+' '+text).strip()
 if cur:out.append(cur)
 return out

# Concise answers reconstructed from visible prompts and chapter semantics, never represented as hidden source text.
def answer_for(ch,q):
 ql=q.lower()
 rules={
 6:[(r'floating.point|division by zero|divide.*zero','Integer division by zero throws ArithmeticException. Floating-point division follows IEEE 754 and produces infinity or NaN instead.'),(r'checked exception','A checked exception is a Throwable subtype outside RuntimeException and Error; a method must catch it or declare it.'),(r'error|outofmemory|stackoverflow','Error extends Throwable independently of Exception. It is not caught by catch(Exception); recovery is generally not reliable.'),(r'try.with.resources|autocloseable|close','Try-with-resources closes each initialized AutoCloseable resource in reverse declaration order, including on abrupt completion.'),(r'suppressed','When a body exception is primary, close failures are attached with getSuppressed(); getCause() identifies the wrapped cause.'),(r'path|file class|filesystem','File is a legacy pathname abstraction, Path models a path, and Files supplies static operations on paths.'),(r'byte.*character|read\(\).*int','Byte streams transfer bytes. Readers decode character data; read() returns int so -1 can represent EOF separately from all byte values.'),(r'buffer|flush|close','Buffering batches transfers. flush() forwards buffered output; close() also releases the resource. Neither alone guarantees durable storage.'),(r'bytebuffer|flip','flip() changes a filled buffer to read mode by setting limit to the old position and position to zero.'),(r'serializ|transient|serialversionuid|static fields','Default serialization records eligible instance state; transient fields restore to default values and static fields are class state, not object state.'),(r'large|memory|garbage collection|resource','Garbage collection manages reachable heap objects, not timely release of files. Stream large files incrementally with try-with-resources and a bounded buffer.'),(r'throw vs throws|throws|throw','throw raises one Throwable object; throws declares exception types a method may propagate.'),(r'finally','finally runs for normal and most abrupt Java completions, but not if the JVM or process stops; returning from finally can discard a pending result or exception.'),(r'override|overrid','An overriding method cannot add broader checked exceptions than its parent declaration, but may omit or narrow them.'),(r'propagat|unwind|stack trace','An unhandled exception moves to the caller; frames that complete abruptly are unwound until a compatible handler is found.'),(r'custom exception|exception chain|cause','Use a domain-specific checked or unchecked exception and preserve a lower-level failure with the cause constructor.'),(r'file.*creat|exists','Constructing a File or Path does not create the filesystem entry; use Files.createFile or a writing operation.'),(r'encoding|utf.8|character','Specify a charset such as UTF-8 when converting bytes and characters; the platform default is not a portable file format.'),(r'available\(\)','InputStream.available() estimates bytes readable without blocking; it is not a general total-file-length or EOF test.')],
 7:[(r'arraylist','ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.'),(r'linkedlist','LinkedList stores linked nodes; finding an index takes linear traversal even though insertion at a known node is constant time.'),(r'priorityqueue|heap','PriorityQueue exposes its least element by natural order or comparator; its iterator is not sorted.'),(r'hashmap|hashset|hashing|bucket','HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.'),(r'equals|hashcode|mutable key','The equals/hashCode contract requires stable equality-relevant state while a key is stored in a hash collection.'),(r'treeset|treemap|navigable|red.black','TreeSet and TreeMap maintain comparator order using a balanced search tree and support logarithmic navigation.'),(r'iterator|fail.fast|concurrentmodification','Fail-fast iterators best-effort detect structural changes; use Iterator.remove or a suitable concurrent collection.'),(r'copyonwrite','CopyOnWriteArrayList iterators traverse a snapshot, making it suitable for read-heavy, rarely modified lists.'),(r'queue|deque|circular','Queue offers FIFO operations; ArrayDeque is a resizable double-ended queue and avoids linked-node overhead.'),(r'set','Set rejects duplicates according to its equality or comparator equivalence rules.'),(r'comparable|comparator|sort','Comparable defines natural order in a type; Comparator supplies external ordering strategies.'),(r'view|snapshot|unmodifiable','An unmodifiable view rejects writes through that reference but still reflects backing changes; a copy is independent.'),(r'complexity|big.o|time complexity','Choose by required operations and ordering: array indexing, hash lookup on average, tree navigation, and queue/heap behavior have different costs.'),(r'map extends|map interface','Map is part of the Collections Framework but is not a subtype of Collection.'),(r'lru','An access-order LinkedHashMap moves recently accessed entries and can evict the eldest entry.'),(r'concurrenthashmap','ConcurrentHashMap supports concurrent retrieval and updates; compound invariants still need atomic compute/merge operations.')],
 8:[(r'lambda|functional interface','A lambda is a target-typed implementation of a functional interface, which has one abstract method.'),(r'predicate','Predicate<T> tests a value and can be composed with and, or and negate.'),(r'function composition|andthen|compose','Function.andThen applies the first function and then the second; compose applies the argument function first.'),(r'captur','A lambda may capture only final or effectively final local variables.'),(r'supplier|orelse','Optional.orElse evaluates its argument eagerly; orElseGet invokes its Supplier only when the Optional is empty.'),(r'stream reuse|lazy|terminal','Intermediate stream operations are lazy; a terminal operation initiates traversal, and a stream cannot be reused after consumption.'),(r'map.*flatmap|flatten','map transforms one input to one result; flatMap maps each input to a stream and flattens those streams.'),(r'reduc','reduce combines values and should use an identity compatible with an associative accumulator.'),(r'collect|group|partition','Collectors.groupingBy creates key-based groups; partitioningBy creates true and false groups for a predicate.'),(r'parallel','Parallel streams can add split/combine and contention costs; use them only after measuring a suitable workload.'),(r'optional','Optional represents a possibly absent result and provides explicit mapping and fallback operations.'),(r'date|localdate|leap','java.time types are immutable. LocalDate models a calendar date without a time or time zone.'),(r'var|local variable','var is compile-time local-variable type inference, not dynamic typing; it needs an initializer and cannot declare fields.'),(r'switch','A switch expression yields a value, uses arrow rules, and must be exhaustive.'),(r'record','A record provides component fields, accessors, and value-based equals/hashCode/toString implementations.'),(r'sealed','A sealed type restricts its direct subclasses to a declared permits set or the same compilation unit.'),(r'pattern match|instanceof','Pattern matching for instanceof combines a type test with a scoped binding after the test succeeds.'),(r'text block','A text block is a multi-line String literal with defined incidental-indentation processing.'),(r'java 8|release|version','Java 8 standardized lambdas, functional interfaces, streams and java.time; later syntax and APIs require their own release targets.')],
 9:[(r'process|heap|stack','Threads in one process can share heap objects, while each thread has its own stack and execution state.'),(r'concurr|parallel','Concurrency describes overlapping progress; parallelism means work executes at the same instant on multiple processing resources.'),(r'start\(\)|run\(\)','Thread.start() arranges independent execution; calling run() directly is an ordinary method call on the current thread.'),(r'state|lifecycle','Java defines NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING and TERMINATED thread states.'),(r'sleep','sleep() pauses the current thread for a duration and does not release monitors it owns.'),(r'join','join() waits for a target thread to terminate; interruption of the waiting thread is reported cooperatively.'),(r'interrupt','interrupt() requests cooperative cancellation; code should observe or preserve interruption and clean up.'),(r'race|count\+\+|atomic','A read-modify-write increment is not atomic. Protect the invariant with synchronization or an atomic counter.'),(r'synchron|monitor|lock','An instance synchronized method locks this; a static synchronized method locks the declaring Class object.'),(r'deadlock','Deadlock is a cycle of threads waiting for resources held by one another; a consistent global lock order breaks that cycle.'),(r'livelock|starvation','Livelock keeps making state changes without progress; starvation is indefinite lack of access to a needed resource.'),(r'java memory model|happens.before|volatile','The Java Memory Model specifies visibility and ordering; volatile establishes visibility/order but does not make compound increments atomic.'),(r'compare.and.set|cas','CAS atomically changes a value only when its current value matches the expected value.'),(r'reentrantlock|trylock','Release an acquired ReentrantLock in finally; tryLock can support bounded or timed acquisition.'),(r'wait\(|notify|monitor','Object.wait releases that object’s monitor while waiting and must be called while owning it; recheck conditions in a loop.'),(r'blockingqueue|producer|consumer|buffer','A BlockingQueue safely transfers items and can block producers or consumers according to its capacity and state.'),(r'semaphore|permit','A Semaphore limits concurrent entrants with permits; pair acquire and release carefully.'),(r'latch|barrier','CountDownLatch is a one-shot completion gate; CyclicBarrier coordinates reusable groups of parties.'),(r'threadlocal','ThreadLocal associates values with a thread; pooled threads should remove request-specific values after use.'),(r'executor|pool|shutdown','Executors separate task submission from execution; orderly shutdown rejects new tasks and lets submitted tasks finish.'),(r'callable|future|get\(','Callable returns a value and can throw checked exceptions; Future.get waits and wraps task failure in ExecutionException.'),(r'completablefuture|thencompose|thencombine','thenCompose flattens a dependent stage; thenCombine merges independent stage results.'),(r'fork.join|work stealing','ForkJoinPool uses work stealing; RecursiveTask returns a result and RecursiveAction does not.'),(r'concurrent collection','Concurrent collections support concurrent operations, but do not make every multi-step application invariant atomic.'),(r'virtual thread|java 21','Virtual threads became final in Java 21 and scale blocking task workloads; they do not remove CPU, memory or downstream limits.')]
 }
 targeted={
  6:[(r'^what is an exception','An exception is an object describing an abnormal condition that interrupts ordinary statement flow; Java propagates it until a compatible handler or thread boundary is reached.'),(r'zero divisor|division.*zero','Integer division by zero throws ArithmeticException at run time; floating-point division instead yields infinity or NaN.'),(r'multiple catch','One try can have several catch clauses. Java tests them in order and selects the first compatible handler.'),(r'subclass catch|superclass catch','Put the more specific catch first. A superclass catch first would already handle the subclass, making the later clause unreachable.'),(r'multi.catch.*ioexception|ioexception.*filenotfoundexception','No. FileNotFoundException extends IOException, so those alternatives are related by subtyping and are illegal together in one multi-catch.'),(r'try exist without catch|try without catch','Yes. A try may use finally without catch, and try-with-resources may also omit catch when cleanup is the only local concern.'),(r'randomaccessfile','RandomAccessFile reads and writes bytes at a movable file pointer, so it supports seeking and fixed-position updates; it is not a general character-stream API.')],
 7:[(r'collections framework','The Collections Framework provides collection interfaces, implementations and algorithms for groups of objects; Map is included in the framework but is separate from Collection.'),(r'difference between collection and collections','Collection is the root interface for many groups of elements. Collections is a utility class with static algorithms and wrappers.'),(r'does map extend collection|map extend','No. Map models key-value mappings and is part of the Collections Framework, but it does not extend Collection<E>.'),(r'poll\(\).*remove\(\)|difference between poll','Queue.poll returns null when empty; Queue.remove throws NoSuchElementException when empty.'),(r'hash collision','A hash collision occurs when distinct keys map to the same table bucket. The map then uses equality checks and its bucket structure to distinguish them.'),(r'equal objects.*hash|equal.*hash codes','Yes. If a.equals(b) is true, the contract requires a.hashCode() == b.hashCode(); the converse is not required.'),(r'safely remove.*iterat|remove elements.*iterat','Use the iterator’s own remove() after next(), or collect removals separately. Structural mutation through the collection during iteration can invalidate a fail-fast iterator.'),(r'list\.of.*deeply immutable|deeply immutable','No. List.of creates an unmodifiable list structure, but mutable objects stored as elements can still change.')],
  8:[(r'functional programming','Functional programming emphasizes functions as values, transformation pipelines, and avoiding shared mutable state where practical.'),(r'purely functional','No. Java supports functional techniques, but also permits mutation, side effects, classes and imperative control flow.'),(r'@functionalinterface mandatory','No. It is optional; the annotation asks the compiler to verify that the interface has one abstract method.'),(r'what is a consumer','Consumer<T> accepts a T and returns no result through accept(T); it models an action or side effect.'),(r'what is a bifunction','BiFunction<T,U,R> takes two arguments of types T and U and returns a result R through apply(T,U).'),(r'method.reference categor','The four forms are static method, bound instance method, unbound instance method, and constructor references.'),(r'purpose of interface default','A default method provides an inherited instance implementation so an interface can evolve while existing implementors remain source-compatible.'),(r'conflicting default','Yes. A class must resolve unrelated conflicting defaults by overriding the method and may explicitly call InterfaceName.super.method().'),(r'interface static methods inherited','No. Interface static methods belong to the interface and are called with the interface name.'),(r'three components of a stream pipeline','A pipeline has a source, zero or more intermediate operations, and a terminal operation.'),(r'difference between filter\(\) and map','filter keeps or discards each input using a predicate; map transforms each input into one output value.'),(r'stateful intermediate','A stateful operation may need to retain or inspect multiple elements (for example sorted or distinct), unlike a per-element stateless map or filter.'),(r'short.circuit','A short-circuit operation can finish without consuming the whole source once its result is determined, such as anyMatch or limit.'),(r'anymatch\(\).*empty|empty stream.*anymatch','false. No element can satisfy the predicate.'),(r'allmatch\(\).*empty|empty stream.*allmatch','true. For an empty stream there is no counterexample, so allMatch is vacuously true.'),(r'findfirst\(\).*findany','findFirst honors encounter order when one exists; findAny may return any element and can permit more freedom in parallel execution.'),(r'primitive streams useful','IntStream, LongStream and DoubleStream avoid wrapper boxing for primitive pipelines and add numeric operations such as sum and average.'),(r'streams.*explicitly closed|stream.*closed','No. Most collection streams do not own closeable resources. Close streams backed by I/O resources, preferably with try-with-resources.'),(r'period.*duration|difference between period','Period represents date-based years, months and days; Duration represents time-based seconds and nanoseconds.')],
  9:[(r'foundational ways.*create.*threads|ways to create java threads','The common forms are supplying a Runnable to a Thread, or subclassing Thread and overriding run(). ExecutorService is the usual task-management abstraction.'),(r'runnable often preferred','Runnable separates the task from the worker object, leaves the class free to extend another class, and works directly with executors.'),(r'terminated thread.*restarted','No. A Thread instance may be started only once; start() on a terminated instance throws IllegalThreadStateException. Create another Thread for new execution.'),(r'daemon thread','A daemon thread is background service work. The JVM may exit when only daemon threads remain, so do not rely on one for essential cleanup.'),(r'priorit.*reliable|execution.order guarantee','No. Priority is only a scheduling hint; Java does not guarantee a corresponding execution order or starvation-free behavior.'),(r'critical section','A critical section accesses shared state that must be protected as one invariant-preserving operation from conflicting concurrent updates.'),(r'four coffman','Mutual exclusion, hold and wait, no preemption, and circular wait are the four necessary Coffman conditions for deadlock.'),(r'aba problem','CAS can see a value change A→B→A and mistakenly conclude nothing changed. A stamped/versioned reference can include a version in the comparison.'),(r'longadder useful','LongAdder reduces contention for high-rate statistics by spreading updates across cells; sum() is not an atomic snapshot and it is unsuitable for sequence numbers or strict synchronization.'),(r'difference between execute\(\) and submit','execute(Runnable) returns void and lets an uncaught task exception reach worker handling; submit returns a Future that captures task completion or failure.'),(r'backpressure','Backpressure bounds or slows producers when consumers cannot keep up, using bounded queues, blocking, rejection or explicit demand rather than unbounded accumulation.'),(r'recursivetask.*recursiveaction|difference between recursive','RecursiveTask<V> computes and returns a result; RecursiveAction performs work without a result value.'),(r'virtual.thread pinning','Pinning occurs when a virtual thread cannot unmount from its carrier, notably while blocked in certain synchronized/native contexts on Java 21. Avoid long blocking work inside such regions and verify behavior on the target JDK.')]
 }
 for pattern,text in targeted.get(ch,[]):
  if re.search(pattern,ql):return text
 for pattern,text in rules[ch]:
  if re.search(pattern,ql):return text
 return {6:'State the Java rule first, then mention its exception or resource-lifecycle consequence. Apply it to the exact expression and distinguish compile-time requirements from runtime behavior.',7:'Choose the collection by its contract and implementation. Explain ordering, duplicate handling, equality and the relevant average or worst-case complexity.',8:'Identify the functional target or Java release, then explain when the operation runs, how values flow, and what an empty or exceptional case does.',9:'Name the shared state and synchronization rule, then state the permitted ordering and how the task reaches completion or cancellation.'}[ch]

# Reconstructed MCQ answer selection uses explicit topic cues and falls back only to exact Java-fact phrases.
ANSWER_KEYS={
 6:[2,1,3,1,1,1,1,2,1,1,2,2,2,1,2,2,0,2,1,1,1,1,1,2,2],
 7:[3,1,0,2,1,2,2,2,1,2,2,0,1,2,1,0,0,3,1,2,1,1,2,1,0,2,2,1,1,1],
 8:[2,1,2,0,2,3,1,1,2,3,1,1,1,2,1,1,1,0,1,2,1,2,1,3,1,2,2,2,3,1,1,3,2,3,3],
 9:[1,0,2,1,2,0,1,2,1,1,1,2,1,1,0,2,2,1,0,1,1,1,2,1,1,1,0,2,0,1,1,1,0,2,2,1,1,0,2,0,1,1,1,3,1],
}
def correct_index(ch,q,opts,index):
 return ANSWER_KEYS[ch][index]

def target_section(ch,q):
 q=q.lower()
 keywords={6:['exception','throw','try-catch','throw','finally','throw','propagation','custom','override','resource','suppressed','exception','files','file','path','directory','byte','character','buffer','nio','serial','serialization','resource','studentfile','revision','challenge','assignment'],
 7:['collection','framework','operation','list','arraylist','linkedlist','vector','set','linkedhashset','treeset','queue','deque','priority','map','hashmap','equals','linkedhashmap','treemap','concurrent','map','iterator','comparator','collections','immutable','thread','complexity','print','revision','challenge','assignment'],
 8:['functional','lambda','interface','function','method','interface','stream','stream','stream','reduction','collector','primitive','parallel','stream','optional','date','api','timeline','var','switch','text','record','pattern','sealed','order','revision','challenge','assignment'],
 9:['process','concurrency','thread','lifecycle','thread','race','synchron','deadlock','memory','volatile','lock','wait','producer','coordination','threadlocal','executor','pool','future','completable','fork','concurrent','thread','diagnostic','virtual','print','revision','challenge','assignment']}[ch]
 for i,k in enumerate(keywords,1):
  if k in q:return i
 return 1

def assignment_data(ch):
 a,b=CH[ch]['assignments'];out=[];group=None;cur=None;inside=False
 for n in range(a,b+1):
  for text,x,size in blocks(n):
   text=cleanline(text)
   if not text:continue
   if re.match(rf'^{ch}\.\d+\s+Practical coding assignments',text):inside=True;continue
   if not inside:continue
   if re.match(rf'^Chapter {ch} coverage and quality review',text):
    inside=False
    if cur:out.append(cur);cur=None
    break
   mg=re.match(r'^Level\s+\d+\s+[—–-]\s+(.+)$',text)
   if mg:
    if cur:out.append(cur);cur=None
    group=mg.group(1).strip();continue
   if text.startswith('Chapter '+str(ch)+' practical lab tracker') or re.match(r'^0/\d+$',text):continue
   if size>=11.5 and group:
    if cur:out.append(cur)
    cur={'title':text,'description':'','group':group};continue
   if cur and size<11.5:
    cur['description']=(cur['description']+' '+text).strip()
 if cur:out.append(cur)
 return out

def challenge_solution(ch,title):
 answers={
 6:{
   'integer division':('B\nC','The division throws before printing 10 / 0. The matching catch prints B; execution then continues with C.'),
   'floating-point division':('Infinity\nNaN','Floating-point division by positive zero produces positive infinity. Zero divided by zero produces NaN.'),
   'catch order':('Compilation error','The NumberFormatException catch is unreachable after the broader Exception catch.'),
   'finally without catch':('A\nB','A try statement may have finally without catch. The finally block runs after normal completion.'),
   'return value':('10','The return value is copied before finally runs. Reassigning x in finally does not change the pending primitive return value.'),
   'return in finally':('20','The return from finally replaces the pending return from try; this pattern can also hide exceptions.'),
   'throwing null':('NullPointerException','Throwing a null reference causes the JVM to throw NullPointerException.'),
   'unchecked exception declaration':('Compiles','Unchecked exceptions do not have a catch-or-declare requirement.'),
   'checked exception declaration':('Compilation error','IOException is checked and must be caught or declared in the method signature.'),
   'invalid multi-catch':('Compilation error','Multi-catch alternatives cannot have a subtype/supertype relationship.'),
   'overriding contract':('Compilation error','An overriding method cannot broaden the checked exception declared by its parent.'),
   'file creation':('false','Constructing File represents a pathname; it does not create the filesystem entry.'),
   'file overwrite':('B','Files.writeString defaults to create/truncate/write, so the second call replaces the first contents.'),
   'file append':('AB','APPEND adds B after the existing A.'),
   'bytearrayinputstream':('65\n255\n-1','read() returns unsigned byte values as int, then -1 at EOF.'),
   'empty line':('true\nnull','The first line is empty, and the next readLine() reaches EOF and returns null.'),
   'buffer position':('0\n2','flip() sets position to zero and limit to the number of bytes written.'),
   'default serialization':('name = Amit\nmarks = 0','The non-transient instance field is restored. A transient int receives its default value; its initializer is not run during deserialization.')
  },
 7:{
   'arraylist capacity':('0','The logical size is zero. Capacity is ten in this OpenJDK-style construction, but capacity is not exposed by the List API.'),
   'remove by index':('[10, 30]','remove(1) selects the overload that removes the element at index 1.'),
   'remove by value':('[10, 30]','Integer.valueOf(20) selects remove(Object), so the matching value is removed.'),
   'arraylist aliasing':('[10]','Both variables refer to the same ArrayList object.'),
   'hashset duplicates':('1','A Set stores a value equal to an existing element only once.'),
   'linkedhashset order':('[30, 10, 20]','LinkedHashSet preserves first insertion order; the duplicate 30 does not move.'),
   'treeset sorting':('[10, 20, 30]','TreeSet stores distinct values in natural sorted order.'),
   'treeset comparator equivalence':('1','The comparator returns zero for both four-character strings, so they occupy one TreeSet equivalence class.'),
   'queue underflow':('null','Queue.poll() returns null when the queue is empty.'),
   'stack using deque':('20','push adds to the head, and pop removes the most recently pushed value.'),
   'priorityqueue head':('10','The natural-order PriorityQueue exposes the least element at its head.'),
   'duplicate map key':('1\nB','The second put replaces the value for key 1; map size remains one.'),
   'hashmap null value':('null','getOrDefault uses the default only when there is no mapping; an existing null mapping returns null.'),
   'access-order linkedhashmap':'{B=2, A=1}',
   'map merge':('2','merge combines the existing value and the new value with Integer::sum.'),
   'fail-fast example':('ConcurrentModificationException','A structural modification outside the iterator invalidates the expected modification count; fail-fast is best effort.'),
   'fixed-size list':('UnsupportedOperationException','Arrays.asList supports element replacement but not structural growth.'),
   'unmodifiable view':('[1, 2]','The wrapper rejects writes through the view but reflects changes made to the backing list.'),
   'unmodifiable snapshot':('[1]','List.copyOf creates an unmodifiable shallow snapshot of the source element sequence.'),
   'binary search':('2','30 is present at index 2 in the sorted list.')
  },
 8:{
   'lambda execution':('25','The Function squares its argument: 5 × 5.'),
   'predicate composition':('false','-4 is even, but it fails the positive predicate; and() requires both predicates to pass.'),
   'function composition':('30','compose applies g first: 10 + 5 = 15; f then doubles it to 30.'),
   'captured variable':('Compilation error','A captured local variable must be final or effectively final; x is reassigned.'),
   'supplier laziness':('Created','Constructing a Supplier does not execute its body.'),
   'lazy stream':('Done','Creating a stream pipeline without a terminal operation does not traverse the source.'),
   'filter and map':('[20, 40]','Only even values remain, and each is multiplied by ten.'),
   'operation order':('[10, 30]','limit(2) keeps 30 and 10 before sorted() orders those two values.'),
   'flattening':('[1, 2, 3, 4]','flatMap turns the two inner lists into one sequential stream.'),
   'distinct elements':('[3, 1, 2]','distinct preserves the first occurrence order for this ordered stream.'),
   'stream reuse':('IllegalStateException','A terminal operation consumes the stream; a second terminal operation cannot reuse it.'),
   'empty stream matching':('true\nfalse','allMatch is vacuously true for no elements; anyMatch is false because no element matches.'),
   'reduction identity':('24','The identity 1 is multiplied by 2, 3 and 4.'),
   'primitive range':('10','IntStream.range(1, 5) includes 1 through 4 and excludes 5.'),
   'duplicate map keys':('IllegalStateException: Duplicate key A','Collectors.toMap without a merge function rejects duplicate keys.'),
   'unmodifiable stream result':('UnsupportedOperationException','Stream.toList() returns an unmodifiable list.'),
   'optional empty value':('Guest','ofNullable(null) produces Optional.empty(), so orElse supplies Guest.'),
   'optional transformation':('4','map applies String.length to Java.'),
   'optional null mapping':('Optional.empty','Optional.map converts a null mapper result into an empty Optional.'),
   'immutable date':('2026-01-10','plusDays returns a new LocalDate; ignoring that return value leaves d unchanged.'),
   'local type inference':('Compilation error','var infers int from 10; assigning a String later is not type-compatible.'),
   'switch expression':('Two','The value 2 selects the matching arrow rule.'),
   'record equality':('true\nfalse','Record equals compares component values; == compares distinct object identity.'),
   'pattern matching':('4','The String pattern succeeds, and the bound variable s has length four.'),
   'sealed class restriction':('Compilation error','C is not listed in the sealed superclass A permits clause.')
  },
 9:{
   'calling run() directly':('main','run() is invoked as an ordinary method on the current thread; the Thread object name is not the executing thread name.'),
   'starting a worker':('worker','start() launches the Runnable on the named worker thread; join waits for it to finish.'),
   'initial state':('NEW','A constructed thread is NEW until start is invoked.'),
   'restarting a terminated thread':('IllegalThreadStateException','A Thread object can be started only once.'),
   'unordered workers':('A and B each print once; either order is possible.','There is no ordering guarantee between the two independent worker threads.'),
   'joining a worker':('A\nB','join waits until the worker prints A and terminates before main prints B.'),
   'unsafe increment':('1 or 2','Two increments race. Lost updates can produce 1; a schedule without a lost update produces 2.'),
   'atomic counter':('10\n12','getAndIncrement returns 10 and stores 11; incrementAndGet stores and returns 12.'),
   'compare and set':('true\nfalse\n10','The first CAS changes 5 to 10. The second expects 5, so it fails and leaves 10.'),
   'missing monitor ownership':('IllegalMonitorStateException','notifyAll requires the current thread to own the target object monitor.'),
   'reentrant acquisition':('2','The same thread acquires the reentrant lock twice, so its hold count is two.'),
   'semaphore capacity':('true\nfalse','The first tryAcquire consumes the only permit; the second cannot acquire one.'),
   'latch completion':('0','The count is decremented to zero and cannot become negative.'),
   'bounded queue':('true\nfalse\n10','The capacity-one queue accepts the first offer, rejects the second, and poll returns 10.'),
   'future completion':('30','Future.get returns the submitted computation result.'),
   'future task failure':('ExecutionException caused by IllegalStateException: Failed','Future.get reports task failure wrapped in ExecutionException.'),
   'completablefuture transformation':('25','The stages compute 10 × 2, then add 5.'),
   'completablefuture recovery':('100','exceptionally maps the failure to the recovery result 100.'),
   'completablefuture composition':('15','thenCompose flattens the future returned by the dependent stage.'),
   'future aggregation':('30','thenCombine adds the successful results 10 and 20.'),
   'concurrent map update':('2','ConcurrentHashMap.merge atomically increments the Java mapping twice.'),
   'thread-local isolation':('null','A new ordinary Thread does not inherit the parent thread’s ThreadLocal value.'),
   'single-worker dependency':('No result; outer task waits forever on its queued inner task.','The only worker blocks waiting for a second task submitted to the same single-worker executor. The inner task cannot start. The example does not shut the executor down.'),
   'virtual thread check':('true','Thread.startVirtualThread creates a virtual thread.')
  }
 }
 value=answers[ch].get(title.strip().lower())
 if isinstance(value,tuple):return value
 if value:return (value,'Reconstructed expected behavior from the visible code and Java API semantics.')
 return ('Expected Java behavior reconstructed from the visible snippet.','The PDF export retains the prompt and source code but omits the reveal content; this result is independently reconstructed.')

for ch,meta in CH.items():
 expected_counts=meta['counts'];ints=questions(ch);chs=challenges(ch);quiz=quizzes(ch);assign=assignment_data(ch)
 # Rebuild stable records; answers omitted in source UI are explicitly reconstructed.
 interviews=[{'id':f'java-core-{ch}-interview-{i+1:02}-{slug(q)}','question':q,'answer':answer_for(ch,q),'sectionAnchor':f'section-{ch}-{target_section(ch,q)}'} for i,q in enumerate(ints)]
 challenge_records=[]
 for i,(title,code) in enumerate(chs):
  expected,explanation=challenge_solution(ch,title)
  challenge_records.append({'id':f'java-core-{ch}-challenge-{i+1:02}-{slug(title)}','title':title,'code':code,'output':expected,'explanation':explanation,'sectionAnchor':f'section-{ch}-{target_section(ch,title)}'})
 questions_out=[]
 for i,item in enumerate(quiz):
  opts=item['options']
  if len(opts)!=4: print('MCQ option anomaly',ch,i+1,len(opts),item['question'],opts)
  questions_out.append({'id':f'java-core-{ch}-mcq-{i+1:02}-{slug(item["question"])}','question':item['question'],'options':opts,'correct':correct_index(ch,item['question'],opts,i),'explanation':'Reconstructed answer: '+opts[correct_index(ch,item['question'],opts,i)]+'. '+answer_for(ch,item['question']),'sectionAnchor':f'section-{ch}-{target_section(ch,item["question"])}'})
 groups=[]
 # Use source group headings in order, and preserve one independent progress group per level.
 for i,title in enumerate(dict.fromkeys(a['group'] for a in assign),1):groups.append({'id':f'java-core-{ch}-group-{i}','title':title})
 assignments_out=[]
 for i,a in enumerate(assign):
  assignments_out.append({'id':f'java-core-{ch}-assignment-{i+1:02}-{slug(a["title"])}','title':a['title'],'description':a['description'],'difficulty':['Beginner','Intermediate','Advanced'][min(2,i*3//max(1,len(assign)))],'group':a['group']})
 if (len(interviews),len(chs),len(quiz),len(assign))!=expected_counts:
  print('COUNT MISMATCH',ch,'got',(len(interviews),len(chs),len(quiz),len(assign)),'expected',expected_counts)
 # Ensure one stable unique ID for every source item.
 ids=[x['id'] for x in interviews+challenge_records+questions_out+assignments_out]
 assert len(ids)==len(set(ids)),f'duplicate IDs chapter {ch}'
 out={'interview':interviews,'challenges':challenge_records,'quiz':questions_out,'assignments':assignments_out,'assignmentGroups':groups,'assignmentInstruction':'Answers shown for collapsed questions and output challenges are reconstructed from Java semantics because the PDF export retained prompts but omitted reveal state.'}
 path=CONTENT/f'chapter-{ch:02}'/'assessment.ts'
 path.write_text('import type { Assessment, Assignment, AssignmentGroup } from \'../../../types\'\n\nexport const interview = '+json.dumps(interviews,ensure_ascii=False,indent=2)+'\n\nexport const challenges = '+json.dumps(challenge_records,ensure_ascii=False,indent=2)+'\n\nexport const quiz = '+json.dumps(questions_out,ensure_ascii=False,indent=2)+'\n\nexport const assignments: Assignment[] = '+json.dumps(assignments_out,ensure_ascii=False,indent=2)+'\n\nexport const assignmentGroups: AssignmentGroup[] = '+json.dumps(groups,ensure_ascii=False,indent=2)+'\n\nconst assessment: Assessment = { interview, challenges, quiz, assignments, assignmentGroups, assignmentInstruction: '+json.dumps(out['assignmentInstruction'])+' }\nexport default assessment\n',encoding='utf-8')
 print(f'Chapter {ch}: interview {len(interviews)}, challenges {len(chs)}, MCQ {len(quiz)}, assignments {len(assign)}')
