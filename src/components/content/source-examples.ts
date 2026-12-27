import type { Cases } from './Inspect'
export const sourceCases: Record<string, Cases> = {
  "3": [
    ["call main()","A new frame holds method locals, including the reference variable."],
    ["new Student()","The Student instance lives separately from its local reference."],
    ["load Student","HotSpot stores the class metadata here once for this loaded class."],
    ["compile hot method","Compiled machine instructions occupy the code cache rather than the Student object."],
    ["drop last path","An unreachable instance becomes eligible. The collector decides when space is reused."],
  ],
  "7": [
    ["free(p)","The programmer releases the allocation. Using p afterward can access invalid storage."],
    ["p = null","Only this reference is cleared. Java can reclaim the object once all relevant paths disappear."],
  ],
  "9": [
    ["T1 reads A","This thread pushes its own frame with a reference to A."],
    ["T2 reads A","A second frame can contain the same reference without sharing T1’s local slots."],
    ["A.score = 90","The field belongs to A. Coordinate cross-thread access to make writes visible."],
  ],
  "10": [
    ["iadd","Thread 1 can add its top two operands while Thread 2 remains at its own instruction."],
    ["getfield","Thread 2 uses its receiver to read a field. Thread 1’s instruction pointer does not move."],
  ],
  "14": [
    ["istore_1","Pop the computed int into local slot 1 so a later instruction can reuse it."],
    ["iadd","Pop 2 and 3 and push 5. The locals remain unchanged until a store."],
  ],
  "20": [
    ["Header","A typical HotSpot mark word can encode locking state and identity-hash information."],
    ["Type","Class information links this instance to its class. Header layout depends on JVM options."],
    ["State","Two instances can store different field values despite sharing a class."],
    ["Alignment","A JVM may round up the object size. Padding stores no Java field."],
  ],
  "21": [
    ["T1 allocates","The allocation cursor advances within T1’s reserved space."],
    ["T2 allocates","T2 advances a different cursor without competing for the same slot."],
    ["Publish object","A reference can escape its allocating thread. A TLAB is still part of the shared heap."],
  ],
  "23": [
    ["HotSpot 7","Permanent generation limits could constrain class metadata for applications loading many classes."],
    ["HotSpot 8+","Metadata uses native memory. Increasing only the Java heap may leave a metadata problem unresolved."],
  ],
  "25": [
    ["a == b","Both references reach the same pooled literal, so the comparison is true."],
    ["a == c","Explicit construction creates another identity. equals can still compare the text as equal."],
  ],
  "28": [
    ["Load Student","One class definition describes the field layout used by its instances."],
    ["Student.count++","A write changes the shared static value for this loaded class."],
    ["s1.roll = 101","This instance write leaves s2.roll unchanged."],
  ],
  "38": [
    ["Trace A","Following A also marks C. B is independently reachable from the root."],
    ["Trace D","No root reaches D or E. Their references to one another do not prevent collection."],
  ],
  "42": [
    ["Before","Eight slots contain objects. Occupancy alone cannot tell the collector which ones are live."],
    ["Mark","Only A, C, D and G have paths from roots. The dashes denote unmarked objects."],
    ["Sweep","Four slots are free, but the longest contiguous run has length two. Sweeping alone does not compact."],
  ],
  "46": [
    ["New allocation","An ordinary small object often starts in Eden in this model."],
    ["Young collection","A surviving object can move into a survivor space, increasing its recorded age."],
    ["Promotion","An object can move to the old generation. Actual thresholds depend on the collector."],
  ],
  "50": [
    ["Serial","The application pauses while one collector worker performs the modeled task."],
    ["Parallel","Several workers can shorten a pause while the application remains stopped."],
    ["Concurrent","Application and GC can overlap during some phases. A shorter stop still appears in this model."],
  ],
  "51": [
    ["Top row","Eden, survivor and old regions can be neighbors. F marks a free region."],
    ["Bottom row","The adjacent H regions hold a large allocation. Separate free regions may not satisfy such a request."],
  ],
  "54": [
    ["Keep strong","An ordinary live path keeps the target reachable even if weak references also exist."],
    ["Keep soft","The collector may discard softly reachable data. Cache misses must still work."],
    ["Keep weak","A weakly reachable key can disappear after reference processing. Code must tolerate get returning null."],
    ["Keep phantom","get always yields null. Queue processing can trigger cleanup using separate metadata."],
  ],
  "81": [
    ["Before GC","The heap has 128 MiB in this model. 96 MiB are occupied."],
    ["After GC","Used space falls by 71 MiB. The post-GC floor matters more than a single peak."],
  ],
  "95": [
    ["Static nested","Construct Outer.Nested without first constructing an Outer."],
    ["Member inner","The expression outer.new Inner() associates the instance with outer."],
    ["Local class","Use the class inside its declaring block. A returned object may outlive that call."],
    ["Anonymous class","A creation expression supplies a class body and creates an instance at once."],
  ],
  "98": [
    ["Outer.shared","A write to the static field is visible through the class from all nested instances on this thread."],
    ["new Outer.Nested()","The constructor needs no enclosing object. Reading an instance field would require an explicit receiver."],
  ],
  "134": [
    ["Execution","Calling another method adds a frame to the current thread."],
    ["Storage","Creating a Student gives it its own fields while reusing class metadata."],
    ["Lifetime","Returning removes the frame. A reachable Student may outlive that invocation."],
    ["Diagnosis","Compare post-collection memory across equivalent workloads before treating growth as a leak."],
  ],
  "163": [
    ["UTF-16","Four code units at two bytes each use eight payload bytes in this representation."],
    ["Latin-1","All characters fit in one byte each. Compact Strings can use four payload bytes without changing length()."],
  ],
  "169": [
    ["a == b","Both literals reach the pooled object. Identity and content comparisons agree."],
    ["a == c","The first explicit construction gives c a separate identity, but the characters match."],
    ["c == d","Two explicit constructions create distinct objects. c.equals(d) is still true."],
  ],
  "182": [
    ["Raw row","Splitting at both commas identifies three fields. The digits are still text."],
    ["Parsed fields","Index 0 holds Amit. Parse indices 1 and 2 separately for the roll number and score."],
  ],
  "190": [
    ["Four letters","Appending Java fills positions zero through three. length() is four."],
    ["Twelve free","One more character fits without growth. A thirteenth additional character would exceed capacity 16."],
  ],
  "195": [
    ["codePointCount","The two UTF-16 units represent a single Unicode code point here."],
    ["length()","Java reports two char positions. Taking only the first unit would split the surrogate pair."],
  ],
  "206": [
    ["Copy a","Assigning a to another int copies 10. Neither primitive can hold null."],
    ["Copy b","Assigning b to another Integer copies the reference. Attempting to unbox null would throw."],
  ],
  "210": [
    ["Numeric","An Integer can be passed to a method taking Number and converted with doubleValue()."],
    ["Other","Character and Boolean are wrappers too, but neither satisfies a Number bound."],
  ],
  "225": [
    ["Box 100","Boxing the constant 100 twice gives the required shared identity."],
    ["Box 1000 instead","The sharing guarantee no longer applies. Use equals for a predictable numeric comparison."],
  ],
  "234": [
    ["Object box","Storing 100 succeeds here. A later cast to String fails at runtime."],
    ["Box<String>","A typed call attempting to store 100 is rejected during compilation, before the box can be polluted."],
  ],
  "245": [
    ["T = Integer","The bound guarantees Number operations, so the body can call doubleValue()."],
    ["T = String","Even \"123\" has type String. Parse it before passing it to this method."],
  ],
  "249": [
    ["Number n = 7","An Integer is usable as a Number, so this assignment is safe."],
    ["List<Number>","A writable Number list would allow a Double. That would violate a List<Integer> reader’s guarantee."],
  ],
  "259": [
    ["Read from extends","A List<Integer> can supply a Number, but its exact element type is unknown to the receiving code."],
    ["Write to super","A List<Object> can accept an Integer. Reading through this wildcard only guarantees Object."],
  ],
  "267": [
    ["Compile","The compiler checks each box against its own type argument."],
    ["Run","Both instances use the same erased class here. A typed read may include a compiler-inserted cast."],
  ],
  "280": [
    ["Save a Student","The entity parameter determines the domain values accepted by repository operations."],
    ["Find by ID","A Long is the expected lookup key. A String key fails the typed call."],
  ],
  "294": [
    ["Split input","A raw text row can yield a name and a score token. Neither token is numeric yet."],
    ["Parse score","Integer.valueOf converts the token into a wrapper. Handle absence before unboxing."],
    ["Store record","A typed collection rejects a value of the wrong type at compile time."],
  ],
  "43-2": [
    ["Source","A and C are reachable. Copying B or D would retain dead objects unnecessarily."],
    ["Destination","Copy A and C into adjacent slots and update references before reusing the source space."],
  ],
  "166-2": [
    ["Saved alias","An alias captured before concatenation still reads Java."],
    ["Reassigned variable","After language += \" Programming\", only language points to the new longer result."],
  ],
  "75-tool-323": [
    ["Heap drops","A fall after GC means space was reclaimed. Compare successive low points at similar load."],
    ["Threads rise","If live threads keep climbing too, inspect what prevents workers from finishing."],
  ],
  "75-tool-325": [
    ["Snapshot A","Record live instance counts under a representative workload."],
    ["Snapshot B","Repeat at the same load. A growing class count suggests where to inspect retained objects."],
  ],
  "75-tool-326": [
    ["Dominators","Look for a small object that controls access to a much larger retained graph."],
    ["Path to root","Follow incoming references back to the owner that prevents collection. Check whether the owner still needs the object."],
  ],
  "75-tool-327": [
    ["Allocation burst","Mark the interval where allocation activity spikes in the recording."],
    ["Pause window","Compare GC events and blocked threads at that time. Correlation alone does not establish the cause."],
  ],
}

export const pathStates: Record<string,string[]> = {
  "18": ["main stores a reference value. Follow it rather than looking for Student fields in the frame.","Reading rollNumber gives 101 directly. The name field instead holds another reference.","Follow C to reach the text. Assigning null here would break only this edge.","The String has its own identity. Other students could share it."],
  "26": ["The interpreter can run this method without a native version.","HotSpot may choose to compile a frequently executed method.","The generated instructions now target this machine’s CPU.","The VM can reuse this version until it is invalidated or evicted."],
  "32": ["Obtain bytes for the class and create its runtime representation.","Reject invalid bytecode before it can execute.","An ordinary static int field now holds zero.","Link a symbolic name to its runtime target. Some lookups can wait until first use.","Run the class initializer. An explicit assignment of 25 now replaces zero."],
  "41": ["Two separate pointers keep the counter at two in this simplified model.","Clearing one leaves a second owner. The object stays in use.","An acyclic object can now be freed by reference counting. A cycle would keep its counters above zero."],
  "48": ["The collector wants to avoid scanning every old object during a young collection.","A write barrier can record where this cross-generation link was stored.","A young collection checks recorded links, so a live child survives even outside young roots."],
  "59": ["A live variable prevents phantom reachability.","The target can no longer be recovered. Calling get on a phantom reference always yields null.","A registered queue receives the reference after processing, possibly later.","Use separate cleanup data to release the external handle. The target itself is unavailable."],
  "63": ["A reachable class keeps its static state alive.","A field still holds the collection even after the request finishes.","The collection’s backing array holds references in its occupied slots.","Removing the entries breaks this path. Other paths can still retain the arrays."],
  "66": ["The application keeps the event manager alive.","Its registration list holds a listener even after the screen closes.","The listener uses its owner and therefore keeps that owner alive.","Unregistering breaks the path from the manager to the owner’s data."],
  "78": ["Start from a live root, such as a thread’s active reference.","The cache may have a small shallow size while holding large objects.","If this is their only path, clearing the cache releases 30 MiB of payload for possible collection."],
  "90": ["The package is part of the binary name.","Replace package separators with directories and add the class-file suffix.","Use out as the classpath root. Starting at the app directory would lose the package path."],
  "101": ["The local names the inner object, even when the original outer variable has been cleared.","An inner method reads an instance field of its enclosing object.","That access requires the associated outer instance to remain available.","The read returns 100 from that instance. Another Outer could hold a different number."],
  "109": ["The local is effectively final, so it can be captured.","The task keeps the value 100. There is no shared mutable local slot.","The call frame goes away while the task remains reachable.","Calling the task later still yields the captured 100."],
  "155": ["Two characters arrive from input. Arithmetic requires a numeric value.","Parsing succeeds and boxing provides an Integer. Invalid digits would stop this path.","The list holds a reference to the wrapper. Its type argument excludes unrelated values.","Downstream code receives a typed score and can enforce range rules."],
  "166": ["The variable holds a reference. Reassigning it changes the reference stored here.","The String contents remain Java even if a later concatenation produces a longer result."],
  "187": ["With name Amit and marks 85, the numeric operand is converted to text.","A typical modern javac records a dynamic concatenation site for the runtime operands.","The linked strategy assembles the characters into the result Amit85.","The caller receives a String reference. The original name has not been edited."],
  "214": ["The source contains three decimal characters, without a sign.","Read each digit and accumulate the place values 1, 12, 123. An invalid digit causes NumberFormatException.","The result now participates in arithmetic. Adding one yields 124."],
  "221": ["A primitive int supplies the value.","The compiler can translate boxing to a factory call.","The reference can point to a cached object. Ten is in the required small-value range.","Unboxing needs a receiver, so a null reference would fail here.","The numeric value is available to arithmetic again."],
  "229": ["The variable is a valid reference variable with no receiver.","Implicit conversion to int requires a call on that missing receiver.","The expression fails before any primitive result can be assigned."],
  "250": ["Every element is promised to be readable as Integer.","Imagine Java allowed a wider writable alias. This assignment is actually rejected.","Through that hypothetical view, a Double would appear legal to insert.","The original reader would receive a Double where it expects Integer. Invariance prevents this."],
  "270": ["A caller compiled against the erased base method supplies Object.","The subclass bridge preserves overriding for callers using that signature.","The bridge checks the argument. An incompatible value fails before the specialized method runs.","An Integer reaches the actual implementation through the bridge."],
  "278": ["The typed reference promises String values.","A raw reference bypasses that promise with an unchecked write.","Reading the polluted slot through the typed view requires a cast.","The stored Integer cannot pass the cast to String. The failure surfaces on the read."],
  "284": ["The raw row contains a name and a score separated by a comma.","Separate the fields and remove surrounding whitespace.","Convert 85 into an int and check its range before saving.","Construct a record with a validated name and score.","Store the typed record so later readers need no parsing.","With one row, the total and average are both 85."],
}
