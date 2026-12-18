import type { Assessment, Assignment, AssignmentGroup } from '../../../types'

export const interview = [
  {
    "id": "java-core-7-interview-01-what-is-the-java-collections-framework",
    "question": "What is the Java Collections Framework?",
    "answer": "The Collections Framework defines reusable interfaces, implementations and algorithms for groups of objects. List, Set and Queue are Collection subtypes, and Map belongs to the framework through a separate key-value contract.",
    "sectionAnchor": "section-7-2"
  },
  {
    "id": "java-core-7-interview-02-what-is-the-difference-between-collection-and-collections",
    "question": "What is the difference between Collection and Collections?",
    "answer": "Collection is an interface for groups of elements. Collections is a utility class whose static methods perform operations such as sorting, reversing, searching and supplying collection wrappers.",
    "sectionAnchor": "section-7-23"
  },
  {
    "id": "java-core-7-interview-03-does-map-extend-collection",
    "question": "Does Map extend Collection?",
    "answer": "No. Map models associations between keys and values, while Collection models groups of individual elements. A Map can expose collection views of keys, values or entries.",
    "sectionAnchor": "section-7-2"
  },
  {
    "id": "java-core-7-interview-04-why-cannot-arraylist-int-be-used-in-java-17",
    "question": "Why cannot ArrayList<int> be used in Java 17?",
    "answer": "In Java 17 generic type arguments are reference types. int is primitive, so use ArrayList<Integer>. Boxing and unboxing can translate between int values and Integer references.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-05-what-is-the-difference-between-an-array-and-arraylist",
    "question": "What is the difference between an array and ArrayList?",
    "answer": "An array has a fixed length and supports primitive or reference elements. ArrayList is a growable list of references with methods for insertion and removal, and manages changes to its backing array.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-06-what-is-the-difference-between-arraylist-size-and-capacity",
    "question": "What is the difference between ArrayList size and capacity?",
    "answer": "Size counts elements currently stored. Capacity is the space available in the backing array before growth is required. Capacity can exceed size and is not defined as the public list length.",
    "sectionAnchor": "section-7-5"
  },
  {
    "id": "java-core-7-interview-07-what-is-the-default-capacity-of-arraylist",
    "question": "What is the default capacity of ArrayList?",
    "answer": "OpenJDK's default constructor usually starts with an empty backing array and allocates capacity for ten elements when the first ordinary insertion requires it. Actual growth implementation details are not fixed by the List contract.",
    "sectionAnchor": "section-7-5"
  },
  {
    "id": "java-core-7-interview-08-how-does-arraylist-grow-internally",
    "question": "How does ArrayList grow internally?",
    "answer": "When the current backing array lacks room, OpenJDK ArrayList computes a larger capacity, allocates a new array and copies existing element references. This can make a growth-triggering insertion more expensive.",
    "sectionAnchor": "section-7-5"
  },
  {
    "id": "java-core-7-interview-09-why-is-arraylist-append-amortized-o-1",
    "question": "Why is ArrayList append amortized O(1)?",
    "answer": "Most appends write into an available slot in constant time. Occasional resizes copy existing references, but the total copy work spread over a long sequence of geometric growth remains linear, giving amortized constant cost per append.",
    "sectionAnchor": "section-7-5"
  },
  {
    "id": "java-core-7-interview-10-why-is-arraylist-indexed-access-o-1",
    "question": "Why is ArrayList indexed access O(1)?",
    "answer": "Indexed access computes the requested array position and retrieves the reference stored there after bounds checking. It does not need to traverse preceding list elements.",
    "sectionAnchor": "section-7-5"
  },
  {
    "id": "java-core-7-interview-11-how-does-linkedlist-work-internally",
    "question": "How does LinkedList work internally?",
    "answer": "Java LinkedList is doubly linked. Nodes hold an item reference and links to neighboring nodes. Operations can update links near a known position, while indexed lookup traverses from an appropriate end.",
    "sectionAnchor": "section-7-6"
  },
  {
    "id": "java-core-7-interview-12-is-linkedlist-insertion-always-o-1",
    "question": "Is LinkedList insertion always O(1)?",
    "answer": "No. Updating links at a known node can be constant time, but inserting by index can require a linear traversal to locate that node. Account for both finding and modifying the position.",
    "sectionAnchor": "section-7-6"
  },
  {
    "id": "java-core-7-interview-13-why-is-repeated-get-i-inefficient-on-linkedlist",
    "question": "Why is repeated get(i) inefficient on LinkedList?",
    "answer": "Each get(i) may traverse linked nodes to reach its index. Repeating indexed lookup for every element can accumulate quadratic cost. Iterating sequentially advances through links and normally uses linear traversal overall.",
    "sectionAnchor": "section-7-6"
  },
  {
    "id": "java-core-7-interview-14-what-is-the-difference-between-arraylist-and-vector",
    "question": "What is the difference between ArrayList and Vector?",
    "answer": "Both are array-based growing lists. Vector is a legacy class with synchronized individual operations; ArrayList does not provide that synchronization. Multi-operation sequences can still need their own coordination.",
    "sectionAnchor": "section-7-7"
  },
  {
    "id": "java-core-7-interview-15-why-prefer-arraydeque-to-stack",
    "question": "Why prefer ArrayDeque to Stack?",
    "answer": "ArrayDeque provides the Deque API with efficient end operations and avoids the legacy Vector inheritance of Stack. For a typical single-threaded stack, use push and pop on an ArrayDeque, subject to its no-null rule.",
    "sectionAnchor": "section-7-7"
  },
  {
    "id": "java-core-7-interview-16-how-does-hashset-prevent-duplicates",
    "question": "How does HashSet prevent duplicates?",
    "answer": "HashSet commonly uses a HashMap to store elements as keys. Hashing chooses candidates and equals determines logical membership. An equivalent existing element prevents a duplicate under the set contract.",
    "sectionAnchor": "section-7-8"
  },
  {
    "id": "java-core-7-interview-17-does-hashset-preserve-insertion-order",
    "question": "Does HashSet preserve insertion order?",
    "answer": "No insertion-order guarantee is provided by HashSet. LinkedHashSet supplies predictable encounter order based on insertion under its documented behavior.",
    "sectionAnchor": "section-7-8"
  },
  {
    "id": "java-core-7-interview-18-how-does-treeset-maintain-sorted-elements",
    "question": "How does TreeSet maintain sorted elements?",
    "answer": "TreeSet typically uses a TreeMap-style balanced search tree. Natural order or a supplied comparator determines branches and the resulting sorted encounter order.",
    "sectionAnchor": "section-7-10"
  },
  {
    "id": "java-core-7-interview-19-what-happens-when-a-treeset-comparator-returns-zero",
    "question": "What happens when a TreeSet comparator returns zero?",
    "answer": "A comparison result of zero makes elements equivalent for TreeSet membership. An attempt to add the second ordering-equivalent element does not add a distinct entry, so choose an ordering consistent with intended equality.",
    "sectionAnchor": "section-7-10"
  },
  {
    "id": "java-core-7-interview-20-what-is-a-red-black-tree",
    "question": "What is a red-black tree?",
    "answer": "A red-black tree is a binary search tree with coloring and path constraints that limit its height. Rotations and recoloring maintain balance during updates, enabling logarithmic lookup and update complexity in the tree.",
    "sectionAnchor": "section-7-10"
  },
  {
    "id": "java-core-7-interview-21-what-is-the-difference-between-queue-and-deque",
    "question": "What is the difference between Queue and Deque?",
    "answer": "Queue describes a policy for handling the head of pending elements. Deque extends Queue with operations at both ends, allowing both FIFO queue and LIFO stack patterns.",
    "sectionAnchor": "section-7-12"
  },
  {
    "id": "java-core-7-interview-22-what-is-the-difference-between-poll-and-remove",
    "question": "What is the difference between poll() and remove()?",
    "answer": "Both can remove and return the head. On an empty queue, poll returns null under its contract, while remove throws NoSuchElementException.",
    "sectionAnchor": "section-7-11"
  },
  {
    "id": "java-core-7-interview-23-can-arraydeque-store-null",
    "question": "Can ArrayDeque store null?",
    "answer": "No. ArrayDeque prohibits null elements. This also allows methods such as poll or peek to use null as the empty-result signal.",
    "sectionAnchor": "section-7-12"
  },
  {
    "id": "java-core-7-interview-24-how-does-arraydeque-work-internally",
    "question": "How does ArrayDeque work internally?",
    "answer": "It maintains a resizable array organized with logical head and tail positions that can wrap around. End operations generally move those positions and update elements, and growth can copy values to larger storage.",
    "sectionAnchor": "section-7-12"
  },
  {
    "id": "java-core-7-interview-25-how-does-priorityqueue-work-internally",
    "question": "How does PriorityQueue work internally?",
    "answer": "A binary heap keeps its highest-priority element at the root according to the queue's comparator. Offers sift elements upward and removal can replace the root and sift downward. The array need only satisfy heap ordering.",
    "sectionAnchor": "section-7-13"
  },
  {
    "id": "java-core-7-interview-26-is-priorityqueue-iteration-sorted",
    "question": "Is PriorityQueue iteration sorted?",
    "answer": "No. The iterator has no guaranteed sorted encounter order. Repeated polling yields elements in priority order, while iteration can follow internal heap storage order.",
    "sectionAnchor": "section-7-13"
  },
  {
    "id": "java-core-7-interview-27-how-can-you-create-a-max-priority-queue-for-integers",
    "question": "How can you create a max-priority queue for integers?",
    "answer": "Construct a PriorityQueue<Integer> with Comparator.reverseOrder(). It then treats larger integers as earlier in its priority order, so peek returns the maximum under that comparator.",
    "sectionAnchor": "section-7-13"
  },
  {
    "id": "java-core-7-interview-28-how-does-hashmap-calculate-the-bucket-index",
    "question": "How does HashMap calculate the bucket index?",
    "answer": "For OpenJDK HashMap, the table length is typically a power of two. After spreading the key hash, the bucket index is computed using (length - 1) & hash. This is an implementation detail beyond Map's API contract.",
    "sectionAnchor": "section-7-15"
  },
  {
    "id": "java-core-7-interview-29-what-is-hashmap-s-default-capacity-and-load-factor",
    "question": "What is HashMap's default capacity and load factor?",
    "answer": "OpenJDK's ordinary default HashMap uses default initial capacity 16 and load factor 0.75, with table allocation deferred until needed. Constructor choices and implementation behavior affect the actual capacity.",
    "sectionAnchor": "section-7-15"
  },
  {
    "id": "java-core-7-interview-30-when-does-an-ordinary-default-hashmap-resize-from-16-to-32",
    "question": "When does an ordinary default HashMap resize from 16 to 32?",
    "answer": "With capacity 16, load factor 0.75 gives a threshold of 12. A successful insertion that raises size above 12 ordinarily triggers growth to 32 in the simple default OpenJDK case, subject to conditions such as collision handling.",
    "sectionAnchor": "section-7-15"
  },
  {
    "id": "java-core-7-interview-31-what-is-a-hash-collision",
    "question": "What is a hash collision?",
    "answer": "A collision occurs when different keys produce a matching hash or end up in the same bucket. The map must still use equality to distinguish logically different keys.",
    "sectionAnchor": "section-7-15"
  },
  {
    "id": "java-core-7-interview-32-how-does-hashmap-handle-collisions",
    "question": "How does HashMap handle collisions?",
    "answer": "OpenJDK HashMap groups colliding entries into bins and checks keys using hash and equality. A bin may use linked entries or become a balanced tree under the implementation's conditions.",
    "sectionAnchor": "section-7-15"
  },
  {
    "id": "java-core-7-interview-33-what-are-the-hashmap-treeification-constants",
    "question": "What are the HashMap treeification constants?",
    "answer": "OpenJDK 17 uses TREEIFY_THRESHOLD 8, UNTREEIFY_THRESHOLD 6 and MIN_TREEIFY_CAPACITY 64. They guide bin conversion and resizing behavior in that implementation.",
    "sectionAnchor": "section-7-15"
  },
  {
    "id": "java-core-7-interview-34-does-a-bucket-always-become-a-tree-immediately-when-it-reaches-eight-n",
    "question": "Does a bucket always become a tree immediately when it reaches eight nodes?",
    "answer": "No. Treeification depends on the bin occupancy and table capacity conditions. If the table is too small, OpenJDK HashMap can choose to resize instead. These details are implementation-specific.",
    "sectionAnchor": "section-7-15"
  },
  {
    "id": "java-core-7-interview-35-does-equal-hashcode-mean-equal-objects",
    "question": "Does equal hashCode mean equal objects?",
    "answer": "No. Equal hash values can occur for unequal objects. HashMap uses the hash to narrow possible matches and equals to determine logical equality.",
    "sectionAnchor": "section-7-16"
  },
  {
    "id": "java-core-7-interview-36-must-equal-objects-have-equal-hash-codes",
    "question": "Must equal objects have equal hash codes?",
    "answer": "Yes. The contract requires objects that compare equal using equals to have equal hash codes. Unequal objects are allowed to have the same hash code.",
    "sectionAnchor": "section-7-16"
  },
  {
    "id": "java-core-7-interview-37-why-are-immutable-keys-useful-in-hashmap",
    "question": "Why are immutable keys useful in HashMap?",
    "answer": "If equality or hash fields change while a key is stored, lookup and removal can become unreliable. Immutable keys help keep these properties stable throughout membership.",
    "sectionAnchor": "section-7-16"
  },
  {
    "id": "java-core-7-interview-38-can-hashmap-contain-null",
    "question": "Can HashMap contain null?",
    "answer": "Yes. HashMap permits one null key and multiple null values. Use containsKey when a null result from get needs disambiguation from an absent mapping.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-39-what-happens-when-a-duplicate-key-is-inserted-into-hashmap",
    "question": "What happens when a duplicate key is inserted into HashMap?",
    "answer": "Putting a value for a key equal to an existing key replaces the associated value and ordinarily returns the previous value. The number of mappings remains the same.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-40-what-is-linkedhashmap",
    "question": "What is LinkedHashMap?",
    "answer": "LinkedHashMap combines hash-based mappings with a linked encounter-order structure. It commonly preserves insertion order and can be configured for access order, which can support LRU policies.",
    "sectionAnchor": "section-7-17"
  },
  {
    "id": "java-core-7-interview-41-what-is-an-lru-cache",
    "question": "What is an LRU cache?",
    "answer": "Least recently used eviction removes the entry that has been accessed least recently when capacity is reached. Access-ordered LinkedHashMap can track the order while application or subclass logic decides when to evict.",
    "sectionAnchor": "section-7-17"
  },
  {
    "id": "java-core-7-interview-42-how-does-treemap-differ-from-hashmap",
    "question": "How does TreeMap differ from HashMap?",
    "answer": "TreeMap orders keys by comparison and supports sorted range operations, typically in logarithmic time. HashMap uses hashing for ordinary exact-key lookups and provides no sorted-key order.",
    "sectionAnchor": "section-7-18"
  },
  {
    "id": "java-core-7-interview-43-how-does-concurrenthashmap-differ-from-hashtable",
    "question": "How does ConcurrentHashMap differ from Hashtable?",
    "answer": "Hashtable synchronizes individual operations around its legacy implementation. ConcurrentHashMap is intended for concurrent access and supports atomic compound map operations such as compute and merge. Neither permits null keys or values.",
    "sectionAnchor": "section-7-19"
  },
  {
    "id": "java-core-7-interview-44-what-is-concurrentmodificationexception",
    "question": "What is ConcurrentModificationException?",
    "answer": "It is an exception often used by fail-fast iterators to detect structural modification that violates their traversal assumptions. Detection is best effort and is not a thread-safety guarantee.",
    "sectionAnchor": "section-7-21"
  },
  {
    "id": "java-core-7-interview-45-can-concurrentmodificationexception-occur-in-one-thread",
    "question": "Can ConcurrentModificationException occur in one thread?",
    "answer": "Yes. A single thread can modify a collection directly while using one of its fail-fast iterators, invalidating that iterator's expected modification state.",
    "sectionAnchor": "section-7-21"
  },
  {
    "id": "java-core-7-interview-46-how-can-you-safely-remove-elements-while-iterating",
    "question": "How can you safely remove elements while iterating?",
    "answer": "When supported, call the active iterator's remove method after a successful next. Alternatively, use a suitable collection operation such as removeIf outside a separate traversal, according to the required semantics.",
    "sectionAnchor": "section-7-21"
  },
  {
    "id": "java-core-7-interview-47-what-is-the-difference-between-iterator-and-listiterator",
    "question": "What is the difference between Iterator and ListIterator?",
    "answer": "Iterator provides forward traversal and optional removal. ListIterator applies to Lists and also supports reverse traversal, positions and optional insertion or replacement of elements.",
    "sectionAnchor": "section-7-21"
  },
  {
    "id": "java-core-7-interview-48-what-is-the-difference-between-comparable-and-comparator",
    "question": "What is the difference between Comparable and Comparator?",
    "answer": "Comparable supplies a type's natural ordering through compareTo. Comparator supplies an external ordering rule so clients can sort the same type in different ways.",
    "sectionAnchor": "section-7-22"
  },
  {
    "id": "java-core-7-interview-49-why-should-a-comparator-avoid-integer-subtraction",
    "question": "Why should a comparator avoid integer subtraction?",
    "answer": "Subtracting two int values can overflow and produce a wrong sign. Use Integer.compare or comparingInt to express relative ordering without subtraction overflow.",
    "sectionAnchor": "section-7-22"
  },
  {
    "id": "java-core-7-interview-50-what-is-the-difference-between-arrays-aslist-and-arraylist",
    "question": "What is the difference between Arrays.asList() and ArrayList?",
    "answer": "Arrays.asList returns a fixed-size List backed by the provided array, so supported set operations can update it. A new ArrayList built from it has an independent resizable list structure.",
    "sectionAnchor": "section-7-24"
  },
  {
    "id": "java-core-7-interview-51-what-is-the-difference-between-unmodifiablelist-and-list-copyof",
    "question": "What is the difference between unmodifiableList() and List.copyOf()?",
    "answer": "Collections.unmodifiableList returns a view that rejects mutations through it but can reflect underlying list changes. List.copyOf returns an unmodifiable snapshot of references under its contract and rejects null entries.",
    "sectionAnchor": "section-7-24"
  },
  {
    "id": "java-core-7-interview-52-are-list-of-elements-deeply-immutable",
    "question": "Are List.of() elements deeply immutable?",
    "answer": "No. List.of protects the collection structure against modification. A mutable object contained in the list can still have its internal state changed by another permitted reference.",
    "sectionAnchor": "section-7-24"
  },
  {
    "id": "java-core-7-interview-53-how-does-copyonwritearraylist-iteration-work",
    "question": "How does CopyOnWriteArrayList iteration work?",
    "answer": "Its iterators traverse a snapshot of the backing array captured at creation. Later collection updates replace array state and do not affect that snapshot. Iterator mutation operations are generally unsupported.",
    "sectionAnchor": "section-7-25"
  },
  {
    "id": "java-core-7-interview-54-what-is-a-weakly-consistent-iterator",
    "question": "What is a weakly consistent iterator?",
    "answer": "A weakly consistent iterator tolerates concurrent updates and can observe some changes without throwing ConcurrentModificationException for those concurrent changes. It does not guarantee a single point-in-time snapshot.",
    "sectionAnchor": "section-7-21"
  },
  {
    "id": "java-core-7-interview-55-what-is-a-blockingqueue",
    "question": "What is a BlockingQueue?",
    "answer": "BlockingQueue coordinates producers and consumers with operations that can wait for elements or space. Different implementations provide capacity, ordering and timed or nonblocking options according to their contracts.",
    "sectionAnchor": "section-7-25"
  }
]

export const challenges = [
  {
    "id": "java-core-7-challenge-01-arraylist-capacity",
    "title": "ArrayList capacity",
    "code": "List<Integer> list = new ArrayList<>(10);\nSystem.out.println(list.size());",
    "output": "0",
    "explanation": "The logical size is zero. Capacity is ten in this OpenJDK-style construction, but capacity is not exposed by the List API.",
    "sectionAnchor": "section-7-5"
  },
  {
    "id": "java-core-7-challenge-02-remove-by-index",
    "title": "Remove by index",
    "code": "List<Integer> a = new ArrayList<>(List.of(10,20,30));\na.remove(1);\nSystem.out.println(a);",
    "output": "[10, 30]",
    "explanation": "remove(1) selects the overload that removes the element at index 1.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-challenge-03-remove-by-value",
    "title": "Remove by value",
    "code": "List<Integer> a = new ArrayList<>(List.of(10,20,30));\na.remove(Integer.valueOf(20));\nSystem.out.println(a);",
    "output": "[10, 30]",
    "explanation": "Integer.valueOf(20) selects remove(Object), so the matching value is removed.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-challenge-04-arraylist-aliasing",
    "title": "ArrayList aliasing",
    "code": "List<Integer> a = new ArrayList<>();\nList<Integer> b = a;\nb.add(10);\nSystem.out.println(a);",
    "output": "[10]",
    "explanation": "Both variables refer to the same ArrayList object.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-challenge-05-hashset-duplicates",
    "title": "HashSet duplicates",
    "code": "Set<Integer> s = new HashSet<>();\ns.add(10);\ns.add(10);\nSystem.out.println(s.size());",
    "output": "1",
    "explanation": "A Set stores a value equal to an existing element only once.",
    "sectionAnchor": "section-7-8"
  },
  {
    "id": "java-core-7-challenge-06-linkedhashset-order",
    "title": "LinkedHashSet order",
    "code": "Set<Integer> s = new LinkedHashSet<>();\ns.add(30);\ns.add(10);\ns.add(30);\ns.add(20);\nSystem.out.println(s);",
    "output": "[30, 10, 20]",
    "explanation": "LinkedHashSet preserves first insertion order; the duplicate 30 does not move.",
    "sectionAnchor": "section-7-9"
  },
  {
    "id": "java-core-7-challenge-07-treeset-sorting",
    "title": "TreeSet sorting",
    "code": "Set<Integer> s = new TreeSet<>(List.of(30,10,20,10));\nSystem.out.println(s);",
    "output": "[10, 20, 30]",
    "explanation": "TreeSet stores distinct values in natural sorted order.",
    "sectionAnchor": "section-7-10"
  },
  {
    "id": "java-core-7-challenge-08-treeset-comparator-equivalence",
    "title": "TreeSet comparator equivalence",
    "code": "Set<String> s = new TreeSet<>(Comparator.comparingInt(String::length));\ns.add(\"Java\");\ns.add(\"Core\");\nSystem.out.println(s.size());",
    "output": "1",
    "explanation": "The comparator returns zero for both four-character strings, so they occupy one TreeSet equivalence class.",
    "sectionAnchor": "section-7-10"
  },
  {
    "id": "java-core-7-challenge-09-queue-underflow",
    "title": "Queue underflow",
    "code": "Queue<Integer> q = new ArrayDeque<>();\nSystem.out.println(q.poll());",
    "output": "null",
    "explanation": "Queue.poll() returns null when the queue is empty.",
    "sectionAnchor": "section-7-11"
  },
  {
    "id": "java-core-7-challenge-10-stack-using-deque",
    "title": "Stack using Deque",
    "code": "Deque<Integer> s = new ArrayDeque<>();\ns.push(10);\ns.push(20);\nSystem.out.println(s.pop());",
    "output": "20",
    "explanation": "push adds to the head, and pop removes the most recently pushed value.",
    "sectionAnchor": "section-7-12"
  },
  {
    "id": "java-core-7-challenge-11-priorityqueue-head",
    "title": "PriorityQueue head",
    "code": "Queue<Integer> q = new PriorityQueue<>(List.of(30,10,20));\nSystem.out.println(q.peek());",
    "output": "10",
    "explanation": "The natural-order PriorityQueue exposes the least element at its head.",
    "sectionAnchor": "section-7-13"
  },
  {
    "id": "java-core-7-challenge-12-duplicate-map-key",
    "title": "Duplicate map key",
    "code": "Map<Integer,String> m = new HashMap<>();\nm.put(1,\"A\");\nm.put(1,\"B\");\nSystem.out.println(m.size());\nSystem.out.println(m.get(1));",
    "output": "1\nB",
    "explanation": "The second put replaces the value for key 1; map size remains one.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-challenge-13-hashmap-null-value",
    "title": "HashMap null value",
    "code": "Map<String,Integer> m = new HashMap<>();\nm.put(\"A\",null);\nSystem.out.println(m.getOrDefault(\"A\",0));",
    "output": "null",
    "explanation": "getOrDefault uses the default only when there is no mapping; an existing null mapping returns null.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-challenge-14-access-order-linkedhashmap",
    "title": "Access-order LinkedHashMap",
    "code": "Map<String,Integer> m = new LinkedHashMap<>(16,0.75f,true);\nm.put(\"A\",1);\nm.put(\"B\",2);\nm.get(\"A\");\nSystem.out.println(m);",
    "output": "{B=2, A=1}",
    "explanation": "Reconstructed expected behavior from the visible code and Java API semantics.",
    "sectionAnchor": "section-7-17"
  },
  {
    "id": "java-core-7-challenge-15-map-merge",
    "title": "Map merge",
    "code": "Map<String,Integer> m = new HashMap<>();\nm.merge(\"Java\",1,Integer::sum);\nm.merge(\"Java\",1,Integer::sum);\nSystem.out.println(m.get(\"Java\"));",
    "output": "2",
    "explanation": "merge combines the existing value and the new value with Integer::sum.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-challenge-16-fail-fast-example",
    "title": "Fail-fast example",
    "code": "List<Integer> list = new ArrayList<>(List.of(1,2,3));\nIterator<Integer> it = list.iterator();\nit.next();\nlist.add(4);\nit.next();",
    "output": "ConcurrentModificationException",
    "explanation": "A structural modification outside the iterator invalidates the expected modification count; fail-fast is best effort.",
    "sectionAnchor": "section-7-21"
  },
  {
    "id": "java-core-7-challenge-17-fixed-size-list",
    "title": "Fixed-size list",
    "code": "List<String> a = Arrays.asList(\"A\",\"B\");\na.add(\"C\");",
    "output": "UnsupportedOperationException",
    "explanation": "Arrays.asList supports element replacement but not structural growth.",
    "sectionAnchor": "section-7-24"
  },
  {
    "id": "java-core-7-challenge-18-unmodifiable-view",
    "title": "Unmodifiable view",
    "code": "List<Integer> a = new ArrayList<>(List.of(1));\nList<Integer> b = Collections.unmodifiableList(a);\na.add(2);\nSystem.out.println(b);",
    "output": "[1, 2]",
    "explanation": "The wrapper rejects writes through the view but reflects changes made to the backing list.",
    "sectionAnchor": "section-7-24"
  },
  {
    "id": "java-core-7-challenge-19-unmodifiable-snapshot",
    "title": "Unmodifiable snapshot",
    "code": "List<Integer> a = new ArrayList<>(List.of(1));\nList<Integer> b = List.copyOf(a);\na.add(2);\nSystem.out.println(b);",
    "output": "[1]",
    "explanation": "List.copyOf creates an unmodifiable shallow snapshot of the source element sequence.",
    "sectionAnchor": "section-7-24"
  },
  {
    "id": "java-core-7-challenge-20-binary-search",
    "title": "Binary search",
    "code": "List<Integer> a = List.of(10,20,30,40);",
    "output": "2",
    "explanation": "30 is present at index 2 in the sorted list.",
    "sectionAnchor": "section-7-23"
  }
]

export const quiz = [
  {
    "id": "java-core-7-mcq-01-which-interface-is-not-a-subtype-of-collection",
    "question": "Which interface is not a subtype of Collection?",
    "options": [
      "List",
      "Set",
      "Queue",
      "Map"
    ],
    "correct": 3,
    "explanation": "Map models key-value associations and is a separate interface from Collection, even though both are part of the Collections Framework.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-mcq-02-what-is-the-underlying-structure-of-arraylist",
    "question": "What is the underlying structure of ArrayList?",
    "options": [
      "Red-black tree",
      "Resizable reference array",
      "Doubly linked nodes",
      "Binary heap"
    ],
    "correct": 1,
    "explanation": "ArrayList maintains a resizable backing array of element references and tracks how many are currently in use.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-mcq-03-what-is-the-amortized-complexity-of-arraylist-append",
    "question": "What is the amortized complexity of ArrayList append?",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    "correct": 0,
    "explanation": "Most appends fill an available array position. Occasional geometric resizes copy references, but averaged across many appends the cost remains constant.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-mcq-04-what-is-the-worst-case-indexed-access-complexity-of-linkedlist",
    "question": "What is the worst-case indexed access complexity of LinkedList?",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    "correct": 2,
    "explanation": "Finding an arbitrary LinkedList index requires following nodes from a suitable end, so worst-case work grows linearly with list size.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-mcq-05-which-legacy-collection-extends-vector",
    "question": "Which legacy collection extends Vector?",
    "options": [
      "HashSet",
      "Stack",
      "ArrayDeque",
      "TreeMap"
    ],
    "correct": 1,
    "explanation": "Stack is the legacy class extending Vector. Its push and pop operations provide LIFO behavior.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-mcq-06-which-data-structure-prevents-duplicate-elements",
    "question": "Which data structure prevents duplicate elements?",
    "options": [
      "ArrayList",
      "Stack",
      "Set",
      "Vector"
    ],
    "correct": 2,
    "explanation": "Set defines uniqueness through its equality or comparison rules. A repeated equivalent element does not increase its size.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-mcq-07-which-map-implementation-backs-ordinary-hashset",
    "question": "Which map implementation backs ordinary HashSet?",
    "options": [
      "TreeMap",
      "Hashtable",
      "HashMap",
      "EnumMap"
    ],
    "correct": 2,
    "explanation": "Ordinary HashSet uses a HashMap with the set's elements as keys. The backing map manages hashing and equality checks.",
    "sectionAnchor": "section-7-8"
  },
  {
    "id": "java-core-7-mcq-08-which-set-preserves-insertion-order",
    "question": "Which set preserves insertion order?",
    "options": [
      "HashSet",
      "TreeSet",
      "LinkedHashSet",
      "Set.of()"
    ],
    "correct": 2,
    "explanation": "LinkedHashSet maintains its insertion-order encounter sequence in addition to hash-based membership.",
    "sectionAnchor": "section-7-8"
  },
  {
    "id": "java-core-7-mcq-09-which-data-structure-underlies-treemap",
    "question": "Which data structure underlies TreeMap?",
    "options": [
      "Dynamic array",
      "Red-black tree",
      "Circular array",
      "Binary heap"
    ],
    "correct": 1,
    "explanation": "TreeMap uses a balanced red-black search tree, which organizes entries by key comparison and maintains logarithmic search behavior.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-mcq-10-what-does-queue-poll-return-when-empty",
    "question": "What does Queue.poll() return when empty?",
    "options": [
      "-1",
      "0",
      "null",
      "Always an exception"
    ],
    "correct": 2,
    "explanation": "Queue.poll reports an empty queue by returning null under its contract, while remove throws NoSuchElementException.",
    "sectionAnchor": "section-7-11"
  },
  {
    "id": "java-core-7-mcq-11-which-collection-is-suitable-for-modern-single-threaded-stack-operatio",
    "question": "Which collection is suitable for modern single-threaded stack operations?",
    "options": [
      "TreeMap",
      "HashSet",
      "ArrayDeque",
      "HashMap"
    ],
    "correct": 2,
    "explanation": "ArrayDeque implements Deque and provides efficient end operations. Using the same end for push and pop produces LIFO stack behavior.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-mcq-12-what-is-the-underlying-structure-of-priorityqueue",
    "question": "What is the underlying structure of PriorityQueue?",
    "options": [
      "Binary heap",
      "Hash table",
      "Doubly linked list",
      "Red-black search tree"
    ],
    "correct": 0,
    "explanation": "PriorityQueue maintains a binary heap under its comparator or natural ordering. The root gives the next element for polling.",
    "sectionAnchor": "section-7-11"
  },
  {
    "id": "java-core-7-mcq-13-does-priorityqueue-guarantee-sorted-iterator-traversal",
    "question": "Does PriorityQueue guarantee sorted iterator traversal?",
    "options": [
      "Yes",
      "No",
      "Only for Integer",
      "Only if empty"
    ],
    "correct": 1,
    "explanation": "Its internal heap only guarantees the priority relationship required for its operations. Iterator traversal is not guaranteed to be sorted.",
    "sectionAnchor": "section-7-11"
  },
  {
    "id": "java-core-7-mcq-14-what-is-hashmap-s-default-load-factor",
    "question": "What is HashMap's default load factor?",
    "options": [
      "0.25",
      "0.5",
      "0.75",
      "1.5"
    ],
    "correct": 2,
    "explanation": "OpenJDK's default load factor is 0.75. It helps determine the threshold at which additional mappings normally trigger resizing.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-mcq-15-what-is-the-default-resize-threshold-for-an-allocated-16-bucket-hashma",
    "question": "What is the default resize threshold for an allocated 16-bucket HashMap?",
    "options": [
      "8",
      "12",
      "16",
      "24"
    ],
    "correct": 1,
    "explanation": "With 16 buckets and load factor 0.75, the ordinary threshold is 16 times 0.75, or 12. A typical insertion raising size above 12 triggers growth.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-mcq-16-which-operator-is-used-in-openjdk-hashmap-bucket-selection",
    "question": "Which operator is used in OpenJDK HashMap bucket selection?",
    "options": [
      "Bitwise AND",
      "Logical OR",
      "Multiplication only",
      "Bitwise complement only"
    ],
    "correct": 0,
    "explanation": "OpenJDK HashMap uses a spread hash and a bitwise AND with length minus one when computing the bucket index in a power-of-two table.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-mcq-17-can-unequal-objects-have-identical-hash-codes",
    "question": "Can unequal objects have identical hash codes?",
    "options": [
      "Yes",
      "No",
      "Only if null",
      "Only in TreeMap"
    ],
    "correct": 0,
    "explanation": "Unequal objects may collide and return identical hash codes. equals decides logical equality after a hash-based candidate lookup.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-mcq-18-what-is-openjdk-17-s-min-treeify-capacity",
    "question": "What is OpenJDK 17's MIN_TREEIFY_CAPACITY?",
    "options": [
      "8",
      "16",
      "32",
      "64"
    ],
    "correct": 3,
    "explanation": "In OpenJDK 17, MIN_TREEIFY_CAPACITY is 64. A densely occupied bin in a smaller table may trigger resizing instead of treeification.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-mcq-19-which-map-can-maintain-access-order",
    "question": "Which map can maintain access order?",
    "options": [
      "TreeMap",
      "LinkedHashMap",
      "Hashtable",
      "EnumMap"
    ],
    "correct": 1,
    "explanation": "LinkedHashMap supports a constructor option for access ordering. A linked ordering structure tracks entries alongside the hash lookup structure.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-mcq-20-which-map-is-appropriate-for-concurrent-shared-key-updates",
    "question": "Which map is appropriate for concurrent shared-key updates?",
    "options": [
      "Ordinary HashMap without synchronization",
      "TreeMap without synchronization",
      "ConcurrentHashMap",
      "IdentityHashMap without synchronization"
    ],
    "correct": 2,
    "explanation": "ConcurrentHashMap supports concurrent calls and suitable atomic per-key operations such as merge or compute for shared updates.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-mcq-21-which-method-can-safely-remove-the-last-returned-element-from-a-suppor",
    "question": "Which method can safely remove the last returned element from a supported iterator?",
    "options": [
      "iterator.clear()",
      "iterator.remove()",
      "iterator.delete()",
      "iterator.next()"
    ],
    "correct": 1,
    "explanation": "After next returns an element, iterator.remove can remove that element if the iterator supports the operation, allowing its traversal state to remain coordinated.",
    "sectionAnchor": "section-7-21"
  },
  {
    "id": "java-core-7-mcq-22-what-is-the-method-used-by-comparable",
    "question": "What is the method used by Comparable?",
    "options": [
      "compare()",
      "compareTo()",
      "equalsTo()",
      "sort()"
    ],
    "correct": 1,
    "explanation": "Comparable defines the natural-order method compareTo, which reports the sign of the ordering comparison.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-mcq-23-what-does-list-copyof-return",
    "question": "What does List.copyOf() return?",
    "options": [
      "An ordinary mutable list",
      "A backed mutable view",
      "An unmodifiable shallow snapshot of the element sequence",
      "A deep clone of every object"
    ],
    "correct": 2,
    "explanation": "List.copyOf returns an unmodifiable list of the supplied element references. Later structural changes to a mutable source are not reflected in the copy.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-mcq-24-does-an-unmodifiable-list-make-all-its-elements-immutable",
    "question": "Does an unmodifiable list make all its elements immutable?",
    "options": [
      "Yes",
      "No",
      "Only for records",
      "Only for ArrayList"
    ],
    "correct": 1,
    "explanation": "The list structure cannot be modified through its unmodifiable contract, but mutable element objects may still be changed through another permitted reference.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-mcq-25-which-iterator-mechanism-is-used-by-copyonwritearraylist",
    "question": "Which iterator mechanism is used by CopyOnWriteArrayList?",
    "options": [
      "Snapshot",
      "Treeification",
      "Primitive indexing only",
      "Always fail-fast"
    ],
    "correct": 0,
    "explanation": "CopyOnWriteArrayList iterators observe the array snapshot captured when they are created. Later collection updates do not alter their traversal snapshot.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-mcq-26-which-method-waits-for-an-element-from-an-empty-blockingqueue",
    "question": "Which method waits for an element from an empty BlockingQueue?",
    "options": [
      "peek()",
      "element()",
      "take()",
      "contains()"
    ],
    "correct": 2,
    "explanation": "take waits for an element if necessary and removes the head according to the queue's implementation. It can be interrupted.",
    "sectionAnchor": "section-7-11"
  },
  {
    "id": "java-core-7-mcq-27-which-collection-is-best-suited-to-sorted-key-range-queries",
    "question": "Which collection is best suited to sorted-key range queries?",
    "options": [
      "HashMap",
      "ArrayList",
      "TreeMap",
      "ArrayDeque"
    ],
    "correct": 2,
    "explanation": "TreeMap supports sorted keys and NavigableMap operations such as subMap, which allow key-range traversal in comparator order.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-mcq-28-what-happens-when-the-same-key-is-supplied-to-map-put-again",
    "question": "What happens when the same key is supplied to Map.put() again?",
    "options": [
      "A duplicate key is added",
      "Its associated value is replaced",
      "The entire map is cleared",
      "An exception is always thrown"
    ],
    "correct": 1,
    "explanation": "Putting a value under an equivalent existing key updates that mapping's associated value. The number of mappings generally does not increase.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-mcq-29-which-method-returns-a-backed-view-of-map-keys",
    "question": "Which method returns a backed view of map keys?",
    "options": [
      "keysArray()",
      "keySet()",
      "getKeys()",
      "values()"
    ],
    "correct": 1,
    "explanation": "keySet provides a backed key view. Compatible supported removals through that view alter the underlying map mappings.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-mcq-30-which-collection-generally-supports-faster-arbitrary-indexed-access",
    "question": "Which collection generally supports faster arbitrary indexed access?",
    "options": [
      "LinkedList",
      "ArrayList",
      "HashSet",
      "PriorityQueue"
    ],
    "correct": 1,
    "explanation": "ArrayList uses direct indexed backing-array access, whereas LinkedList may traverse nodes to reach a given position.",
    "sectionAnchor": "section-7-1"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "java-core-7-assignment-01-dynamic-student-list",
    "title": "Dynamic student list",
    "description": "Implement add, update, remove and search using ArrayList.",
    "difficulty": "Beginner",
    "group": "Basic collection operations 0/6"
  },
  {
    "id": "java-core-7-assignment-02-duplicate-remover",
    "title": "Duplicate remover",
    "description": "Remove duplicate integers while preserving their original order using LinkedHashSet.",
    "difficulty": "Beginner",
    "group": "Basic collection operations 0/6"
  },
  {
    "id": "java-core-7-assignment-03-word-frequency-counter",
    "title": "Word frequency counter",
    "description": "Count occurrences of words using HashMap and merge().",
    "difficulty": "Beginner",
    "group": "Basic collection operations 0/6"
  },
  {
    "id": "java-core-7-assignment-04-character-frequency-counter",
    "title": "Character frequency counter",
    "description": "Count Unicode code points in a String using a suitable Map.",
    "difficulty": "Beginner",
    "group": "Basic collection operations 0/6"
  },
  {
    "id": "java-core-7-assignment-05-sorted-unique-marks",
    "title": "Sorted unique marks",
    "description": "Store marks in TreeSet and retrieve nearest values.",
    "difficulty": "Beginner",
    "group": "Basic collection operations 0/6"
  },
  {
    "id": "java-core-7-assignment-06-student-directory",
    "title": "Student directory",
    "description": "Store student IDs and names using a Map.",
    "difficulty": "Beginner",
    "group": "Basic collection operations 0/6"
  },
  {
    "id": "java-core-7-assignment-07-custom-dynamic-array",
    "title": "Custom dynamic array",
    "description": "Implement add, get, remove, size and capacity expansion using Object[].",
    "difficulty": "Beginner",
    "group": "Data structures from scratch 0/6"
  },
  {
    "id": "java-core-7-assignment-08-doubly-linked-list",
    "title": "Doubly linked list",
    "description": "Implement linked nodes, insertion, removal and endpoint access.",
    "difficulty": "Beginner",
    "group": "Data structures from scratch 0/6"
  },
  {
    "id": "java-core-7-assignment-09-custom-stack",
    "title": "Custom stack",
    "description": "Implement push, pop and peek using a dynamic array.",
    "difficulty": "Beginner",
    "group": "Data structures from scratch 0/6"
  },
  {
    "id": "java-core-7-assignment-10-circular-queue",
    "title": "Circular queue",
    "description": "Implement enqueue, dequeue and wraparound indexing.",
    "difficulty": "Beginner",
    "group": "Data structures from scratch 0/6"
  },
  {
    "id": "java-core-7-assignment-11-binary-min-heap",
    "title": "Binary min-heap",
    "description": "Implement insertion, extraction and heap-order restoration.",
    "difficulty": "Beginner",
    "group": "Data structures from scratch 0/6"
  },
  {
    "id": "java-core-7-assignment-12-simplified-hash-table",
    "title": "Simplified hash table",
    "description": "Implement buckets, linked collision chains, put(), get() and resizing.",
    "difficulty": "Beginner",
    "group": "Data structures from scratch 0/6"
  },
  {
    "id": "java-core-7-assignment-13-custom-student-equality",
    "title": "Custom Student equality",
    "description": "Implement equals() and hashCode() using a stable logical identity.",
    "difficulty": "Beginner",
    "group": "Equality and ordering 0/6"
  },
  {
    "id": "java-core-7-assignment-14-hash-collision-laboratory",
    "title": "Hash collision laboratory",
    "description": "Create distinct keys with identical hash codes and verify successful retrieval.",
    "difficulty": "Intermediate",
    "group": "Equality and ordering 0/6"
  },
  {
    "id": "java-core-7-assignment-15-mutable-key-experiment",
    "title": "Mutable key experiment",
    "description": "Demonstrate lookup failure after mutating a key, then redesign it as immutable.",
    "difficulty": "Intermediate",
    "group": "Equality and ordering 0/6"
  },
  {
    "id": "java-core-7-assignment-16-comparable-implementation",
    "title": "Comparable implementation",
    "description": "Define natural ordering for Product objects.",
    "difficulty": "Intermediate",
    "group": "Equality and ordering 0/6"
  },
  {
    "id": "java-core-7-assignment-17-multiple-sorting-policies",
    "title": "Multiple sorting policies",
    "description": "Sort products by name, price and stock using independent comparators.",
    "difficulty": "Intermediate",
    "group": "Equality and ordering 0/6"
  },
  {
    "id": "java-core-7-assignment-18-treeset-comparator-bug",
    "title": "TreeSet comparator bug",
    "description": "Demonstrate accidental element exclusion when a comparator returns zero, then add appropriate tie-breakers.",
    "difficulty": "Intermediate",
    "group": "Equality and ordering 0/6"
  },
  {
    "id": "java-core-7-assignment-19-lru-cache",
    "title": "LRU cache",
    "description": "Implement bounded access-order caching using LinkedHashMap.",
    "difficulty": "Intermediate",
    "group": "Advanced collections 0/8"
  },
  {
    "id": "java-core-7-assignment-20-iterator-removal",
    "title": "Iterator removal",
    "description": "Safely remove odd numbers while traversing an ArrayList.",
    "difficulty": "Intermediate",
    "group": "Advanced collections 0/8"
  },
  {
    "id": "java-core-7-assignment-21-fail-fast-experiment",
    "title": "Fail-fast experiment",
    "description": "Trigger ConcurrentModificationException and repair the traversal.",
    "difficulty": "Intermediate",
    "group": "Advanced collections 0/8"
  },
  {
    "id": "java-core-7-assignment-22-unmodifiable-view-and-copy",
    "title": "Unmodifiable view and copy",
    "description": "Demonstrate the differences using a mutable backing list.",
    "difficulty": "Intermediate",
    "group": "Advanced collections 0/8"
  },
  {
    "id": "java-core-7-assignment-23-range-search",
    "title": "Range search",
    "description": "Build a product-price search with NavigableMap.",
    "difficulty": "Intermediate",
    "group": "Advanced collections 0/8"
  },
  {
    "id": "java-core-7-assignment-24-concurrent-word-counter",
    "title": "Concurrent word counter",
    "description": "Use ConcurrentHashMap.merge() with multiple worker threads.",
    "difficulty": "Intermediate",
    "group": "Advanced collections 0/8"
  },
  {
    "id": "java-core-7-assignment-25-snapshot-iterator",
    "title": "Snapshot iterator",
    "description": "Investigate CopyOnWriteArrayList behavior after modifications.",
    "difficulty": "Intermediate",
    "group": "Advanced collections 0/8"
  },
  {
    "id": "java-core-7-assignment-26-producer-consumer-queue",
    "title": "Producer-consumer queue",
    "description": "Implement a small worker system using BlockingQueue with coordinated termination.",
    "difficulty": "Intermediate",
    "group": "Advanced collections 0/8"
  },
  {
    "id": "java-core-7-assignment-27-two-sum",
    "title": "Two Sum",
    "description": "Find two values adding to a target using HashMap.",
    "difficulty": "Advanced",
    "group": "Interview and DSA problems 0/8"
  },
  {
    "id": "java-core-7-assignment-28-valid-parentheses",
    "title": "Valid parentheses",
    "description": "Validate bracket nesting using ArrayDeque as a stack.",
    "difficulty": "Advanced",
    "group": "Interview and DSA problems 0/8"
  },
  {
    "id": "java-core-7-assignment-29-first-non-repeating-character",
    "title": "First non-repeating character",
    "description": "Use insertion-order frequency tracking.",
    "difficulty": "Advanced",
    "group": "Interview and DSA problems 0/8"
  },
  {
    "id": "java-core-7-assignment-30-top-k-frequent-elements",
    "title": "Top K frequent elements",
    "description": "Combine HashMap with PriorityQueue.",
    "difficulty": "Advanced",
    "group": "Interview and DSA problems 0/8"
  },
  {
    "id": "java-core-7-assignment-31-kth-largest-element",
    "title": "Kth largest element",
    "description": "Use a bounded min-heap.",
    "difficulty": "Advanced",
    "group": "Interview and DSA problems 0/8"
  },
  {
    "id": "java-core-7-assignment-32-sliding-window-maximum",
    "title": "Sliding window maximum",
    "description": "Use a monotonic deque.",
    "difficulty": "Advanced",
    "group": "Interview and DSA problems 0/8"
  },
  {
    "id": "java-core-7-assignment-33-merge-k-sorted-lists",
    "title": "Merge K sorted lists",
    "description": "Use PriorityQueue to select the smallest next item.",
    "difficulty": "Advanced",
    "group": "Interview and DSA problems 0/8"
  },
  {
    "id": "java-core-7-assignment-34-intersection-of-arrays",
    "title": "Intersection of arrays",
    "description": "Use hash-based membership to find common values.",
    "difficulty": "Advanced",
    "group": "Interview and DSA problems 0/8"
  },
  {
    "id": "java-core-7-assignment-35-print-job-scheduling",
    "title": "Print job scheduling",
    "description": "Extend PrintJobManager with FIFO and priority-based scheduling options.",
    "difficulty": "Advanced",
    "group": "Mini-project extensions 0/5"
  },
  {
    "id": "java-core-7-assignment-36-inventory-management",
    "title": "Inventory management",
    "description": "Use maps for products, sets for unique categories and lists for transactions.",
    "difficulty": "Advanced",
    "group": "Mini-project extensions 0/5"
  },
  {
    "id": "java-core-7-assignment-37-attendance-analytics",
    "title": "Attendance analytics",
    "description": "Track unique students and aggregate attendance by student and subject.",
    "difficulty": "Advanced",
    "group": "Mini-project extensions 0/5"
  },
  {
    "id": "java-core-7-assignment-38-leaderboard-system",
    "title": "Leaderboard system",
    "description": "Maintain student rankings with explicit ordering and tie-breakers.",
    "difficulty": "Advanced",
    "group": "Mini-project extensions 0/5"
  },
  {
    "id": "java-core-7-assignment-39-file-based-job-management",
    "title": "File-based job management",
    "description": "Combine Chapter 6 file handling with persistent collection data.",
    "difficulty": "Advanced",
    "group": "Mini-project extensions 0/5"
  }
]

export const assignmentGroups: AssignmentGroup[] = [
  {
    "id": "java-core-7-group-1",
    "title": "Basic collection operations 0/6"
  },
  {
    "id": "java-core-7-group-2",
    "title": "Data structures from scratch 0/6"
  },
  {
    "id": "java-core-7-group-3",
    "title": "Equality and ordering 0/6"
  },
  {
    "id": "java-core-7-group-4",
    "title": "Advanced collections 0/8"
  },
  {
    "id": "java-core-7-group-5",
    "title": "Interview and DSA problems 0/8"
  },
  {
    "id": "java-core-7-group-6",
    "title": "Mini-project extensions 0/5"
  }
]

const assessment: Assessment = { interview, challenges, quiz, assignments, assignmentGroups, assignmentInstruction: "Answers shown for collapsed questions and output challenges are reconstructed from Java semantics because the PDF export retained prompts but omitted reveal state." }
export default assessment
