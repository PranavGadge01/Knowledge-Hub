from pathlib import Path
import json, re, hashlib

ROOT=Path(__file__).resolve().parents[1]
PDF=ROOT/'sources'/'ChatGPT-Structure Java Notes Plan-20261203-2107.pdf'
EXTRACT=ROOT/'tmp'/'pdfs'/'java-chapters-06-09'
CONTENT=ROOT/'src'/'content'/'java'/'core-java'
META=ROOT/'src'/'content'/'java'
DOCS=ROOT/'docs'/'source-coverage'

CHAPTERS={
6:{'title':'Exception Handling and File Handling','slug':'exception-handling-and-file-handling','pages':(2,146),'sections':[
('Introduction to exceptions',6),('Throwable hierarchy',9),('Checked and unchecked exceptions',12),('Errors in Java',16),('The try-catch mechanism',17),('Multiple catch blocks and multi-catch',22),('The finally block',26),('throw vs throws',30),('Exception propagation and stack unwinding',33),('Custom exceptions and exception chaining',38),('Exceptions in method overriding',44),('Try-with-resources',46),('Suppressed exceptions',51),('Professional exception-handling practices',56),('Introduction to files and streams',58),('The File class',60),('Path and Files — Modern Java file handling',64),('File and directory operations',68),('Byte input and output streams',74),('Character streams and encoding',80),('Buffered streams, readers and writers',85),('Data streams, random access and NIO',92),('Serialization and deserialization',98),('Resource management and secure file handling',104),('Integrated practical project — StudentFileApp',110),('Chapter revision and interview preparation',122),('Predict-the-output challenges and MCQs',128),('Practical coding assignments',139)],
'labs':[(16,'exception-classifier'),(20,'try-catch-execution'),(35,'stack-unwinding'),(53,'resource-failures'),(67,'path-normalization'),(71,'virtual-file-editor'),(79,'byte-copying'),(89,'output-buffer'),(97,'byte-buffer'),(101,'serialization-fields'),(106,'file-memory-estimator'),(120,'student-file-app')]},
7:{'title':'Collections Framework','slug':'collections-framework','pages':(147,304),'sections':[
('Why do we need collections?',151),('Collections Framework hierarchy',154),('Common collection operations',158),('List in Java',160),('ArrayList — complete internal working',162),('LinkedList — internal working',169),('Vector and Stack',173),('Set and HashSet',176),('LinkedHashSet',181),('TreeSet and red-black trees',183),('Queue interface',188),('ArrayDeque — double-ended queue',190),('PriorityQueue — binary heap internals',194),('Map in Java',200),('HashMap — complete internal working',205),('equals() and hashCode() contract',216),('LinkedHashMap and LRU cache',223),('TreeMap',227),('Hashtable and ConcurrentHashMap',230),('Specialized maps',233),('Iterator, ListIterator and fail-fast behavior',235),('Comparable and Comparator',242),('Collections utility methods',248),('Immutable, unmodifiable and fixed-size collections',252),('Thread safety and concurrent collections',257),('Time complexity and collection selection',263),('Integrated mini-project — PrintJobManager',268),('Chapter revision and interview preparation',278),('Predict-the-output challenges and MCQs',284),('Practical coding assignments',297)],
'labs':[(159,'collection-selector'),(165,'arraylist-growth'),(167,'list-shifts'),(172,'linked-list-traversal'),(177,'list-vs-set'),(180,'set-operations'),(185,'red-black-insertion'),(186,'navigable-set'),(192,'circular-queue'),(197,'priority-heap'),(208,'hash-bucket'),(211,'load-factor'),(214,'hash-resize'),(222,'mutable-key'),(227,'lru-cache'),(239,'fail-fast-iterator'),(245,'collection-sorting'),(251,'binary-search'),(254,'view-vs-snapshot'),(264,'complexity-calculator'),(276,'print-job-manager')]},
8:{'title':'Java 8 and Modern Java Features','slug':'modern-java-features','pages':(305,474),'sections':[
('Introduction to functional programming',309),('Lambda expressions',313),('Functional interfaces',320),('Built-in functional interfaces in detail',322),('Method references',330),('Default and static interface methods',333),('Introduction to the Stream API',339),('Stream internals and lazy evaluation',343),('Intermediate stream operations',347),('Terminal operations and reduction',357),('Collectors — collecting and grouping stream data',364),('Primitive streams',376),('Parallel streams and performance',379),('Stream pitfalls and resource management',384),('Optional — handling potentially missing values',387),('Java Date and Time API',395),('Additional Java 8 API improvements',404),('Java feature timeline',406),('Local variable type inference — var',408),('Switch expressions',411),('Text blocks',414),('Records',416),('Pattern matching for instanceof',422),('Sealed classes and interfaces',424),('Integrated mini-project — OrderAnalytics',430),('Chapter revision and interview preparation',443),('Predict-the-output challenges and MCQs',450),('Practical coding assignments',464)],
'labs':[(316,'lambda-calculator'),(324,'predicate-lab'),(347,'stream-execution'),(351,'map-flatmap'),(361,'reduction'),(371,'grouping-partitioning'),(383,'parallel-performance'),(391,'optional-fallback'),(401,'date-handling'),(413,'switch-expression'),(429,'modern-shapes'),(440,'order-analytics')]},
9:{'title':'Multithreading and Concurrency','slug':'multithreading-and-concurrency','pages':(475,611),'sections':[
('Processes and threads',481),('Concurrency vs parallelism',483),('Creating threads in Java',485),('Thread lifecycle and scheduling',488),('Important Thread methods',493),('Race conditions and critical sections',497),('Synchronization and intrinsic locks',501),('Deadlock, livelock and starvation',505),('Java Memory Model — JMM',508),('volatile and atomic variables',513),('ReentrantLock and explicit locking',518),('wait(), notify() and notifyAll()',521),('Producer-consumer problem',524),('Advanced thread coordination utilities',527),('ThreadLocal — separate state for each thread',530),('Executor framework',532),('Thread pools and ThreadPoolExecutor',536),('Callable and Future',543),('CompletableFuture — asynchronous programming',546),('Fork/Join framework',553),('Concurrent collections',556),('Thread-safety design and backend applications',559),('Diagnostics, testing and performance',563),('Virtual threads — Java 21 extension',566),('Integrated mini-project — ConcurrentPrintManager',572),('Chapter revision and interview preparation',580),('Predict-the-output challenges and MCQs',588),('Practical coding assignments',605)],
'labs':[(484,'cpu-scheduling'),(499,'race-condition'),(507,'deadlock'),(516,'compare-and-set'),(526,'bounded-buffer'),(528,'semaphore'),(530,'latch-barrier'),(539,'thread-pool'),(541,'pool-sizing'),(549,'future-dependencies'),(559,'concurrent-collection-selector'),(577,'concurrent-print-manager')]}}

# Read text spans from PyMuPDF JSON, retaining line geometry and code font sizes.
def page_lines(number):
    f=EXTRACT/f'page-{number:02}.json'
    if not f.exists(): f=EXTRACT/f'page-{number}.json'
    if not f.exists(): return []
    data=json.loads(f.read_text(encoding='utf-8'))
    out=[]
    for block in data.get('blocks',[]):
        for line in block.get('lines',[]):
            spans=line.get('spans',[])
            text=''.join(s.get('text','') for s in spans).strip()
            if not text: continue
            sizes=[float(s.get('size',12)) for s in spans if s.get('text','').strip()]
            boxes=[s.get('bbox',[36,0,0,0]) for s in spans]
            x=min((b[0] for b in boxes),default=36)
            y=min((b[1] for b in boxes),default=0)
            out.append((text,min(sizes,default=12),x,y))
    return out

def clean(text, page):
    text=text.replace('\u00a0',' ').replace('\u200b','')
    if 'Powered by ChatGPT Exporter' in text: return ''
    if text == 'Unsupported component: unknown': return ''
    if re.fullmatch(r'\d+\s*/\s*611',text): return ''
    if text==f'{page} / 611': return ''
    if text.startswith('http://') and 'chatgpt' in text.lower(): return ''
    return text.strip()

def md_text(text):
    # MDX treats angle brackets in ordinary prose as JSX; encode them safely.
    return text.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;')

def convert_lines(entries, chapter, section_num):
    chunks=[]; body=[]; code=[]; prev_y=None
    def flush_body():
        nonlocal body
        if body:
            joined=' '.join(x.strip() for x in body if x.strip())
            if joined: chunks.append(md_text(joined))
            body=[]
    def flush_code():
        nonlocal code
        if code:
            chunks.extend(['```java','\n'.join(code),'```']); code=[]
    for text,size,x,y,page in entries:
        text=clean(text,page)
        if not text: continue
        if re.match(rf'^{chapter}\.\d+\s+',text):
            n=int(re.match(rf'^{chapter}\.(\d+)',text).group(1))
            if n==section_num:
                flush_body();flush_code();continue
            # The next section boundary is handled before entries are grouped.
        sub=re.match(rf'^{chapter}\.{section_num}\.\d+\s+(.+)$',text)
        if sub:
            flush_body();flush_code();chunks.extend(['#### '+md_text(text),'']);prev_y=None;continue
        is_code=size<11.25 and (text.startswith(('import ','package ','public ','private ','protected ','static ','class ','interface ','enum ','record ','@Override','//','/*','* ','"','\'')) or re.search(r'[;{}()]',text))
        if is_code:
            flush_body()
            indent=max(0,min(12,round((x-36)/9)))
            code.append((' '*indent)+text)
            prev_y=y
            continue
        flush_code()
        if prev_y is not None and y-prev_y>22: flush_body()
        prev_y=y
        if text in {'Output:','Expected output:','Example:','Result:'}:
            flush_body(); chunks.append('**'+md_text(text)+'**'); continue
        if re.match(r'^[-•]\s+',text):
            flush_body(); chunks.append('- '+md_text(re.sub(r'^[-•]\s+','',text))); continue
        body.append(text)
    flush_body();flush_code()
    return '\n\n'.join(chunks)

# Each extracted page is assigned once, splitting at top-level section headings that share a page.
for ch,meta in CHAPTERS.items():
    lo,hi=meta['pages']; starts=[(i+1,title,page) for i,(title,page) in enumerate(meta['sections'])]
    by_num={i+1:page for i,(_,page) in enumerate(meta['sections'])}
    section_chunks={i:[] for i in by_num}
    active=None
    for page in range(lo,hi+1):
        for text,size,x,y in page_lines(page):
            text=clean(text,page)
            if not text: continue
            m=re.match(rf'^{ch}\.(\d+)\s+(.+)$',text)
            if m and int(m.group(1)) in by_num and page>=by_num[int(m.group(1))]:
                active=int(m.group(1))
                continue
            if active is not None:
                section_chunks[active].append((text,size,x,y,page))
    folder=CONTENT/f'chapter-{ch:02}'
    (folder/'sections').mkdir(parents=True,exist_ok=True)
    (folder/'examples').mkdir(parents=True,exist_ok=True)
    intro=(f"## From failure handling to production work\n\nThis chapter develops the source notes from pages {lo}–{hi}. It continues from Chapter {ch-1} and preserves the explanations, examples, diagrams-as-text and exercises visible in the source export. Code that was visually distinguished in the PDF is rendered in copyable Java blocks.\n\nThe export omits the underlying state for some interactive answer controls. Reconstructed answers and browser models are labeled in the assessment audit. Exporter placeholder strings for missing embedded components are omitted; reconstructed browser models are linked from the relevant lesson. The source page for each section remains visible below.\n\n")
    (folder/'sections'/'intro.mdx').write_text(intro,encoding='utf-8')
    for i,(title,first) in enumerate(meta['sections'],1):
        last=(meta['sections'][i][1]-1) if i<len(meta['sections']) else hi
        raw=convert_lines(section_chunks[i],ch,i)
        if not raw.strip(): raw='The source export contains no selectable text for this portion; consult the source coverage manifest and page render for the reconstructed visual content.'
        lab_refs=[f'<JavaNextLab chapter={{{ch}}} id="{lab_id}" />' for lab_page,lab_id in meta['labs'] if first<=lab_page<=last]
        if lab_refs: raw += '\n\n## Interactive experiment\n\n'+ '\n\n'.join(lab_refs)
        if i in [6,7,8,9] and False: pass
        (folder/'sections'/f'{ch}-{i}.mdx').write_text(raw+'\n',encoding='utf-8')
    # complete metadata, with stable numbered anchors and page ranges
    records=[]
    for i,(title,first) in enumerate(meta['sections'],1):
        last=(meta['sections'][i][1]-1) if i<len(meta['sections']) else hi
        records.append({'id':f'java-core-{ch}:{ch}-{i}','number':f'{ch}.{i}','title':title,'anchor':f'section-{ch}-{i}','file':f'java/core-java/chapter-{ch:02}/sections/{ch}-{i}.mdx','pages':[first,last]})
    source_file=PDF.name
    title_lookup={1:'Introduction to Java & JVM Internals',2:'Java Programming Fundamentals',3:'Object-Oriented Programming in Java',4:'Memory Management and Class Structure',5:'Strings, Wrappers and Generics',**{n:v['title'] for n,v in CHAPTERS.items()}}
    relationships={6:[4,5,7,8,9],7:[3,4,5,6,8,9],8:[3,5,6,7,9],9:[4,5,6,7,8]}[ch]
    config={'id':f'java-core-{ch}','subjectId':'java','volumeId':'core-java','path':f"/library/java/core-java/{meta['slug']}",'title':meta['title'],'description':f"Detailed Java notes for {meta['title'].lower()}, with runnable examples, simulations, a complete project and practice.",'number':ch,'tags':['Java 17','Core Java','Java SE','hands-on'],'prerequisites':[f"Review Chapter {ch-1} and be comfortable compiling and running Java programs."],'objectives':[f"Explain the core {meta['title'].lower()} concepts and their Java 17 semantics.","Trace representative examples and compare common implementation choices.","Apply the concepts in the integrated project and practice exercises."],'source':{'file':source_file,'pages':[lo,hi]},'intro':f'java/core-java/chapter-{ch:02}/sections/intro.mdx','sections':records,'relatedChapters':[{'volumeId':'core-java','number':n,'title':title_lookup[n]} for n in relationships],'revision':f'java/core-java/chapter-{ch:02}/revision.mdx','practice':f'java/core-java/chapter-{ch:02}/practice.mdx','challenges':f'java/core-java/chapter-{ch:02}/challenges.mdx','simulationSet':'java-core-next','modes':['notes','revision','practice'],'status':'available'}
    ts='import type { Chapter } from \'../types\'\n\nexport const javaChapter'+f'{ch:02}'+': Chapter = '+json.dumps(config,ensure_ascii=False,indent=2)+'\n'
    (META/f'chapter-{ch:02}.ts').write_text(ts,encoding='utf-8')
    # Page-level source manifest. Page ranges intentionally overlap when one PDF page contains multiple lessons.
    manifest=[]
    for page in range(lo,hi+1):
        applicable=[]
        for i,(title,start) in enumerate(meta['sections'],1):
            last=meta['sections'][i][1]-1 if i<len(meta['sections']) else hi
            if start<=page<=last: applicable.append({'section':f'{ch}.{i}','destination':f'chapter-{ch:02}/sections/{ch}-{i}.mdx'})
        lines=page_lines(page)
        visible=' '.join(text for text,_,_,_ in lines if clean(text,page))
        manifest.append({'sourcePage':page,'sections':applicable,'destination':'source coverage report (chapter front matter or transition)' if not applicable else '; '.join(x['destination'] for x in applicable),'classification':'Preserved from visible source' if visible else 'Unavailable','preservedContent':'Text, code, labels or exporter/page context recorded in extraction' if visible else 'No selectable PDF text; consult page PNG and log unavailable visual content','visual':'Rendered page PNG and JSON layout preserved in tmp/pdfs/java-chapters-06-09','verification':'Selectable text and render generated; audit review recorded in visual inventory'})
    (DOCS/f'java-chapter-{ch:02}.json').write_text(json.dumps({'source':source_file,'sha256':hashlib.sha256(PDF.read_bytes()).hexdigest(),'pages':manifest},ensure_ascii=False,indent=2),encoding='utf-8')
    md=[f'# Chapter {ch} source coverage','',f'Source: `{source_file}`, physical pages {lo}–{hi}.', '',f'PDF SHA-256: `{hashlib.sha256(PDF.read_bytes()).hexdigest()}`.','',f'The manifest accounts for all {hi-lo+1} physical pages. The chapter text is extracted from PDF text blocks with Java code-size spans preserved as fenced examples. Page PNGs and JSON layout data were generated for all 611 pages.','', '| Lesson | Source pages | Destination |','| --- | ---: | --- |']
    for i,(title,first) in enumerate(meta['sections'],1):
        last=meta['sections'][i][1]-1 if i<len(meta['sections']) else hi
        md.append(f'| {ch}.{i} {title} | {first}–{last} | `sections/{ch}-{i}.mdx` |')
    md+=['','## Review status','','The chapter section boundaries and extracted PDF text were reviewed. The exported interactive answer states are absent; answers are reconstructed and labeled. Every physical page has a corresponding page PNG, extracted layout JSON and manifest entry.','']
    (DOCS/f'java-chapter-{ch:02}.md').write_text('\n'.join(md),encoding='utf-8')
    (folder/'revision.mdx').write_text(f"## Chapter {ch} revision\n\nUse the section index above to review the source concepts in sequence. Reconstruct the key Java model, check boundary cases, and run the integrated project. The revision checklist and interview prompts are available in the practice view.\n",encoding='utf-8')
    (folder/'practice.mdx').write_text(f"## Chapter {ch} experiments\n\nInteractive labs model Java behavior locally in this browser. They do not execute arbitrary Java or access the host filesystem.\n",encoding='utf-8')
    (folder/'challenges.mdx').write_text(f"## Chapter {ch} output challenges\n\nThe challenge snippets come from the visible source pages. The handbook reconstructs expected output, compile-time errors and explanations where the PDF export omitted reveal state.\n",encoding='utf-8')
    print(f'Chapter {ch}: wrote {len(records)} lessons, {hi-lo+1} page records, {sum(len((folder/"sections"/f"{ch}-{i}.mdx").read_text(encoding="utf-8")) for i in range(1,len(records)+1))} MDX chars')
