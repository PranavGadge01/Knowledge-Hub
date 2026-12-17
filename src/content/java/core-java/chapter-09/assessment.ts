import type { Assessment, Assignment, AssignmentGroup } from '../../../types'

export const interview = [
  {
    "id": "java-core-9-interview-01-what-is-the-difference-between-a-process-and-a-thread",
    "question": "What is the difference between a process and a thread?",
    "answer": "Threads in one process can share heap objects, while each thread has its own stack and execution state.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-02-what-is-the-difference-between-concurrency-and-parallelism",
    "question": "What is the difference between concurrency and parallelism?",
    "answer": "Concurrency describes overlapping progress; parallelism means work executes at the same instant on multiple processing resources.",
    "sectionAnchor": "section-9-2"
  },
  {
    "id": "java-core-9-interview-03-can-concurrency-exist-on-a-single-cpu-core",
    "question": "Can concurrency exist on a single CPU core?",
    "answer": "Concurrency describes overlapping progress; parallelism means work executes at the same instant on multiple processing resources.",
    "sectionAnchor": "section-9-2"
  },
  {
    "id": "java-core-9-interview-04-what-are-the-two-foundational-ways-to-create-java-threads",
    "question": "What are the two foundational ways to create Java threads?",
    "answer": "The common forms are supplying a Runnable to a Thread, or subclassing Thread and overriding run(). ExecutorService is the usual task-management abstraction.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-05-why-is-runnable-often-preferred-over-extending-thread",
    "question": "Why is Runnable often preferred over extending Thread?",
    "answer": "Runnable separates the task from the worker object, leaves the class free to extend another class, and works directly with executors.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-06-what-is-the-difference-between-start-and-run",
    "question": "What is the difference between start() and run()?",
    "answer": "Thread.start() arranges independent execution; calling run() directly is an ordinary method call on the current thread.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-07-can-a-terminated-thread-object-be-restarted",
    "question": "Can a terminated Thread object be restarted?",
    "answer": "No. A Thread instance may be started only once; start() on a terminated instance throws IllegalThreadStateException. Create another Thread for new execution.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-08-what-are-the-six-official-java-thread-states",
    "question": "What are the six official Java thread states?",
    "answer": "Java defines NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING and TERMINATED thread states.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-09-does-java-have-a-separate-running-thread-state",
    "question": "Does Java have a separate RUNNING thread state?",
    "answer": "Java defines NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING and TERMINATED thread states.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-10-does-thread-sleep-release-a-synchronized-lock",
    "question": "Does Thread.sleep() release a synchronized lock?",
    "answer": "sleep() pauses the current thread for a duration and does not release monitors it owns.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-11-what-does-join-do",
    "question": "What does join() do?",
    "answer": "join() waits for a target thread to terminate; interruption of the waiting thread is reported cooperatively.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-12-what-does-interrupt-do",
    "question": "What does interrupt() do?",
    "answer": "interrupt() requests cooperative cancellation; code should observe or preserve interruption and clean up.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-13-what-is-the-difference-between-isinterrupted-and-interrupted",
    "question": "What is the difference between isInterrupted() and interrupted()?",
    "answer": "interrupt() requests cooperative cancellation; code should observe or preserve interruption and clean up.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-14-what-is-a-daemon-thread",
    "question": "What is a daemon thread?",
    "answer": "A daemon thread is background service work. The JVM may exit when only daemon threads remain, so do not rely on one for essential cleanup.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-15-are-thread-priorities-reliable-execution-order-guarantees",
    "question": "Are thread priorities reliable execution-order guarantees?",
    "answer": "No. Priority is only a scheduling hint; Java does not guarantee a corresponding execution order or starvation-free behavior.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-16-what-is-a-race-condition",
    "question": "What is a race condition?",
    "answer": "A read-modify-write increment is not atomic. Protect the invariant with synchronization or an atomic counter.",
    "sectionAnchor": "section-9-6"
  },
  {
    "id": "java-core-9-interview-17-what-is-a-data-race",
    "question": "What is a data race?",
    "answer": "A read-modify-write increment is not atomic. Protect the invariant with synchronization or an atomic counter.",
    "sectionAnchor": "section-9-6"
  },
  {
    "id": "java-core-9-interview-18-is-count-atomic",
    "question": "Is count++ atomic?",
    "answer": "A read-modify-write increment is not atomic. Protect the invariant with synchronization or an atomic counter.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-19-what-is-a-critical-section",
    "question": "What is a critical section?",
    "answer": "A critical section accesses shared state that must be protected as one invariant-preserving operation from conflicting concurrent updates.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-20-what-does-synchronized-provide",
    "question": "What does synchronized provide?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-21-what-is-the-lock-used-by-an-instance-synchronized-method",
    "question": "What is the lock used by an instance synchronized method?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-22-what-is-the-lock-used-by-a-static-synchronized-method",
    "question": "What is the lock used by a static synchronized method?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-23-can-synchronized-methods-execute-simultaneously-on-two-different-insta",
    "question": "Can synchronized methods execute simultaneously on two different instances?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-24-what-is-a-reentrant-lock",
    "question": "What is a reentrant lock?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-interview-25-does-synchronized-release-its-monitor-when-an-exception-occurs",
    "question": "Does synchronized release its monitor when an exception occurs?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-26-what-is-deadlock",
    "question": "What is deadlock?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-8"
  },
  {
    "id": "java-core-9-interview-27-what-are-the-four-coffman-conditions",
    "question": "What are the four Coffman conditions?",
    "answer": "Mutual exclusion, hold and wait, no preemption, and circular wait are the four necessary Coffman conditions for deadlock.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-28-how-can-lock-ordering-prevent-deadlock",
    "question": "How can lock ordering prevent deadlock?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-8"
  },
  {
    "id": "java-core-9-interview-29-what-is-livelock",
    "question": "What is livelock?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-interview-30-what-is-starvation",
    "question": "What is starvation?",
    "answer": "Livelock keeps making state changes without progress; starvation is indefinite lack of access to a needed resource.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-31-what-is-the-java-memory-model",
    "question": "What is the Java Memory Model?",
    "answer": "The Java Memory Model specifies visibility and ordering; volatile establishes visibility/order but does not make compound increments atomic.",
    "sectionAnchor": "section-9-9"
  },
  {
    "id": "java-core-9-interview-32-what-is-happens-before",
    "question": "What is happens-before?",
    "answer": "The Java Memory Model specifies visibility and ordering; volatile establishes visibility/order but does not make compound increments atomic.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-33-does-successful-join-establish-memory-visibility",
    "question": "Does successful join() establish memory visibility?",
    "answer": "join() waits for a target thread to terminate; interruption of the waiting thread is reported cooperatively.",
    "sectionAnchor": "section-9-9"
  },
  {
    "id": "java-core-9-interview-34-what-does-volatile-guarantee",
    "question": "What does volatile guarantee?",
    "answer": "The Java Memory Model specifies visibility and ordering; volatile establishes visibility/order but does not make compound increments atomic.",
    "sectionAnchor": "section-9-10"
  },
  {
    "id": "java-core-9-interview-35-does-volatile-make-count-atomic",
    "question": "Does volatile make count++ atomic?",
    "answer": "A read-modify-write increment is not atomic. Protect the invariant with synchronization or an atomic counter.",
    "sectionAnchor": "section-9-10"
  },
  {
    "id": "java-core-9-interview-36-what-is-cas",
    "question": "What is CAS?",
    "answer": "CAS atomically changes a value only when its current value matches the expected value.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-37-what-is-the-aba-problem",
    "question": "What is the ABA problem?",
    "answer": "CAS can see a value change A→B→A and mistakenly conclude nothing changed. A stamped/versioned reference can include a version in the comparison.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-38-when-is-longadder-useful",
    "question": "When is LongAdder useful?",
    "answer": "LongAdder reduces contention for high-rate statistics by spreading updates across cells; sum() is not an atomic snapshot and it is unsuitable for sequence numbers or strict synchronization.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-39-what-is-reentrantlock",
    "question": "What is ReentrantLock?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-interview-40-why-must-unlock-normally-be-in-finally",
    "question": "Why must unlock() normally be in finally?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-interview-41-does-a-fair-lock-guarantee-fair-cpu-scheduling",
    "question": "Does a fair lock guarantee fair CPU scheduling?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-interview-42-why-are-wait-and-notify-in-object",
    "question": "Why are wait() and notify() in Object?",
    "answer": "Object.wait releases that object’s monitor while waiting and must be called while owning it; recheck conditions in a loop.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-interview-43-why-must-wait-be-used-inside-a-condition-checking-loop",
    "question": "Why must wait() be used inside a condition-checking loop?",
    "answer": "Object.wait releases that object’s monitor while waiting and must be called while owning it; recheck conditions in a loop.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-interview-44-does-notify-immediately-release-the-monitor",
    "question": "Does notify() immediately release the monitor?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-45-what-is-the-difference-between-sleep-and-wait",
    "question": "What is the difference between sleep() and wait()?",
    "answer": "sleep() pauses the current thread for a duration and does not release monitors it owns.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-interview-46-what-is-blockingqueue",
    "question": "What is BlockingQueue?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-interview-47-what-is-semaphore",
    "question": "What is Semaphore?",
    "answer": "A Semaphore limits concurrent entrants with permits; pair acquire and release carefully.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-48-what-is-countdownlatch",
    "question": "What is CountDownLatch?",
    "answer": "CountDownLatch is a one-shot completion gate; CyclicBarrier coordinates reusable groups of parties.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-49-what-is-cyclicbarrier",
    "question": "What is CyclicBarrier?",
    "answer": "CountDownLatch is a one-shot completion gate; CyclicBarrier coordinates reusable groups of parties.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-50-what-is-threadlocal",
    "question": "What is ThreadLocal?",
    "answer": "ThreadLocal associates values with a thread; pooled threads should remove request-specific values after use.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-51-why-should-threadlocal-values-be-removed-in-worker-pools",
    "question": "Why should ThreadLocal values be removed in worker pools?",
    "answer": "ThreadLocal associates values with a thread; pooled threads should remove request-specific values after use.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-52-what-is-executorservice",
    "question": "What is ExecutorService?",
    "answer": "Executors separate task submission from execution; orderly shutdown rejects new tasks and lets submitted tasks finish.",
    "sectionAnchor": "section-9-16"
  },
  {
    "id": "java-core-9-interview-53-what-is-the-difference-between-execute-and-submit",
    "question": "What is the difference between execute() and submit()?",
    "answer": "execute(Runnable) returns void and lets an uncaught task exception reach worker handling; submit returns a Future that captures task completion or failure.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-54-what-is-the-difference-between-shutdown-and-shutdownnow",
    "question": "What is the difference between shutdown() and shutdownNow()?",
    "answer": "Executors separate task submission from execution; orderly shutdown rejects new tasks and lets submitted tasks finish.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-55-does-newfixedthreadpool-use-a-bounded-queue",
    "question": "Does newFixedThreadPool() use a bounded queue?",
    "answer": "Executors separate task submission from execution; orderly shutdown rejects new tasks and lets submitted tasks finish.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-56-when-does-threadpoolexecutor-ordinarily-grow-beyond-corepoolsize",
    "question": "When does ThreadPoolExecutor ordinarily grow beyond corePoolSize?",
    "answer": "Executors separate task submission from execution; orderly shutdown rejects new tasks and lets submitted tasks finish.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-57-what-is-backpressure",
    "question": "What is backpressure?",
    "answer": "Backpressure bounds or slows producers when consumers cannot keep up, using bounded queues, blocking, rejection or explicit demand rather than unbounded accumulation.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-58-what-is-the-difference-between-callable-and-runnable",
    "question": "What is the difference between Callable and Runnable?",
    "answer": "Callable returns a value and can throw checked exceptions; Future.get waits and wraps task failure in ExecutionException.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-59-does-future-isdone-guarantee-success",
    "question": "Does Future.isDone() guarantee success?",
    "answer": "Callable returns a value and can throw checked exceptions; Future.get waits and wraps task failure in ExecutionException.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-interview-60-does-a-timed-future-get-automatically-cancel-the-task-on-timeout",
    "question": "Does a timed Future.get() automatically cancel the task on timeout?",
    "answer": "Callable returns a value and can throw checked exceptions; Future.get waits and wraps task failure in ExecutionException.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-interview-61-what-is-completablefuture",
    "question": "What is CompletableFuture?",
    "answer": "Callable returns a value and can throw checked exceptions; Future.get waits and wraps task failure in ExecutionException.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-interview-62-what-is-the-difference-between-thenapply-and-thencompose",
    "question": "What is the difference between thenApply() and thenCompose()?",
    "answer": "thenCompose flattens a dependent stage; thenCombine merges independent stage results.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-63-what-is-thencombine-used-for",
    "question": "What is thenCombine() used for?",
    "answer": "thenCompose flattens a dependent stage; thenCombine merges independent stage results.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-64-what-is-the-difference-between-get-and-join-on-completablefuture",
    "question": "What is the difference between get() and join() on CompletableFuture?",
    "answer": "join() waits for a target thread to terminate; interruption of the waiting thread is reported cooperatively.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-interview-65-does-completablefuture-anyof-mean-first-successful-result",
    "question": "Does CompletableFuture.anyOf() mean first successful result?",
    "answer": "Callable returns a value and can throw checked exceptions; Future.get waits and wraps task failure in ExecutionException.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-interview-66-what-is-forkjoinpool",
    "question": "What is ForkJoinPool?",
    "answer": "join() waits for a target thread to terminate; interruption of the waiting thread is reported cooperatively.",
    "sectionAnchor": "section-9-17"
  },
  {
    "id": "java-core-9-interview-67-what-is-the-difference-between-recursivetask-and-recursiveaction",
    "question": "What is the difference between RecursiveTask and RecursiveAction?",
    "answer": "RecursiveTask<V> computes and returns a result; RecursiveAction performs work without a result value.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-68-does-concurrenthashmap-make-every-compound-operation-atomic",
    "question": "Does ConcurrentHashMap make every compound operation atomic?",
    "answer": "Concurrency describes overlapping progress; parallelism means work executes at the same instant on multiple processing resources.",
    "sectionAnchor": "section-9-21"
  },
  {
    "id": "java-core-9-interview-69-can-a-java-synchronized-lock-protect-data-across-multiple-jvms",
    "question": "Can a Java synchronized lock protect data across multiple JVMs?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-70-what-is-thread-starvation-deadlock",
    "question": "What is thread starvation deadlock?",
    "answer": "An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-71-which-java-version-permanently-introduced-virtual-threads",
    "question": "Which Java version permanently introduced virtual threads?",
    "answer": "Virtual threads became final in Java 21 and scale blocking task workloads; they do not remove CPU, memory or downstream limits.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-72-do-virtual-threads-make-cpu-bound-calculations-automatically-faster",
    "question": "Do virtual threads make CPU-bound calculations automatically faster?",
    "answer": "Virtual threads became final in Java 21 and scale blocking task workloads; they do not remove CPU, memory or downstream limits.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-73-should-virtual-threads-normally-be-pooled",
    "question": "Should virtual threads normally be pooled?",
    "answer": "Executors separate task submission from execution; orderly shutdown rejects new tasks and lets submitted tasks finish.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-74-what-is-virtual-thread-pinning",
    "question": "What is virtual-thread pinning?",
    "answer": "Pinning occurs when a virtual thread cannot unmount from its carrier, notably while blocked in certain synchronized/native contexts on Java 21. Avoid long blocking work inside such regions and verify behavior on the target JDK.",
    "sectionAnchor": "section-9-3"
  }
]

export const challenges = [
  {
    "id": "java-core-9-challenge-01-calling-run-directly",
    "title": "Calling run() directly",
    "code": "Thread t = new Thread(() ->\nSystem.out.println(Thread.currentThread().getName()),\n\"worker\");\nt.run();",
    "output": "main",
    "explanation": "run() is invoked as an ordinary method on the current thread; the Thread object name is not the executing thread name.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-02-starting-a-worker",
    "title": "Starting a worker",
    "code": "Thread t = new Thread(() ->\nSystem.out.println(Thread.currentThread().getName()),\n\"worker\");\nt.start();\nt.join();",
    "output": "worker",
    "explanation": "start() launches the Runnable on the named worker thread; join waits for it to finish.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-03-initial-state",
    "title": "Initial state",
    "code": "Thread t = new Thread(() -> {});\nSystem.out.println(t.getState());",
    "output": "NEW",
    "explanation": "A constructed thread is NEW until start is invoked.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-04-restarting-a-terminated-thread",
    "title": "Restarting a terminated thread",
    "code": "Thread t = new Thread(() -> {});\nt.start();\nt.join();\nt.start();",
    "output": "IllegalThreadStateException",
    "explanation": "A Thread object can be started only once.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-challenge-05-unordered-workers",
    "title": "Unordered workers",
    "code": "new Thread(() -> System.out.println(\"A\")).start();\nnew Thread(() -> System.out.println(\"B\")).start();",
    "output": "A and B each print once; either order is possible.",
    "explanation": "There is no ordering guarantee between the two independent worker threads.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-06-joining-a-worker",
    "title": "Joining a worker",
    "code": "Thread t = new Thread(() -> System.out.println(\"A\"));\nt.start();\nt.join();\nSystem.out.println(\"B\");",
    "output": "A\nB",
    "explanation": "join waits until the worker prints A and terminates before main prints B.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-07-unsafe-increment",
    "title": "Unsafe increment",
    "code": "// Shared field: int count = 0;\nRunnable r = () -> count++;\nThread a = new Thread(r);\nThread b = new Thread(r);\na.start(); b.start();\na.join(); b.join();\nSystem.out.println(count);",
    "output": "1 or 2",
    "explanation": "Two increments race. Lost updates can produce 1; a schedule without a lost update produces 2.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-08-atomic-counter",
    "title": "Atomic counter",
    "code": "AtomicInteger n = new AtomicInteger(10);\nSystem.out.println(n.getAndIncrement());\nSystem.out.println(n.incrementAndGet());",
    "output": "10\n12",
    "explanation": "getAndIncrement returns 10 and stores 11; incrementAndGet stores and returns 12.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-09-compare-and-set",
    "title": "Compare and set",
    "code": "AtomicInteger n = new AtomicInteger(5);\nSystem.out.println(n.compareAndSet(5,10));\nSystem.out.println(n.compareAndSet(5,20));\nSystem.out.println(n.get());",
    "output": "true\nfalse\n10",
    "explanation": "The first CAS changes 5 to 10. The second expects 5, so it fails and leaves 10.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-10-missing-monitor-ownership",
    "title": "Missing monitor ownership",
    "code": "Object lock = new Object();\nlock.notifyAll();",
    "output": "IllegalMonitorStateException",
    "explanation": "notifyAll requires the current thread to own the target object monitor.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-11-reentrant-acquisition",
    "title": "Reentrant acquisition",
    "code": "ReentrantLock lock = new ReentrantLock();\nlock.lock();\nlock.lock();\nSystem.out.println(lock.getHoldCount());\nlock.unlock();\nlock.unlock();",
    "output": "2",
    "explanation": "The same thread acquires the reentrant lock twice, so its hold count is two.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-12-semaphore-capacity",
    "title": "Semaphore capacity",
    "code": "Semaphore s = new Semaphore(1);\nSystem.out.println(s.tryAcquire());\nSystem.out.println(s.tryAcquire());",
    "output": "true\nfalse",
    "explanation": "The first tryAcquire consumes the only permit; the second cannot acquire one.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-13-latch-completion",
    "title": "Latch completion",
    "code": "CountDownLatch latch = new CountDownLatch(2);\nlatch.countDown();\nlatch.countDown();\nlatch.countDown();\nSystem.out.println(latch.getCount());",
    "output": "0",
    "explanation": "The count is decremented to zero and cannot become negative.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-14-bounded-queue",
    "title": "Bounded queue",
    "code": "BlockingQueue<Integer> q = new ArrayBlockingQueue<>(1);\nSystem.out.println(q.offer(10));\nSystem.out.println(q.offer(20));\nSystem.out.println(q.poll());",
    "output": "true\nfalse\n10",
    "explanation": "The capacity-one queue accepts the first offer, rejects the second, and poll returns 10.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-15-future-completion",
    "title": "Future completion",
    "code": "ExecutorService e = Executors.newSingleThreadExecutor();\ntry {\nFuture<Integer> f = e.submit(() -> 10 + 20);\nSystem.out.println(f.get());\n} finally { e.shutdown(); }",
    "output": "30",
    "explanation": "Future.get returns the submitted computation result.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-challenge-16-future-task-failure",
    "title": "Future task failure",
    "code": "ExecutorService e = Executors.newSingleThreadExecutor();\ntry {\nFuture<Integer> f = e.submit(() -> {\nthrow new IllegalStateException(\"Failed\");\n});\nf.get();\n} finally { e.shutdown(); }",
    "output": "ExecutionException caused by IllegalStateException: Failed",
    "explanation": "Future.get reports task failure wrapped in ExecutionException.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-challenge-17-completablefuture-transformation",
    "title": "CompletableFuture transformation",
    "code": "System.out.println(CompletableFuture.completedFuture(10)\n.thenApply(n -> n * 2)\n.thenApply(n -> n + 5)\n.join());",
    "output": "25",
    "explanation": "The stages compute 10 × 2, then add 5.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-challenge-18-completablefuture-recovery",
    "title": "CompletableFuture recovery",
    "code": "System.out.println(CompletableFuture.<Integer>failedFuture(\nnew RuntimeException(\"Failed\")\n).exceptionally(e -> 100).join());",
    "output": "100",
    "explanation": "exceptionally maps the failure to the recovery result 100.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-challenge-19-completablefuture-composition",
    "title": "CompletableFuture composition",
    "code": "var f = CompletableFuture.completedFuture(10)\n.thenCompose(n -> CompletableFuture.completedFuture(n + 5));\nSystem.out.println(f.join());",
    "output": "15",
    "explanation": "thenCompose flattens the future returned by the dependent stage.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-challenge-20-future-aggregation",
    "title": "Future aggregation",
    "code": "var a = CompletableFuture.completedFuture(10);\nvar b = CompletableFuture.completedFuture(20);\nSystem.out.println(a.thenCombine(b,Integer::sum).join());",
    "output": "30",
    "explanation": "thenCombine adds the successful results 10 and 20.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-challenge-21-concurrent-map-update",
    "title": "Concurrent map update",
    "code": "ConcurrentMap<String,Integer> m = new ConcurrentHashMap<>();\nm.merge(\"Java\",1,Integer::sum);\nm.merge(\"Java\",1,Integer::sum);\nSystem.out.println(m.get(\"Java\"));",
    "output": "2",
    "explanation": "ConcurrentHashMap.merge atomically increments the Java mapping twice.",
    "sectionAnchor": "section-9-21"
  },
  {
    "id": "java-core-9-challenge-22-thread-local-isolation",
    "title": "Thread-local isolation",
    "code": "ThreadLocal<String> t = new ThreadLocal<>();\nt.set(\"Main\");\nThread worker = new Thread(() -> System.out.println(t.get()));\nworker.start();\nworker.join();\nt.remove();",
    "output": "null",
    "explanation": "A new ordinary Thread does not inherit the parent thread’s ThreadLocal value.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-challenge-23-single-worker-dependency",
    "title": "Single-worker dependency",
    "code": "ExecutorService e = Executors.newFixedThreadPool(1);\ne.submit(() -> e.submit(() -> 42).get());",
    "output": "No result; outer task waits forever on its queued inner task.",
    "explanation": "The only worker blocks waiting for a second task submitted to the same single-worker executor. The inner task cannot start. The example does not shut the executor down.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-challenge-24-virtual-thread-check",
    "title": "Virtual thread check",
    "code": "Thread t = Thread.startVirtualThread(() ->\nSystem.out.println(Thread.currentThread().isVirtual()));\nt.join();",
    "output": "true",
    "explanation": "Thread.startVirtualThread creates a virtual thread.",
    "sectionAnchor": "section-9-3"
  }
]

export const quiz = [
  {
    "id": "java-core-9-mcq-01-which-resources-are-normally-shared-among-threads-in-the-same-jvm-proc",
    "question": "Which resources are normally shared among threads in the same JVM process?",
    "options": [
      "All local variables",
      "Heap objects accessible to the threads",
      "Each thread's private execution stack",
      "Each thread's program counter"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: Heap objects accessible to the threads. Threads in one process can share heap objects, while each thread has its own stack and execution state.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-mcq-02-can-concurrent-execution-exist-without-multiple-cpu-cores",
    "question": "Can concurrent execution exist without multiple CPU cores?",
    "options": [
      "Yes",
      "No",
      "Only with virtual threads",
      "Only with processes"
    ],
    "correct": 0,
    "explanation": "Reconstructed answer: Yes. Concurrency describes overlapping progress; parallelism means work executes at the same instant on multiple processing resources.",
    "sectionAnchor": "section-9-21"
  },
  {
    "id": "java-core-9-mcq-03-which-method-starts-independent-thread-execution",
    "question": "Which method starts independent thread execution?",
    "options": [
      "run()",
      "join()",
      "start()",
      "sleep()"
    ],
    "correct": 2,
    "explanation": "Reconstructed answer: start(). Name the shared state and synchronization rule, then state the permitted ordering and how the task reaches completion or cancellation.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-mcq-04-what-is-the-state-of-a-newly-constructed-unstarted-thread",
    "question": "What is the state of a newly constructed, unstarted Thread?",
    "options": [
      "WAITING",
      "NEW",
      "BLOCKED",
      "TERMINATED"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: NEW. Java defines NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING and TERMINATED thread states.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-mcq-05-how-many-official-thread-state-values-exist-in-java-17",
    "question": "How many official Thread.State values exist in Java 17?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correct": 2,
    "explanation": "Reconstructed answer: 6. Java defines NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING and TERMINATED thread states.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-mcq-06-which-state-specifically-represents-waiting-to-acquire-an-intrinsic-mo",
    "question": "Which state specifically represents waiting to acquire an intrinsic monitor?",
    "options": [
      "BLOCKED",
      "NEW",
      "TERMINATED",
      "RUNNABLE"
    ],
    "correct": 0,
    "explanation": "Reconstructed answer: BLOCKED. Java defines NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING and TERMINATED thread states.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-mcq-07-does-sleep-release-a-held-intrinsic-monitor",
    "question": "Does sleep() release a held intrinsic monitor?",
    "options": [
      "Always",
      "Never merely because of sleep()",
      "Only for static methods",
      "Only after 100 milliseconds"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: Never merely because of sleep(). sleep() pauses the current thread for a duration and does not release monitors it owns.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-mcq-08-which-method-waits-for-another-thread-to-terminate",
    "question": "Which method waits for another thread to terminate?",
    "options": [
      "interrupt()",
      "yield()",
      "join()",
      "run()"
    ],
    "correct": 2,
    "explanation": "Reconstructed answer: join(). Name the shared state and synchronization rule, then state the permitted ordering and how the task reaches completion or cancellation.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-mcq-09-which-method-checks-and-clears-the-current-thread-s-interrupt-status",
    "question": "Which method checks and clears the current thread's interrupt status?",
    "options": [
      "isInterrupted()",
      "Thread.interrupted()",
      "interrupt()",
      "isAlive()"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: Thread.interrupted(). interrupt() requests cooperative cancellation; code should observe or preserve interruption and clean up.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-mcq-10-can-a-started-thread-instance-be-started-again-after-termination",
    "question": "Can a started Thread instance be started again after termination?",
    "options": [
      "Yes",
      "No",
      "Only when daemon",
      "Only after join"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: No. Name the shared state and synchronization rule, then state the permitted ordering and how the task reaches completion or cancellation.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-mcq-11-which-monitor-protects-an-instance-synchronized-method",
    "question": "Which monitor protects an instance synchronized method?",
    "options": [
      "Thread.class",
      "The current object",
      "Every object of that class",
      "The entire JVM"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: The current object. An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-mcq-12-which-monitor-protects-a-static-synchronized-method",
    "question": "Which monitor protects a static synchronized method?",
    "options": [
      "The calling thread",
      "The caller's stack",
      "The declaring Class object",
      "Every instance"
    ],
    "correct": 2,
    "explanation": "Reconstructed answer: The declaring Class object. An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-mcq-13-is-an-ordinary-shared-int-increment-automatically-atomic",
    "question": "Is an ordinary shared int increment automatically atomic?",
    "options": [
      "Yes",
      "No",
      "Only for small integers",
      "Only when inside main"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: No. A read-modify-write increment is not atomic. Protect the invariant with synchronization or an atomic counter.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-mcq-14-which-problem-involves-tasks-waiting-in-a-circular-dependency",
    "question": "Which problem involves tasks waiting in a circular dependency?",
    "options": [
      "Livelock",
      "Deadlock",
      "Compilation failure",
      "Boxing"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: Deadlock. Name the shared state and synchronization rule, then state the permitted ordering and how the task reaches completion or cancellation.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-mcq-15-which-situation-best-describes-livelock",
    "question": "Which situation best describes livelock?",
    "options": [
      "Tasks actively retry but do not make progress",
      "Every thread terminates successfully",
      "A variable is immutable",
      "The application has only one task"
    ],
    "correct": 0,
    "explanation": "Reconstructed answer: Tasks actively retry but do not make progress. An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-mcq-16-what-does-the-java-memory-model-define",
    "question": "What does the Java Memory Model define?",
    "options": [
      "Only heap capacity",
      "Thread priority assignments",
      "Shared-memory behavior and synchronization ordering",
      "File storage format"
    ],
    "correct": 2,
    "explanation": "Reconstructed answer: Shared-memory behavior and synchronization ordering. The Java Memory Model specifies visibility and ordering; volatile establishes visibility/order but does not make compound increments atomic.",
    "sectionAnchor": "section-9-9"
  },
  {
    "id": "java-core-9-mcq-17-which-keyword-provides-memory-ordering-semantics-for-a-shared-field",
    "question": "Which keyword provides memory-ordering semantics for a shared field?",
    "options": [
      "transient",
      "native",
      "volatile",
      "abstract"
    ],
    "correct": 2,
    "explanation": "Reconstructed answer: volatile. Name the shared state and synchronization rule, then state the permitted ordering and how the task reaches completion or cancellation.",
    "sectionAnchor": "section-9-9"
  },
  {
    "id": "java-core-9-mcq-18-does-volatile-make-count-atomic",
    "question": "Does volatile make count++ atomic?",
    "options": [
      "Yes",
      "No",
      "Only on Java 17",
      "Only on a single CPU core"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: No. A read-modify-write increment is not atomic. Protect the invariant with synchronization or an atomic counter.",
    "sectionAnchor": "section-9-10"
  },
  {
    "id": "java-core-9-mcq-19-which-operation-performs-a-conditional-atomic-update",
    "question": "Which operation performs a conditional atomic update?",
    "options": [
      "compareAndSet()",
      "Thread.sleep()",
      "Object.notify()",
      "Future.get()"
    ],
    "correct": 0,
    "explanation": "Reconstructed answer: compareAndSet(). A read-modify-write increment is not atomic. Protect the invariant with synchronization or an atomic counter.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-mcq-20-which-class-is-useful-for-high-contention-statistical-counters",
    "question": "Which class is useful for high-contention statistical counters?",
    "options": [
      "StringBuffer",
      "LongAdder",
      "TreeSet",
      "ThreadLocal"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: LongAdder. Name the shared state and synchronization rule, then state the permitted ordering and how the task reaches completion or cancellation.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-mcq-21-which-explicit-lock-method-supports-a-timed-acquisition-attempt",
    "question": "Which explicit-lock method supports a timed acquisition attempt?",
    "options": [
      "sleep()",
      "tryLock(time, unit)",
      "join()",
      "notifyAll()"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: tryLock(time, unit). An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-mcq-22-where-should-an-acquired-reentrantlock-normally-be-released",
    "question": "Where should an acquired ReentrantLock normally be released?",
    "options": [
      "In the constructor",
      "In finally",
      "Before acquisition",
      "Only when the program exits"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: In finally. An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-mcq-23-which-class-declares-wait-notify-and-notifyall",
    "question": "Which class declares wait(), notify() and notifyAll()?",
    "options": [
      "Thread",
      "Runnable",
      "Object",
      "ExecutorService"
    ],
    "correct": 2,
    "explanation": "Reconstructed answer: Object. Object.wait releases that object’s monitor while waiting and must be called while owning it; recheck conditions in a loop.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-mcq-24-what-does-wait-release-while-waiting",
    "question": "What does wait() release while waiting?",
    "options": [
      "Every lock held by the thread",
      "Only the target object's intrinsic monitor",
      "No locks",
      "All JVM resources"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: Only the target object's intrinsic monitor. Object.wait releases that object’s monitor while waiting and must be called while owning it; recheck conditions in a loop.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-mcq-25-why-should-a-monitor-wait-use-a-while-loop",
    "question": "Why should a monitor wait use a while-loop?",
    "options": [
      "To force repeated thread creation",
      "To recheck the required condition after waking",
      "To avoid compilation",
      "To increase CPU usage"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: To recheck the required condition after waking. An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-mcq-26-which-blockingqueue-method-waits-for-an-element",
    "question": "Which BlockingQueue method waits for an element?",
    "options": [
      "peek()",
      "take()",
      "contains()",
      "size()"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: take(). An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-mcq-27-which-class-controls-concurrent-access-through-permits",
    "question": "Which class controls concurrent access through permits?",
    "options": [
      "Semaphore",
      "Future",
      "ArrayList",
      "ThreadLocal"
    ],
    "correct": 0,
    "explanation": "Reconstructed answer: Semaphore. Concurrency describes overlapping progress; parallelism means work executes at the same instant on multiple processing resources.",
    "sectionAnchor": "section-9-21"
  },
  {
    "id": "java-core-9-mcq-28-which-synchronization-utility-is-one-shot",
    "question": "Which synchronization utility is one-shot?",
    "options": [
      "Semaphore",
      "CyclicBarrier",
      "CountDownLatch",
      "ReentrantLock"
    ],
    "correct": 2,
    "explanation": "Reconstructed answer: CountDownLatch. An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-mcq-29-which-synchronization-utility-coordinates-reusable-phase-boundaries",
    "question": "Which synchronization utility coordinates reusable phase boundaries?",
    "options": [
      "CyclicBarrier",
      "AtomicBoolean",
      "FutureTask",
      "StringBuilder"
    ],
    "correct": 0,
    "explanation": "Reconstructed answer: CyclicBarrier. An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-mcq-30-which-method-clears-the-current-thread-s-threadlocal-association",
    "question": "Which method clears the current thread's ThreadLocal association?",
    "options": [
      "clearAll()",
      "remove()",
      "interrupt()",
      "shutdown()"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: remove(). ThreadLocal associates values with a thread; pooled threads should remove request-specific values after use.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-mcq-31-which-executorservice-method-returns-a-future",
    "question": "Which ExecutorService method returns a Future?",
    "options": [
      "execute()",
      "submit()",
      "shutdown()",
      "isTerminated()"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: submit(). Executors separate task submission from execution; orderly shutdown rejects new tasks and lets submitted tasks finish.",
    "sectionAnchor": "section-9-16"
  },
  {
    "id": "java-core-9-mcq-32-does-shutdown-immediately-interrupt-every-active-worker-task",
    "question": "Does shutdown() immediately interrupt every active worker task?",
    "options": [
      "Yes",
      "No",
      "Only on fixed pools",
      "Only after rejection"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: No. interrupt() requests cooperative cancellation; code should observe or preserve interruption and clean up.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-mcq-33-which-standard-executor-factory-uses-an-unbounded-work-queue-with-a-fi",
    "question": "Which standard executor factory uses an unbounded work queue with a fixed number of workers?",
    "options": [
      "newFixedThreadPool()",
      "newVirtualThreadPerTaskExecutor()",
      "newCachedThreadPool()",
      "Neither"
    ],
    "correct": 0,
    "explanation": "Reconstructed answer: newFixedThreadPool(). Executors separate task submission from execution; orderly shutdown rejects new tasks and lets submitted tasks finish.",
    "sectionAnchor": "section-9-16"
  },
  {
    "id": "java-core-9-mcq-34-which-rejection-policy-normally-throws-rejectedexecutionexception",
    "question": "Which rejection policy normally throws RejectedExecutionException?",
    "options": [
      "DiscardPolicy",
      "CallerRunsPolicy",
      "AbortPolicy",
      "DiscardOldestPolicy"
    ],
    "correct": 2,
    "explanation": "Reconstructed answer: AbortPolicy. Name the shared state and synchronization rule, then state the permitted ordering and how the task reaches completion or cancellation.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-mcq-35-which-functional-interface-can-return-a-task-result-and-declare-checke",
    "question": "Which functional interface can return a task result and declare checked exceptions?",
    "options": [
      "Runnable",
      "Consumer",
      "Callable",
      "Predicate"
    ],
    "correct": 2,
    "explanation": "Reconstructed answer: Callable. Name the shared state and synchronization rule, then state the permitted ordering and how the task reaches completion or cancellation.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-mcq-36-which-exception-normally-wraps-a-failed-computation-retrieved-with-fut",
    "question": "Which exception normally wraps a failed computation retrieved with Future.get()?",
    "options": [
      "IllegalMonitorStateException",
      "ExecutionException",
      "ClassCastException",
      "ArrayIndexOutOfBoundsException"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: ExecutionException. Callable returns a value and can throw checked exceptions; Future.get waits and wraps task failure in ExecutionException.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-mcq-37-which-completablefuture-method-flattens-a-dependent-asynchronous-stage",
    "question": "Which CompletableFuture method flattens a dependent asynchronous stage?",
    "options": [
      "thenRun()",
      "thenCompose()",
      "isDone()",
      "completeOnTimeout()"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: thenCompose(). An instance synchronized method locks this; a static synchronized method locks the declaring Class object.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-mcq-38-which-method-combines-successful-results-from-two-completion-stages",
    "question": "Which method combines successful results from two completion stages?",
    "options": [
      "thenCombine()",
      "thenRun()",
      "cancel()",
      "isCancelled()"
    ],
    "correct": 0,
    "explanation": "Reconstructed answer: thenCombine(). Name the shared state and synchronization rule, then state the permitted ordering and how the task reaches completion or cancellation.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-mcq-39-which-completablefuture-method-provides-exceptional-recovery",
    "question": "Which CompletableFuture method provides exceptional recovery?",
    "options": [
      "isDone()",
      "thenAccept()",
      "exceptionally()",
      "getNumberOfDependents()"
    ],
    "correct": 2,
    "explanation": "Reconstructed answer: exceptionally(). Callable returns a value and can throw checked exceptions; Future.get waits and wraps task failure in ExecutionException.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-mcq-40-which-executor-is-associated-with-work-stealing",
    "question": "Which executor is associated with work stealing?",
    "options": [
      "ForkJoinPool",
      "ThreadLocal",
      "Semaphore",
      "AtomicInteger"
    ],
    "correct": 0,
    "explanation": "Reconstructed answer: ForkJoinPool. Executors separate task submission from execution; orderly shutdown rejects new tasks and lets submitted tasks finish.",
    "sectionAnchor": "section-9-16"
  },
  {
    "id": "java-core-9-mcq-41-which-fork-join-task-type-returns-a-result",
    "question": "Which Fork/Join task type returns a result?",
    "options": [
      "RecursiveAction",
      "RecursiveTask",
      "Runnable only",
      "Thread.State"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: RecursiveTask. join() waits for a target thread to terminate; interruption of the waiting thread is reported cooperatively.",
    "sectionAnchor": "section-9-20"
  },
  {
    "id": "java-core-9-mcq-42-which-concurrenthashmap-operation-can-atomically-combine-a-mapping-s-v",
    "question": "Which ConcurrentHashMap operation can atomically combine a mapping's value with another value?",
    "options": [
      "A separate get followed by put",
      "merge()",
      "toString()",
      "size() followed by put"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: merge(). Concurrency describes overlapping progress; parallelism means work executes at the same instant on multiple processing resources.",
    "sectionAnchor": "section-9-21"
  },
  {
    "id": "java-core-9-mcq-43-does-a-singleton-spring-service-automatically-become-thread-safe",
    "question": "Does a singleton Spring service automatically become thread-safe?",
    "options": [
      "Yes",
      "No",
      "Only if it has two methods",
      "Only if it uses constructors"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: No. Name the shared state and synchronization rule, then state the permitted ordering and how the task reaches completion or cancellation.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-mcq-44-which-java-version-permanently-introduced-virtual-threads",
    "question": "Which Java version permanently introduced virtual threads?",
    "options": [
      "Java 8",
      "Java 11",
      "Java 17",
      "Java 21"
    ],
    "correct": 3,
    "explanation": "Reconstructed answer: Java 21. Virtual threads became final in Java 21 and scale blocking task workloads; they do not remove CPU, memory or downstream limits.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-mcq-45-are-virtual-threads-normally-intended-to-be-pooled-like-platform-threa",
    "question": "Are virtual threads normally intended to be pooled like platform threads?",
    "options": [
      "Yes",
      "No",
      "Only for every database",
      "Only for numerical calculations"
    ],
    "correct": 1,
    "explanation": "Reconstructed answer: No. Executors separate task submission from execution; orderly shutdown rejects new tasks and lets submitted tasks finish.",
    "sectionAnchor": "section-9-3"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "java-core-9-assignment-01-create-threads-using-thread",
    "title": "Create threads using Thread",
    "description": "Extend Thread and execute two independent tasks.",
    "difficulty": "Beginner",
    "group": "Thread fundamentals 0/8"
  },
  {
    "id": "java-core-9-assignment-02-create-threads-using-runnable",
    "title": "Create threads using Runnable",
    "description": "Separate task behavior from thread creation.",
    "difficulty": "Beginner",
    "group": "Thread fundamentals 0/8"
  },
  {
    "id": "java-core-9-assignment-03-lambda-based-worker",
    "title": "Lambda-based worker",
    "description": "Implement Runnable using lambda expressions.",
    "difficulty": "Beginner",
    "group": "Thread fundamentals 0/8"
  },
  {
    "id": "java-core-9-assignment-04-start-vs-run-experiment",
    "title": "start vs run experiment",
    "description": "Print current thread names to observe the execution difference.",
    "difficulty": "Beginner",
    "group": "Thread fundamentals 0/8"
  },
  {
    "id": "java-core-9-assignment-05-thread-lifecycle",
    "title": "Thread lifecycle",
    "description": "Observe NEW and TERMINATED reliably, then explore other states using controlled coordination.",
    "difficulty": "Beginner",
    "group": "Thread fundamentals 0/8"
  },
  {
    "id": "java-core-9-assignment-06-join-coordination",
    "title": "Join coordination",
    "description": "Start several workers and wait for all results before displaying a report.",
    "difficulty": "Beginner",
    "group": "Thread fundamentals 0/8"
  },
  {
    "id": "java-core-9-assignment-07-interruptible-task",
    "title": "Interruptible task",
    "description": "Implement cooperative cancellation of a sleeping or blocking worker.",
    "difficulty": "Beginner",
    "group": "Thread fundamentals 0/8"
  },
  {
    "id": "java-core-9-assignment-08-daemon-experiment",
    "title": "Daemon experiment",
    "description": "Compare ordinary application termination with daemon and non-daemon workers.",
    "difficulty": "Beginner",
    "group": "Thread fundamentals 0/8"
  },
  {
    "id": "java-core-9-assignment-09-unsafe-shared-counter",
    "title": "Unsafe shared counter",
    "description": "Run concurrent increments repeatedly and investigate lost updates.",
    "difficulty": "Beginner",
    "group": "Shared state and synchronization 0/8"
  },
  {
    "id": "java-core-9-assignment-10-synchronized-counter",
    "title": "Synchronized counter",
    "description": "Repair the unsafe counter using a consistent monitor.",
    "difficulty": "Beginner",
    "group": "Shared state and synchronization 0/8"
  },
  {
    "id": "java-core-9-assignment-11-atomic-counter",
    "title": "Atomic counter",
    "description": "Implement the same counter using AtomicInteger.",
    "difficulty": "Beginner",
    "group": "Shared state and synchronization 0/8"
  },
  {
    "id": "java-core-9-assignment-12-thread-safe-account",
    "title": "Thread-safe account",
    "description": "Protect balance checks and withdrawals as one operation.",
    "difficulty": "Beginner",
    "group": "Shared state and synchronization 0/8"
  },
  {
    "id": "java-core-9-assignment-13-static-vs-instance-locks",
    "title": "Static vs instance locks",
    "description": "Compare the behavior of methods using Class and instance monitors.",
    "difficulty": "Beginner",
    "group": "Shared state and synchronization 0/8"
  },
  {
    "id": "java-core-9-assignment-14-reentrant-locking",
    "title": "Reentrant locking",
    "description": "Demonstrate nested synchronized method calls.",
    "difficulty": "Beginner",
    "group": "Shared state and synchronization 0/8"
  },
  {
    "id": "java-core-9-assignment-15-cas-retry-algorithm",
    "title": "CAS retry algorithm",
    "description": "Implement an increment using a compareAndSet retry loop.",
    "difficulty": "Beginner",
    "group": "Shared state and synchronization 0/8"
  },
  {
    "id": "java-core-9-assignment-16-volatile-publication",
    "title": "Volatile publication",
    "description": "Publish initialized data through a volatile readiness flag.",
    "difficulty": "Beginner",
    "group": "Shared state and synchronization 0/8"
  },
  {
    "id": "java-core-9-assignment-17-deadlock-demonstration",
    "title": "Deadlock demonstration",
    "description": "Create an intentional lock-ordering cycle in an isolated process with an external timeout.",
    "difficulty": "Beginner",
    "group": "Coordination and progress problems 0/10"
  },
  {
    "id": "java-core-9-assignment-18-deadlock-detection",
    "title": "Deadlock detection",
    "description": "Inspect the deadlocked process with a thread dump or ThreadMXBean.",
    "difficulty": "Intermediate",
    "group": "Coordination and progress problems 0/10"
  },
  {
    "id": "java-core-9-assignment-19-lock-ordering-repair",
    "title": "Lock-ordering repair",
    "description": "Eliminate the circular dependency using consistent acquisition order.",
    "difficulty": "Intermediate",
    "group": "Coordination and progress problems 0/10"
  },
  {
    "id": "java-core-9-assignment-20-timed-lock-acquisition",
    "title": "Timed lock acquisition",
    "description": "Implement a bounded ReentrantLock.tryLock attempt.",
    "difficulty": "Intermediate",
    "group": "Coordination and progress problems 0/10"
  },
  {
    "id": "java-core-9-assignment-21-manual-bounded-buffer",
    "title": "Manual bounded buffer",
    "description": "Implement producer-consumer coordination using wait and notifyAll.",
    "difficulty": "Intermediate",
    "group": "Coordination and progress problems 0/10"
  },
  {
    "id": "java-core-9-assignment-22-blockingqueue-replacement",
    "title": "BlockingQueue replacement",
    "description": "Replace the manual buffer with ArrayBlockingQueue.",
    "difficulty": "Intermediate",
    "group": "Coordination and progress problems 0/10"
  },
  {
    "id": "java-core-9-assignment-23-resource-limiter",
    "title": "Resource limiter",
    "description": "Simulate several workers accessing two resources through Semaphore.",
    "difficulty": "Intermediate",
    "group": "Coordination and progress problems 0/10"
  },
  {
    "id": "java-core-9-assignment-24-latch-coordinator",
    "title": "Latch coordinator",
    "description": "Wait for several independent startup tasks.",
    "difficulty": "Intermediate",
    "group": "Coordination and progress problems 0/10"
  },
  {
    "id": "java-core-9-assignment-25-barrier-phases",
    "title": "Barrier phases",
    "description": "Coordinate three workers across two processing phases.",
    "difficulty": "Intermediate",
    "group": "Coordination and progress problems 0/10"
  },
  {
    "id": "java-core-9-assignment-26-threadlocal-cleanup",
    "title": "ThreadLocal cleanup",
    "description": "Demonstrate request-state leakage in a reused worker, then fix it with finally and remove().",
    "difficulty": "Intermediate",
    "group": "Coordination and progress problems 0/10"
  },
  {
    "id": "java-core-9-assignment-27-fixed-worker-pool",
    "title": "Fixed worker pool",
    "description": "Execute ten tasks using two reusable platform threads.",
    "difficulty": "Intermediate",
    "group": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-assignment-28-bounded-executor",
    "title": "Bounded executor",
    "description": "Configure core size, maximum size and bounded queue capacity.",
    "difficulty": "Intermediate",
    "group": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-assignment-29-rejection-handling",
    "title": "Rejection handling",
    "description": "Deliberately saturate a test executor and handle rejected tasks explicitly.",
    "difficulty": "Intermediate",
    "group": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-assignment-30-scheduled-jobs",
    "title": "Scheduled jobs",
    "description": "Compare fixed-rate and fixed-delay periodic scheduling.",
    "difficulty": "Intermediate",
    "group": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-assignment-31-callable-report",
    "title": "Callable report",
    "description": "Return a computed report through Future.",
    "difficulty": "Intermediate",
    "group": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-assignment-32-future-timeout",
    "title": "Future timeout",
    "description": "Use timed get and cooperative cancellation.",
    "difficulty": "Intermediate",
    "group": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-assignment-33-completablefuture-pipeline",
    "title": "CompletableFuture pipeline",
    "description": "Compose several transformations using thenApply.",
    "difficulty": "Intermediate",
    "group": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-assignment-34-dependent-asynchronous-operations",
    "title": "Dependent asynchronous operations",
    "description": "Retrieve dependent simulated data using thenCompose.",
    "difficulty": "Intermediate",
    "group": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-assignment-35-parallel-service-calls",
    "title": "Parallel service calls",
    "description": "Combine independent simulated results using thenCombine.",
    "difficulty": "Advanced",
    "group": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-assignment-36-failure-recovery",
    "title": "Failure recovery",
    "description": "Test exceptionally, handle and whenComplete.",
    "difficulty": "Advanced",
    "group": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-assignment-37-fork-join-sum",
    "title": "Fork/Join sum",
    "description": "Implement RecursiveTask with a configurable splitting threshold.",
    "difficulty": "Advanced",
    "group": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-assignment-38-concurrent-frequency-map",
    "title": "Concurrent frequency map",
    "description": "Use ConcurrentHashMap.merge for multi-worker counting.",
    "difficulty": "Advanced",
    "group": "Professional backend design 0/8"
  },
  {
    "id": "java-core-9-assignment-39-read-mostly-listener-registry",
    "title": "Read-mostly listener registry",
    "description": "Investigate CopyOnWriteArrayList snapshot traversal.",
    "difficulty": "Advanced",
    "group": "Professional backend design 0/8"
  },
  {
    "id": "java-core-9-assignment-40-mutable-service-bug",
    "title": "Mutable service bug",
    "description": "Create and repair a service with shared per-request instance fields.",
    "difficulty": "Advanced",
    "group": "Professional backend design 0/8"
  },
  {
    "id": "java-core-9-assignment-41-executor-dependency-analysis",
    "title": "Executor dependency analysis",
    "description": "Demonstrate a nested-task starvation deadlock using an isolated test.",
    "difficulty": "Advanced",
    "group": "Professional backend design 0/8"
  },
  {
    "id": "java-core-9-assignment-42-resource-capacity-experiment",
    "title": "Resource capacity experiment",
    "description": "Compare worker counts with a fixed semaphore permit count.",
    "difficulty": "Advanced",
    "group": "Professional backend design 0/8"
  },
  {
    "id": "java-core-9-assignment-43-concurrency-correctness-tests",
    "title": "Concurrency correctness tests",
    "description": "Use latches and explicit timeouts instead of relying only on Thread.sleep.",
    "difficulty": "Advanced",
    "group": "Professional backend design 0/8"
  },
  {
    "id": "java-core-9-assignment-44-jvm-diagnostics",
    "title": "JVM diagnostics",
    "description": "Collect thread dumps and identify waiting or contended workers.",
    "difficulty": "Advanced",
    "group": "Professional backend design 0/8"
  },
  {
    "id": "java-core-9-assignment-45-java-21-virtual-threads",
    "title": "Java 21 virtual threads",
    "description": "Compare platform-thread and virtual-thread execution on a controlled I/O-like workload.",
    "difficulty": "Advanced",
    "group": "Professional backend design 0/8"
  },
  {
    "id": "java-core-9-assignment-46-print-manager-extension",
    "title": "Print manager extension",
    "description": "Add cancellation, deadlines, explicit failure states and coordinated shutdown.",
    "difficulty": "Advanced",
    "group": "Integrated projects 0/6"
  },
  {
    "id": "java-core-9-assignment-47-concurrent-attendance-service",
    "title": "Concurrent attendance service",
    "description": "Prevent duplicate in-memory lecture attendance submissions and identify the additional database constraint needed.",
    "difficulty": "Advanced",
    "group": "Integrated projects 0/6"
  },
  {
    "id": "java-core-9-assignment-48-inventory-reservation",
    "title": "Inventory reservation",
    "description": "Simulate concurrent purchases without allowing negative stock.",
    "difficulty": "Advanced",
    "group": "Integrated projects 0/6"
  },
  {
    "id": "java-core-9-assignment-49-background-report-engine",
    "title": "Background report engine",
    "description": "Queue analytics reports and expose asynchronous completion results.",
    "difficulty": "Advanced",
    "group": "Integrated projects 0/6"
  },
  {
    "id": "java-core-9-assignment-50-concurrent-file-processor",
    "title": "Concurrent file processor",
    "description": "Process multiple files with bounded memory and worker limits.",
    "difficulty": "Advanced",
    "group": "Integrated projects 0/6"
  },
  {
    "id": "java-core-9-assignment-51-worker-monitoring-dashboard",
    "title": "Worker monitoring dashboard",
    "description": "Track queue depth, active workers, failures, rejections and processing times.",
    "difficulty": "Advanced",
    "group": "Integrated projects 0/6"
  }
]

export const assignmentGroups: AssignmentGroup[] = [
  {
    "id": "java-core-9-group-1",
    "title": "Thread fundamentals 0/8"
  },
  {
    "id": "java-core-9-group-2",
    "title": "Shared state and synchronization 0/8"
  },
  {
    "id": "java-core-9-group-3",
    "title": "Coordination and progress problems 0/10"
  },
  {
    "id": "java-core-9-group-4",
    "title": "Executors and asynchronous results 0/11"
  },
  {
    "id": "java-core-9-group-5",
    "title": "Professional backend design 0/8"
  },
  {
    "id": "java-core-9-group-6",
    "title": "Integrated projects 0/6"
  }
]

const assessment: Assessment = { interview, challenges, quiz, assignments, assignmentGroups, assignmentInstruction: "Answers shown for collapsed questions and output challenges are reconstructed from Java semantics because the PDF export retained prompts but omitted reveal state." }
export default assessment
