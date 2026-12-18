import type { Assessment, Assignment, AssignmentGroup } from '../../../types'

export const interview = [
  {
    "id": "java-core-9-interview-01-what-is-the-difference-between-a-process-and-a-thread",
    "question": "What is the difference between a process and a thread?",
    "answer": "A process is a running program with its own execution resources and address space. A thread is an execution path within a process, with its own logical stack and access to shared process data.",
    "sectionAnchor": "section-9-1"
  },
  {
    "id": "java-core-9-interview-02-what-is-the-difference-between-concurrency-and-parallelism",
    "question": "What is the difference between concurrency and parallelism?",
    "answer": "Concurrency describes multiple tasks making progress during overlapping time periods. Parallelism describes tasks actually executing simultaneously. Java can support both through thread scheduling and the available execution resources.",
    "sectionAnchor": "section-9-2"
  },
  {
    "id": "java-core-9-interview-03-can-concurrency-exist-on-a-single-cpu-core",
    "question": "Can concurrency exist on a single CPU core?",
    "answer": "Yes. A single core can interleave runnable tasks so they make progress over time, even though only one ordinary thread instruction stream executes at a given instant on that core.",
    "sectionAnchor": "section-9-2"
  },
  {
    "id": "java-core-9-interview-04-what-are-the-two-foundational-ways-to-create-java-threads",
    "question": "What are the two foundational ways to create Java threads?",
    "answer": "Two foundational approaches are subclassing Thread and overriding run, or supplying a Runnable task to a Thread. Calling start initiates the new thread's execution path.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-05-why-is-runnable-often-preferred-over-extending-thread",
    "question": "Why is Runnable often preferred over extending Thread?",
    "answer": "Runnable separates task behavior from the Thread mechanism and leaves inheritance available for other class design. The same task contract can be submitted to executors and other execution facilities.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-06-what-is-the-difference-between-start-and-run",
    "question": "What is the difference between start() and run()?",
    "answer": "start arranges a new thread to execute its run behavior. Calling run directly is an ordinary method invocation on the current thread, so it does not independently start another execution path.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-interview-07-can-a-terminated-thread-object-be-restarted",
    "question": "Can a terminated Thread object be restarted?",
    "answer": "No. Once a Thread has been started, it cannot be started a second time, even after termination. Another start attempt throws IllegalThreadStateException. Create a separate thread for new execution.",
    "sectionAnchor": "section-9-4"
  },
  {
    "id": "java-core-9-interview-08-what-are-the-six-official-java-thread-states",
    "question": "What are the six official Java thread states?",
    "answer": "NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING and TERMINATED. RUNNABLE includes eligibility to execute and actual execution under the Java state model.",
    "sectionAnchor": "section-9-4"
  },
  {
    "id": "java-core-9-interview-09-does-java-have-a-separate-running-thread-state",
    "question": "Does Java have a separate RUNNING thread state?",
    "answer": "No. Java's Thread.State exposes RUNNABLE for both a thread eligible to execute and one executing. The operating system or runtime scheduler may describe finer scheduling states.",
    "sectionAnchor": "section-9-4"
  },
  {
    "id": "java-core-9-interview-10-does-thread-sleep-release-a-synchronized-lock",
    "question": "Does Thread.sleep() release a synchronized lock?",
    "answer": "No. Thread.sleep pauses the current thread for a requested duration subject to scheduling and interruption, but does not release monitors held by that thread.",
    "sectionAnchor": "section-9-5"
  },
  {
    "id": "java-core-9-interview-11-what-does-join-do",
    "question": "What does join() do?",
    "answer": "join waits for the selected thread to terminate, subject to the overload's timeout and interruption behavior. Successful observation of termination provides the specified memory-order guarantee for that thread's actions.",
    "sectionAnchor": "section-9-5"
  },
  {
    "id": "java-core-9-interview-12-what-does-interrupt-do",
    "question": "What does interrupt() do?",
    "answer": "interrupt requests cooperative interruption. It sets interrupt status in ordinary cases and may cause interruptible blocking operations to throw InterruptedException or respond according to their specified behavior.",
    "sectionAnchor": "section-9-5"
  },
  {
    "id": "java-core-9-interview-13-what-is-the-difference-between-isinterrupted-and-interrupted",
    "question": "What is the difference between isInterrupted() and interrupted()?",
    "answer": "isInterrupted reads a selected thread's interrupt status without clearing it. Static Thread.interrupted reads the current thread's status and clears that status as part of the operation.",
    "sectionAnchor": "section-9-5"
  },
  {
    "id": "java-core-9-interview-14-what-is-a-daemon-thread",
    "question": "What is a daemon thread?",
    "answer": "A daemon thread is a thread whose existence alone does not prevent ordinary JVM shutdown. When all started non-daemon threads terminate, remaining daemon work need not be allowed to finish.",
    "sectionAnchor": "section-9-5"
  },
  {
    "id": "java-core-9-interview-15-are-thread-priorities-reliable-execution-order-guarantees",
    "question": "Are thread priorities reliable execution-order guarantees?",
    "answer": "No. Thread priorities are hints subject to JVM, scheduler and platform behavior. Use synchronization and explicit task coordination to establish required execution order.",
    "sectionAnchor": "section-9-5"
  },
  {
    "id": "java-core-9-interview-16-what-is-a-race-condition",
    "question": "What is a race condition?",
    "answer": "A race condition occurs when a result's correctness depends on the relative timing or ordering of concurrent actions. An example is two workers checking for the same missing entry before both inserting it.",
    "sectionAnchor": "section-9-6"
  },
  {
    "id": "java-core-9-interview-17-what-is-a-data-race",
    "question": "What is a data race?",
    "answer": "Under the Java Memory Model, a data race involves conflicting accesses to the same shared variable, including a write, that are not ordered by happens-before.",
    "sectionAnchor": "section-9-6"
  },
  {
    "id": "java-core-9-interview-18-is-count-atomic",
    "question": "Is count++ atomic?",
    "answer": "No. A normal count++ is a read-modify-write operation, and two threads can lose updates if they interleave. Protect it using an appropriate common lock or an atomic increment operation.",
    "sectionAnchor": "section-9-6"
  },
  {
    "id": "java-core-9-interview-19-what-is-a-critical-section",
    "question": "What is a critical section?",
    "answer": "A critical section manipulates shared state whose invariant requires coordinated access. It should cover the complete operation that must occur as one protected unit.",
    "sectionAnchor": "section-9-6"
  },
  {
    "id": "java-core-9-interview-20-what-does-synchronized-provide",
    "question": "What does synchronized provide?",
    "answer": "Synchronization using the same monitor provides mutual exclusion for competing threads and a specified memory-order relationship between monitor release and later acquisition. Compound application invariants still require a suitable protected scope.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-21-what-is-the-lock-used-by-an-instance-synchronized-method",
    "question": "What is the lock used by an instance synchronized method?",
    "answer": "An instance synchronized method acquires the monitor associated with its receiver, this. Two calls on the same receiver coordinate through that monitor.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-22-what-is-the-lock-used-by-a-static-synchronized-method",
    "question": "What is the lock used by a static synchronized method?",
    "answer": "A static synchronized method acquires the monitor of the Class object associated with the declaring class. It does not acquire an arbitrary instance's monitor.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-23-can-synchronized-methods-execute-simultaneously-on-two-different-insta",
    "question": "Can synchronized methods execute simultaneously on two different instances?",
    "answer": "Yes. Instance synchronized methods on two distinct receivers acquire different monitors. Unless other coordination joins them, the two execution paths can enter their respective synchronized regions concurrently.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-24-what-is-a-reentrant-lock",
    "question": "What is a reentrant lock?",
    "answer": "A reentrant lock allows a thread that already holds it to acquire it again. That is why a synchronized method can call another synchronized method on the same receiver without blocking itself.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-25-does-synchronized-release-its-monitor-when-an-exception-occurs",
    "question": "Does synchronized release its monitor when an exception occurs?",
    "answer": "Yes. Leaving a synchronized region normally or abruptly releases the relevant monitor acquisition as required by Java. Additional outer reentrant acquisitions remain until their own exits.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-interview-26-what-is-deadlock",
    "question": "What is deadlock?",
    "answer": "Deadlock is a state in which participants cannot make progress because they are waiting on dependencies such as locks held by each other, creating a cycle of unresolved requirements.",
    "sectionAnchor": "section-9-8"
  },
  {
    "id": "java-core-9-interview-27-what-are-the-four-coffman-conditions",
    "question": "What are the four Coffman conditions?",
    "answer": "Mutual exclusion, hold and wait, no preemption, and circular wait are the four classical necessary conditions for deadlock. Preventing at least one of these conditions can eliminate that kind of deadlock.",
    "sectionAnchor": "section-9-8"
  },
  {
    "id": "java-core-9-interview-28-how-can-lock-ordering-prevent-deadlock",
    "question": "How can lock ordering prevent deadlock?",
    "answer": "Require all threads to acquire a given set of locks in one consistent order. Then a thread cannot hold the later lock while waiting for an earlier lock in the same ordering, preventing a lock acquisition cycle.",
    "sectionAnchor": "section-9-8"
  },
  {
    "id": "java-core-9-interview-29-what-is-livelock",
    "question": "What is livelock?",
    "answer": "Livelock occurs when tasks keep reacting or changing state in response to each other without completing useful work. Their execution is active, but it fails to make the intended progress.",
    "sectionAnchor": "section-9-8"
  },
  {
    "id": "java-core-9-interview-30-what-is-starvation",
    "question": "What is starvation?",
    "answer": "Starvation occurs when a task repeatedly fails to obtain required CPU time, a lock or another resource, even though other work may continue.",
    "sectionAnchor": "section-9-8"
  },
  {
    "id": "java-core-9-interview-31-what-is-the-java-memory-model",
    "question": "What is the Java Memory Model?",
    "answer": "The Java Memory Model defines permitted shared-memory behavior and the relationships governing visibility and ordering between threads. It is separate from the JVM's logical memory-region model.",
    "sectionAnchor": "section-9-9"
  },
  {
    "id": "java-core-9-interview-32-what-is-happens-before",
    "question": "What is happens-before?",
    "answer": "Happens-before is a formal ordering relation defined by the memory model. Where an action happens-before another, the latter observes effects consistently with that specified relationship and its other ordering rules.",
    "sectionAnchor": "section-9-9"
  },
  {
    "id": "java-core-9-interview-33-does-successful-join-establish-memory-visibility",
    "question": "Does successful join() establish memory visibility?",
    "answer": "Yes. When a thread successfully detects another thread has terminated through a suitable join, the terminated thread's actions happen-before that detection. A timed join that returns before termination does not establish the same completed-thread relation.",
    "sectionAnchor": "section-9-9"
  },
  {
    "id": "java-core-9-interview-34-what-does-volatile-guarantee",
    "question": "What does volatile guarantee?",
    "answer": "A write to a volatile field happens-before every subsequent read of that field in the specified synchronization order. Volatile access also participates in ordering rules, allowing a suitable publication pattern.",
    "sectionAnchor": "section-9-10"
  },
  {
    "id": "java-core-9-interview-35-does-volatile-make-count-atomic",
    "question": "Does volatile make count++ atomic?",
    "answer": "No. Volatile reads and writes do not combine the read, addition and write in count++ into one atomic operation. Use an atomic counter or appropriate locking.",
    "sectionAnchor": "section-9-10"
  },
  {
    "id": "java-core-9-interview-36-what-is-cas",
    "question": "What is CAS?",
    "answer": "Compare-and-set attempts to replace a value only if it still matches the expected value. An atomic compare-and-set operation reports success or failure, allowing retry algorithms to react to concurrent updates.",
    "sectionAnchor": "section-9-10"
  },
  {
    "id": "java-core-9-interview-37-what-is-the-aba-problem",
    "question": "What is the ABA problem?",
    "answer": "The ABA problem occurs when a value changes from A to B and back to A between observations. A plain comparison to A cannot detect the intermediate change. Version stamps or other algorithm-specific strategies may help.",
    "sectionAnchor": "section-9-10"
  },
  {
    "id": "java-core-9-interview-38-when-is-longadder-useful",
    "question": "When is LongAdder useful?",
    "answer": "LongAdder can reduce contention for heavily updated statistical counters by distributing updates over internal cells. Its sum is useful for aggregation, but does not give an atomic snapshot of concurrent changes like a single atomic-counter read.",
    "sectionAnchor": "section-9-10"
  },
  {
    "id": "java-core-9-interview-39-what-is-reentrantlock",
    "question": "What is ReentrantLock?",
    "answer": "ReentrantLock is an explicit Lock implementation supporting reentrant acquisition and operations such as tryLock, interruptible locking and conditions. Correct usage requires matching release after successful acquisition.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-interview-40-why-must-unlock-normally-be-in-finally",
    "question": "Why must unlock() normally be in finally?",
    "answer": "Code inside the critical section can throw or return before reaching an ordinary unlock statement. A finally block arranges release for those exit paths after a successful lock acquisition.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-interview-41-does-a-fair-lock-guarantee-fair-cpu-scheduling",
    "question": "Does a fair lock guarantee fair CPU scheduling?",
    "answer": "No. A fairness setting influences aspects of lock acquisition under contention. CPU scheduling and other application locks remain independent, and some lock operations can have exceptions to fairness behavior.",
    "sectionAnchor": "section-9-11"
  },
  {
    "id": "java-core-9-interview-42-why-are-wait-and-notify-in-object",
    "question": "Why are wait() and notify() in Object?",
    "answer": "Every Java object can be associated with an intrinsic monitor and wait set. Object declares wait and notification methods so threads can coordinate on that particular object's monitor under the ownership rules.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-interview-43-why-must-wait-be-used-inside-a-condition-checking-loop",
    "question": "Why must wait() be used inside a condition-checking loop?",
    "answer": "Wait can return after notification, interruption behavior or a spurious wakeup, subject to the API. The thread must reacquire the monitor, and the condition might have changed again. A while loop rechecks the actual shared predicate.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-interview-44-does-notify-immediately-release-the-monitor",
    "question": "Does notify() immediately release the monitor?",
    "answer": "No. notify selects a waiting thread according to the monitor rules, but the notifying thread retains its monitor until it later releases it. The selected thread must compete to reacquire it before returning from wait.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-interview-45-what-is-the-difference-between-sleep-and-wait",
    "question": "What is the difference between sleep() and wait()?",
    "answer": "sleep pauses the current thread without releasing its held monitors. wait must be called while owning the relevant monitor and releases that monitor during waiting, then reacquires it before returning.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-interview-46-what-is-blockingqueue",
    "question": "What is BlockingQueue?",
    "answer": "BlockingQueue transfers elements between producers and consumers with operations that can wait for availability or capacity. Appropriate implementations provide thread-safe handoff and can impose an explicit queue bound.",
    "sectionAnchor": "section-9-13"
  },
  {
    "id": "java-core-9-interview-47-what-is-semaphore",
    "question": "What is Semaphore?",
    "answer": "Semaphore manages a number of permits. Acquiring a permit can wait when none is available, and releasing restores capacity. It can limit how many concurrent operations use a finite resource.",
    "sectionAnchor": "section-9-14"
  },
  {
    "id": "java-core-9-interview-48-what-is-countdownlatch",
    "question": "What is CountDownLatch?",
    "answer": "CountDownLatch starts with a count and lets threads wait until countDown operations reduce it to zero. It cannot be reset for another round, and is suited to one completion gate.",
    "sectionAnchor": "section-9-14"
  },
  {
    "id": "java-core-9-interview-49-what-is-cyclicbarrier",
    "question": "What is CyclicBarrier?",
    "answer": "CyclicBarrier lets a specified number of participants await each other at a synchronization point. Once the necessary participants arrive, they can proceed and the barrier can be reused for later rounds under its contract.",
    "sectionAnchor": "section-9-14"
  },
  {
    "id": "java-core-9-interview-50-what-is-threadlocal",
    "question": "What is ThreadLocal?",
    "answer": "ThreadLocal associates a value with each thread accessing the ThreadLocal key. Shared code can retrieve its current thread's context without sharing that particular variable value across threads.",
    "sectionAnchor": "section-9-15"
  },
  {
    "id": "java-core-9-interview-51-why-should-threadlocal-values-be-removed-in-worker-pools",
    "question": "Why should ThreadLocal values be removed in worker pools?",
    "answer": "Pool threads can outlive individual requests and be reused. Removing request-specific values in a finally block prevents stale context from leaking into later tasks and reduces unintended retention.",
    "sectionAnchor": "section-9-15"
  },
  {
    "id": "java-core-9-interview-52-what-is-executorservice",
    "question": "What is ExecutorService?",
    "answer": "ExecutorService manages submitted task execution and lifecycle operations. It supports task submission, Future results and controlled shutdown, separating the work from how worker threads are managed.",
    "sectionAnchor": "section-9-16"
  },
  {
    "id": "java-core-9-interview-53-what-is-the-difference-between-execute-and-submit",
    "question": "What is the difference between execute() and submit()?",
    "answer": "execute accepts a Runnable for execution without returning a Future. submit returns a Future representing the accepted Runnable or Callable's outcome and supports retrieval of results or failures through that handle.",
    "sectionAnchor": "section-9-16"
  },
  {
    "id": "java-core-9-interview-54-what-is-the-difference-between-shutdown-and-shutdownnow",
    "question": "What is the difference between shutdown() and shutdownNow()?",
    "answer": "shutdown stops accepting new work and allows accepted tasks to continue under its contract. shutdownNow attempts to stop ongoing tasks, commonly via interruption, and returns tasks waiting to start. It does not guarantee every running task stops.",
    "sectionAnchor": "section-9-16"
  },
  {
    "id": "java-core-9-interview-55-does-newfixedthreadpool-use-a-bounded-queue",
    "question": "Does newFixedThreadPool() use a bounded queue?",
    "answer": "No. Executors.newFixedThreadPool uses a shared unbounded queue in its standard implementation, so pending tasks can accumulate. Choose explicit queue capacity and policy when overload limits are required.",
    "sectionAnchor": "section-9-17"
  },
  {
    "id": "java-core-9-interview-56-when-does-threadpoolexecutor-ordinarily-grow-beyond-corepoolsize",
    "question": "When does ThreadPoolExecutor ordinarily grow beyond corePoolSize?",
    "answer": "Ordinarily it first starts workers up to corePoolSize, then tries to queue tasks. If the work queue cannot accept another task, it may create workers up to maximumPoolSize. Configuration and worker availability affect exact behavior.",
    "sectionAnchor": "section-9-17"
  },
  {
    "id": "java-core-9-interview-57-what-is-backpressure",
    "question": "What is backpressure?",
    "answer": "Backpressure limits or responds to incoming work when consumers cannot keep pace. Bounded queues, waiting policies and explicit rejection can keep pending workload within intended resource limits.",
    "sectionAnchor": "section-9-17"
  },
  {
    "id": "java-core-9-interview-58-what-is-the-difference-between-callable-and-runnable",
    "question": "What is the difference between Callable and Runnable?",
    "answer": "Callable<V> returns a value and may declare checked exceptions through call. Runnable's run returns void and cannot declare checked exceptions in its contract. An executor can manage either kind of task.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-interview-59-does-future-isdone-guarantee-success",
    "question": "Does Future.isDone() guarantee success?",
    "answer": "No. isDone reports completion, which can mean success, exceptional completion or cancellation. Calling get and handling its documented result or exceptions determines the outcome.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-interview-60-does-a-timed-future-get-automatically-cancel-the-task-on-timeout",
    "question": "Does a timed Future.get() automatically cancel the task on timeout?",
    "answer": "No. A timed get can throw TimeoutException when the wait expires. The task can continue executing. Use explicit cancellation or another cooperative resource policy when the operation should be stopped.",
    "sectionAnchor": "section-9-18"
  },
  {
    "id": "java-core-9-interview-61-what-is-completablefuture",
    "question": "What is CompletableFuture?",
    "answer": "CompletableFuture represents an eventual asynchronous or externally supplied outcome and enables composition of dependent stages. It can complete normally, exceptionally or through cancellation behavior under its contract.",
    "sectionAnchor": "section-9-19"
  },
  {
    "id": "java-core-9-interview-62-what-is-the-difference-between-thenapply-and-thencompose",
    "question": "What is the difference between thenApply() and thenCompose()?",
    "answer": "thenApply maps a completed value to a new value. thenCompose maps it to a CompletionStage and flattens that nested asynchronous result into the derived future.",
    "sectionAnchor": "section-9-19"
  },
  {
    "id": "java-core-9-interview-63-what-is-thencombine-used-for",
    "question": "What is thenCombine() used for?",
    "answer": "thenCombine joins the normal results of two independent stages and applies a function accepting both values. The combined stage completes according to the supplied computation and preceding stages' outcomes.",
    "sectionAnchor": "section-9-19"
  },
  {
    "id": "java-core-9-interview-64-what-is-the-difference-between-get-and-join-on-completablefuture",
    "question": "What is the difference between get() and join() on CompletableFuture?",
    "answer": "get follows Future's checked exception contract, including InterruptedException and ExecutionException. join throws unchecked CompletionException for exceptional computation outcomes, with cancellation handled according to the API.",
    "sectionAnchor": "section-9-19"
  },
  {
    "id": "java-core-9-interview-65-does-completablefuture-anyof-mean-first-successful-result",
    "question": "Does CompletableFuture.anyOf() mean first successful result?",
    "answer": "No. anyOf completes when any provided future completes, including exceptional completion. It does not automatically wait for a first successful result if an earlier stage fails.",
    "sectionAnchor": "section-9-19"
  },
  {
    "id": "java-core-9-interview-66-what-is-forkjoinpool",
    "question": "What is ForkJoinPool?",
    "answer": "ForkJoinPool is an executor designed for tasks that can split into subtasks and combine their results. Work stealing lets workers process available tasks from other queues under suitable conditions.",
    "sectionAnchor": "section-9-20"
  },
  {
    "id": "java-core-9-interview-67-what-is-the-difference-between-recursivetask-and-recursiveaction",
    "question": "What is the difference between RecursiveTask and RecursiveAction?",
    "answer": "RecursiveTask<V> returns a result from compute, making it suitable for calculations such as sums. RecursiveAction has no result value and fits decomposed actions.",
    "sectionAnchor": "section-9-20"
  },
  {
    "id": "java-core-9-interview-68-does-concurrenthashmap-make-every-compound-operation-atomic",
    "question": "Does ConcurrentHashMap make every compound operation atomic?",
    "answer": "No. Individual methods are thread-safe under their contracts, and some compound operations such as compute or merge are atomic per applicable key. Independently calling containsKey and put still creates a possible race.",
    "sectionAnchor": "section-9-21"
  },
  {
    "id": "java-core-9-interview-69-can-a-java-synchronized-lock-protect-data-across-multiple-jvms",
    "question": "Can a Java synchronized lock protect data across multiple JVMs?",
    "answer": "No. An intrinsic JVM monitor coordinates threads using the corresponding object in that JVM. Cross-process shared resources need coordination provided by their system, database, file locking or a distributed mechanism.",
    "sectionAnchor": "section-9-22"
  },
  {
    "id": "java-core-9-interview-70-what-is-thread-starvation-deadlock",
    "question": "What is thread starvation deadlock?",
    "answer": "A thread-starvation deadlock can occur when a bounded set of workers is occupied waiting for tasks submitted to the same pool, with no worker available to perform those tasks. Avoid dependent blocking or choose a suitable execution design.",
    "sectionAnchor": "section-9-23"
  },
  {
    "id": "java-core-9-interview-71-which-java-version-permanently-introduced-virtual-threads",
    "question": "Which Java version permanently introduced virtual threads?",
    "answer": "Java 21 finalized virtual threads as a standard feature through JEP 444, following earlier previews.",
    "sectionAnchor": "section-9-24"
  },
  {
    "id": "java-core-9-interview-72-do-virtual-threads-make-cpu-bound-calculations-automatically-faster",
    "question": "Do virtual threads make CPU-bound calculations automatically faster?",
    "answer": "No. CPU-bound work remains limited by processor availability. Virtual threads help accommodate many concurrent waiting tasks; they do not provide more CPU execution capacity.",
    "sectionAnchor": "section-9-24"
  },
  {
    "id": "java-core-9-interview-73-should-virtual-threads-normally-be-pooled",
    "question": "Should virtual threads normally be pooled?",
    "answer": "Normally no. Virtual threads are intended to be created per task and are comparatively lightweight. Limit access to scarce external resources with appropriate mechanisms such as semaphores or connection pools instead of a virtual-thread pool.",
    "sectionAnchor": "section-9-24"
  },
  {
    "id": "java-core-9-interview-74-what-is-virtual-thread-pinning",
    "question": "What is virtual-thread pinning?",
    "answer": "Pinning occurs when a virtual thread cannot unmount from its carrier during a blocking operation under particular runtime conditions, retaining the carrier. The applicable causes depend on the JDK version; Java 21 has known monitor and native-code situations.",
    "sectionAnchor": "section-9-24"
  }
]

export const challenges = [
  {
    "id": "java-core-9-challenge-01-calling-run-directly",
    "title": "Calling run() directly",
    "code": "Thread t = new Thread(() ->\nSystem.out.println(Thread.currentThread().getName()),\n\"worker\");\nt.run();",
    "output": "main",
    "explanation": "run() is invoked as an ordinary method on the current thread; the Thread object name is not the executing thread name.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-challenge-02-starting-a-worker",
    "title": "Starting a worker",
    "code": "Thread t = new Thread(() ->\nSystem.out.println(Thread.currentThread().getName()),\n\"worker\");\nt.start();\nt.join();",
    "output": "worker",
    "explanation": "start() launches the Runnable on the named worker thread; join waits for it to finish.",
    "sectionAnchor": "section-9-3"
  },
  {
    "id": "java-core-9-challenge-03-initial-state",
    "title": "Initial state",
    "code": "Thread t = new Thread(() -> {});\nSystem.out.println(t.getState());",
    "output": "NEW",
    "explanation": "A constructed thread is NEW until start is invoked.",
    "sectionAnchor": "section-9-4"
  },
  {
    "id": "java-core-9-challenge-04-restarting-a-terminated-thread",
    "title": "Restarting a terminated thread",
    "code": "Thread t = new Thread(() -> {});\nt.start();\nt.join();\nt.start();",
    "output": "IllegalThreadStateException",
    "explanation": "A Thread object can be started only once.",
    "sectionAnchor": "section-9-4"
  },
  {
    "id": "java-core-9-challenge-05-unordered-workers",
    "title": "Unordered workers",
    "code": "new Thread(() -> System.out.println(\"A\")).start();\nnew Thread(() -> System.out.println(\"B\")).start();",
    "output": "A and B each print once; either order is possible.",
    "explanation": "There is no ordering guarantee between the two independent worker threads.",
    "sectionAnchor": "section-9-2"
  },
  {
    "id": "java-core-9-challenge-06-joining-a-worker",
    "title": "Joining a worker",
    "code": "Thread t = new Thread(() -> System.out.println(\"A\"));\nt.start();\nt.join();\nSystem.out.println(\"B\");",
    "output": "A\nB",
    "explanation": "join waits until the worker prints A and terminates before main prints B.",
    "sectionAnchor": "section-9-5"
  },
  {
    "id": "java-core-9-challenge-07-unsafe-increment",
    "title": "Unsafe increment",
    "code": "// Shared field: int count = 0;\nRunnable r = () -> count++;\nThread a = new Thread(r);\nThread b = new Thread(r);\na.start(); b.start();\na.join(); b.join();\nSystem.out.println(count);",
    "output": "1 or 2",
    "explanation": "Two increments race. Lost updates can produce 1; a schedule without a lost update produces 2.",
    "sectionAnchor": "section-9-6"
  },
  {
    "id": "java-core-9-challenge-08-atomic-counter",
    "title": "Atomic counter",
    "code": "AtomicInteger n = new AtomicInteger(10);\nSystem.out.println(n.getAndIncrement());\nSystem.out.println(n.incrementAndGet());",
    "output": "10\n12",
    "explanation": "getAndIncrement returns 10 and stores 11; incrementAndGet stores and returns 12.",
    "sectionAnchor": "section-9-10"
  },
  {
    "id": "java-core-9-challenge-09-compare-and-set",
    "title": "Compare and set",
    "code": "AtomicInteger n = new AtomicInteger(5);\nSystem.out.println(n.compareAndSet(5,10));\nSystem.out.println(n.compareAndSet(5,20));\nSystem.out.println(n.get());",
    "output": "true\nfalse\n10",
    "explanation": "The first CAS changes 5 to 10. The second expects 5, so it fails and leaves 10.",
    "sectionAnchor": "section-9-10"
  },
  {
    "id": "java-core-9-challenge-10-missing-monitor-ownership",
    "title": "Missing monitor ownership",
    "code": "Object lock = new Object();\nlock.notifyAll();",
    "output": "IllegalMonitorStateException",
    "explanation": "notifyAll requires the current thread to own the target object monitor.",
    "sectionAnchor": "section-9-12"
  },
  {
    "id": "java-core-9-challenge-11-reentrant-acquisition",
    "title": "Reentrant acquisition",
    "code": "ReentrantLock lock = new ReentrantLock();\nlock.lock();\nlock.lock();\nSystem.out.println(lock.getHoldCount());\nlock.unlock();\nlock.unlock();",
    "output": "2",
    "explanation": "The same thread acquires the reentrant lock twice, so its hold count is two.",
    "sectionAnchor": "section-9-7"
  },
  {
    "id": "java-core-9-challenge-12-semaphore-capacity",
    "title": "Semaphore capacity",
    "code": "Semaphore s = new Semaphore(1);\nSystem.out.println(s.tryAcquire());\nSystem.out.println(s.tryAcquire());",
    "output": "true\nfalse",
    "explanation": "The first tryAcquire consumes the only permit; the second cannot acquire one.",
    "sectionAnchor": "section-9-14"
  },
  {
    "id": "java-core-9-challenge-13-latch-completion",
    "title": "Latch completion",
    "code": "CountDownLatch latch = new CountDownLatch(2);\nlatch.countDown();\nlatch.countDown();\nlatch.countDown();\nSystem.out.println(latch.getCount());",
    "output": "0",
    "explanation": "The count is decremented to zero and cannot become negative.",
    "sectionAnchor": "section-9-14"
  },
  {
    "id": "java-core-9-challenge-14-bounded-queue",
    "title": "Bounded queue",
    "code": "BlockingQueue<Integer> q = new ArrayBlockingQueue<>(1);\nSystem.out.println(q.offer(10));\nSystem.out.println(q.offer(20));\nSystem.out.println(q.poll());",
    "output": "true\nfalse\n10",
    "explanation": "The capacity-one queue accepts the first offer, rejects the second, and poll returns 10.",
    "sectionAnchor": "section-9-13"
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
    "sectionAnchor": "section-9-19"
  },
  {
    "id": "java-core-9-challenge-18-completablefuture-recovery",
    "title": "CompletableFuture recovery",
    "code": "System.out.println(CompletableFuture.<Integer>failedFuture(\nnew RuntimeException(\"Failed\")\n).exceptionally(e -> 100).join());",
    "output": "100",
    "explanation": "exceptionally maps the failure to the recovery result 100.",
    "sectionAnchor": "section-9-19"
  },
  {
    "id": "java-core-9-challenge-19-completablefuture-composition",
    "title": "CompletableFuture composition",
    "code": "var f = CompletableFuture.completedFuture(10)\n.thenCompose(n -> CompletableFuture.completedFuture(n + 5));\nSystem.out.println(f.join());",
    "output": "15",
    "explanation": "thenCompose flattens the future returned by the dependent stage.",
    "sectionAnchor": "section-9-19"
  },
  {
    "id": "java-core-9-challenge-20-future-aggregation",
    "title": "Future aggregation",
    "code": "var a = CompletableFuture.completedFuture(10);\nvar b = CompletableFuture.completedFuture(20);\nSystem.out.println(a.thenCombine(b,Integer::sum).join());",
    "output": "30",
    "explanation": "thenCombine adds the successful results 10 and 20.",
    "sectionAnchor": "section-9-19"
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
    "sectionAnchor": "section-9-15"
  },
  {
    "id": "java-core-9-challenge-23-single-worker-dependency",
    "title": "Single-worker dependency",
    "code": "ExecutorService e = Executors.newFixedThreadPool(1);\ne.submit(() -> e.submit(() -> 42).get());",
    "output": "No result; outer task waits forever on its queued inner task.",
    "explanation": "The only worker blocks waiting for a second task submitted to the same single-worker executor. The inner task cannot start. The example does not shut the executor down.",
    "sectionAnchor": "section-9-17"
  },
  {
    "id": "java-core-9-challenge-24-virtual-thread-check",
    "title": "Virtual thread check",
    "code": "Thread t = Thread.startVirtualThread(() ->\nSystem.out.println(Thread.currentThread().isVirtual()));\nt.join();",
    "output": "true",
    "explanation": "Thread.startVirtualThread creates a virtual thread.",
    "sectionAnchor": "section-9-24"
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
    "explanation": "Threads within one JVM can reach shared heap objects through references, while each has its own logical execution stack and invocation state.",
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
    "explanation": "A single processor can interleave multiple tasks. Their progress overlaps over time even though their instructions are not necessarily executed simultaneously.",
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
    "explanation": "Thread.start arranges execution of the thread's run behavior on the new thread rather than merely calling run on the current one.",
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
    "explanation": "A Thread whose start method has not been called is in the NEW state.",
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
    "explanation": "Java 17 defines NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING and TERMINATED, making six values.",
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
    "explanation": "BLOCKED indicates a thread waiting to acquire an intrinsic monitor for synchronized execution.",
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
    "explanation": "Thread.sleep pauses the current thread without releasing monitors it already owns. Other threads waiting for those monitors must still wait for their release.",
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
    "explanation": "join waits for the chosen thread to terminate or for the relevant overload's timeout or interruption condition.",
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
    "explanation": "Static Thread.interrupted checks the current thread's interrupt status and clears it. isInterrupted checks a thread without clearing it.",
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
    "explanation": "A Thread may be started only once. Starting an already started instance, even a terminated one, causes IllegalThreadStateException.",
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
    "explanation": "A synchronized instance method acquires the intrinsic monitor of its receiver, this.",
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
    "explanation": "A synchronized static method acquires the monitor associated with the declaring Class object, rather than a particular instance.",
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
    "explanation": "An ordinary increment reads, increments and writes shared state. Interleavings of these steps can lose an update.",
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
    "explanation": "In a deadlock, participants wait on dependencies that form a cycle, preventing them from progressing to release required resources.",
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
    "explanation": "Livelock involves activity that repeatedly responds to others but fails to make the intended progress, even though participating threads can remain active.",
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
    "explanation": "The Java Memory Model defines permitted outcomes of shared-memory actions and the ordering and visibility relationships established by synchronization.",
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
    "explanation": "Volatile fields provide specified visibility and ordering for reads and writes, allowing coordinated publication patterns.",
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
    "explanation": "Although volatile provides memory-order guarantees for field accesses, count++ contains several actions. AtomicInteger or a suitable synchronization region can protect the combined update.",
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
    "explanation": "compareAndSet conditionally changes a value only when it matches the expected value, as one atomic operation under its contract.",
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
    "explanation": "LongAdder distributes counter updates to reduce contention in appropriate statistical workloads. Its sum is not an atomic snapshot during updates.",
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
    "explanation": "ReentrantLock.tryLock with a time and unit attempts to gain the lock within the requested waiting limit, subject to its interruption and acquisition contract.",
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
    "explanation": "Release an acquired explicit lock in a finally block so normal and exceptional completion both attempt the matching unlock.",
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
    "explanation": "Object declares these methods because every object may serve as an intrinsic monitor with an associated wait set.",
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
    "explanation": "Object.wait releases the monitor of that object and later reacquires it before returning. Other monitors the thread owns remain held.",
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
    "explanation": "The condition can change before reacquisition, and wakeups may be spurious. Repeating the predicate check avoids proceeding on a false assumption.",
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
    "explanation": "BlockingQueue.take waits for an available element when necessary and removes the head under the queue's contract.",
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
    "explanation": "Semaphore controls access through a count of permits. Obtaining or releasing permits expresses concurrency limits for a finite resource.",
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
    "explanation": "CountDownLatch opens when the count reaches zero and is not resettable for another cycle under its API contract.",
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
    "explanation": "CyclicBarrier coordinates participants at a common reusable meeting point across phases of an algorithm.",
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
    "explanation": "ThreadLocal.remove clears the association for the current thread. This is especially useful before reusing worker threads for unrelated requests.",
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
    "explanation": "ExecutorService.submit returns a Future representing accepted task completion, allowing the caller to obtain a result or inspect failure.",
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
    "explanation": "Orderly shutdown stops accepting new tasks and permits previously accepted tasks to complete; shutdownNow instead attempts interruption and prevents some pending work.",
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
    "explanation": "Executors.newFixedThreadPool uses a fixed number of worker threads and an unbounded work queue in the standard implementation.",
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
    "explanation": "AbortPolicy reports refused task submission by throwing RejectedExecutionException, making overload rejection visible to the submitter.",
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
    "explanation": "Callable.call can return a typed value and declare checked exceptions, making it suitable for computations submitted for later results.",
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
    "explanation": "Future.get wraps a failed task computation in ExecutionException, whose cause identifies the underlying failure.",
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
    "explanation": "thenCompose accepts a function that returns a completion stage and derives a new stage from its eventual outcome rather than leaving nested futures.",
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
    "explanation": "thenCombine applies a supplied combining function once both input stages complete normally.",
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
    "explanation": "exceptionally can supply a recovery value when the preceding stage completes exceptionally, yielding the derived stage's outcome.",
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
    "explanation": "ForkJoinPool supports tasks processed through multiple workers and work stealing, especially for recursive decomposition.",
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
    "explanation": "RecursiveTask<V> implements a compute operation returning a value; RecursiveAction is the corresponding no-result task form.",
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
    "explanation": "ConcurrentHashMap.merge performs the applicable combined update for a mapping according to its atomic per-key contract.",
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
    "explanation": "A singleton service can be called by multiple request threads. Shared mutable fields still need ownership or appropriate coordination, unless the service avoids such shared state.",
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
    "explanation": "Virtual threads were finalized in Java 21 after earlier previews. They improve scalability particularly for workloads with many waiting tasks.",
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
    "explanation": "Virtual threads are designed for per-task creation and do not need pooling merely to reduce thread creation overhead. Constrain actual scarce resources separately.",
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
