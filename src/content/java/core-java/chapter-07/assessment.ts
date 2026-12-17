import type { Assessment, Assignment, AssignmentGroup } from '../../../types'

export const interview = [
  {
    "id": "java-core-7-interview-01-what-is-the-java-collections-framework",
    "question": "What is the Java Collections Framework?",
    "answer": "The Collections Framework provides collection interfaces, implementations and algorithms for groups of objects; Map is included in the framework but is separate from Collection.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-02-what-is-the-difference-between-collection-and-collections",
    "question": "What is the difference between Collection and Collections?",
    "answer": "Collection is the root interface for many groups of elements. Collections is a utility class with static algorithms and wrappers.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-03-does-map-extend-collection",
    "question": "Does Map extend Collection?",
    "answer": "No. Map models key-value mappings and is part of the Collections Framework, but it does not extend Collection<E>.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-04-why-cannot-arraylist-int-be-used-in-java-17",
    "question": "Why cannot ArrayList<int> be used in Java 17?",
    "answer": "ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-05-what-is-the-difference-between-an-array-and-arraylist",
    "question": "What is the difference between an array and ArrayList?",
    "answer": "ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-06-what-is-the-difference-between-arraylist-size-and-capacity",
    "question": "What is the difference between ArrayList size and capacity?",
    "answer": "ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-07-what-is-the-default-capacity-of-arraylist",
    "question": "What is the default capacity of ArrayList?",
    "answer": "ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-08-how-does-arraylist-grow-internally",
    "question": "How does ArrayList grow internally?",
    "answer": "ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-09-why-is-arraylist-append-amortized-o-1",
    "question": "Why is ArrayList append amortized O(1)?",
    "answer": "ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-10-why-is-arraylist-indexed-access-o-1",
    "question": "Why is ArrayList indexed access O(1)?",
    "answer": "ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-11-how-does-linkedlist-work-internally",
    "question": "How does LinkedList work internally?",
    "answer": "LinkedList stores linked nodes; finding an index takes linear traversal even though insertion at a known node is constant time.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-12-is-linkedlist-insertion-always-o-1",
    "question": "Is LinkedList insertion always O(1)?",
    "answer": "LinkedList stores linked nodes; finding an index takes linear traversal even though insertion at a known node is constant time.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-13-why-is-repeated-get-i-inefficient-on-linkedlist",
    "question": "Why is repeated get(i) inefficient on LinkedList?",
    "answer": "LinkedList stores linked nodes; finding an index takes linear traversal even though insertion at a known node is constant time.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-14-what-is-the-difference-between-arraylist-and-vector",
    "question": "What is the difference between ArrayList and Vector?",
    "answer": "ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-15-why-prefer-arraydeque-to-stack",
    "question": "Why prefer ArrayDeque to Stack?",
    "answer": "Queue offers FIFO operations; ArrayDeque is a resizable double-ended queue and avoids linked-node overhead.",
    "sectionAnchor": "section-7-12"
  },
  {
    "id": "java-core-7-interview-16-how-does-hashset-prevent-duplicates",
    "question": "How does HashSet prevent duplicates?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-8"
  },
  {
    "id": "java-core-7-interview-17-does-hashset-preserve-insertion-order",
    "question": "Does HashSet preserve insertion order?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-8"
  },
  {
    "id": "java-core-7-interview-18-how-does-treeset-maintain-sorted-elements",
    "question": "How does TreeSet maintain sorted elements?",
    "answer": "TreeSet and TreeMap maintain comparator order using a balanced search tree and support logarithmic navigation.",
    "sectionAnchor": "section-7-8"
  },
  {
    "id": "java-core-7-interview-19-what-happens-when-a-treeset-comparator-returns-zero",
    "question": "What happens when a TreeSet comparator returns zero?",
    "answer": "TreeSet and TreeMap maintain comparator order using a balanced search tree and support logarithmic navigation.",
    "sectionAnchor": "section-7-8"
  },
  {
    "id": "java-core-7-interview-20-what-is-a-red-black-tree",
    "question": "What is a red-black tree?",
    "answer": "TreeSet and TreeMap maintain comparator order using a balanced search tree and support logarithmic navigation.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-21-what-is-the-difference-between-queue-and-deque",
    "question": "What is the difference between Queue and Deque?",
    "answer": "Queue offers FIFO operations; ArrayDeque is a resizable double-ended queue and avoids linked-node overhead.",
    "sectionAnchor": "section-7-11"
  },
  {
    "id": "java-core-7-interview-22-what-is-the-difference-between-poll-and-remove",
    "question": "What is the difference between poll() and remove()?",
    "answer": "Queue.poll returns null when empty; Queue.remove throws NoSuchElementException when empty.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-23-can-arraydeque-store-null",
    "question": "Can ArrayDeque store null?",
    "answer": "Queue offers FIFO operations; ArrayDeque is a resizable double-ended queue and avoids linked-node overhead.",
    "sectionAnchor": "section-7-12"
  },
  {
    "id": "java-core-7-interview-24-how-does-arraydeque-work-internally",
    "question": "How does ArrayDeque work internally?",
    "answer": "Queue offers FIFO operations; ArrayDeque is a resizable double-ended queue and avoids linked-node overhead.",
    "sectionAnchor": "section-7-12"
  },
  {
    "id": "java-core-7-interview-25-how-does-priorityqueue-work-internally",
    "question": "How does PriorityQueue work internally?",
    "answer": "PriorityQueue exposes its least element by natural order or comparator; its iterator is not sorted.",
    "sectionAnchor": "section-7-11"
  },
  {
    "id": "java-core-7-interview-26-is-priorityqueue-iteration-sorted",
    "question": "Is PriorityQueue iteration sorted?",
    "answer": "PriorityQueue exposes its least element by natural order or comparator; its iterator is not sorted.",
    "sectionAnchor": "section-7-11"
  },
  {
    "id": "java-core-7-interview-27-how-can-you-create-a-max-priority-queue-for-integers",
    "question": "How can you create a max-priority queue for integers?",
    "answer": "Queue offers FIFO operations; ArrayDeque is a resizable double-ended queue and avoids linked-node overhead.",
    "sectionAnchor": "section-7-11"
  },
  {
    "id": "java-core-7-interview-28-how-does-hashmap-calculate-the-bucket-index",
    "question": "How does HashMap calculate the bucket index?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-29-what-is-hashmap-s-default-capacity-and-load-factor",
    "question": "What is HashMap's default capacity and load factor?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-30-when-does-an-ordinary-default-hashmap-resize-from-16-to-32",
    "question": "When does an ordinary default HashMap resize from 16 to 32?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-31-what-is-a-hash-collision",
    "question": "What is a hash collision?",
    "answer": "A hash collision occurs when distinct keys map to the same table bucket. The map then uses equality checks and its bucket structure to distinguish them.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-32-how-does-hashmap-handle-collisions",
    "question": "How does HashMap handle collisions?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-33-what-are-the-hashmap-treeification-constants",
    "question": "What are the HashMap treeification constants?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-34-does-a-bucket-always-become-a-tree-immediately-when-it-reaches-eight-n",
    "question": "Does a bucket always become a tree immediately when it reaches eight nodes?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-35-does-equal-hashcode-mean-equal-objects",
    "question": "Does equal hashCode mean equal objects?",
    "answer": "The equals/hashCode contract requires stable equality-relevant state while a key is stored in a hash collection.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-36-must-equal-objects-have-equal-hash-codes",
    "question": "Must equal objects have equal hash codes?",
    "answer": "Yes. If a.equals(b) is true, the contract requires a.hashCode() == b.hashCode(); the converse is not required.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-37-why-are-immutable-keys-useful-in-hashmap",
    "question": "Why are immutable keys useful in HashMap?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-38-can-hashmap-contain-null",
    "question": "Can HashMap contain null?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-39-what-happens-when-a-duplicate-key-is-inserted-into-hashmap",
    "question": "What happens when a duplicate key is inserted into HashMap?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-40-what-is-linkedhashmap",
    "question": "What is LinkedHashMap?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-41-what-is-an-lru-cache",
    "question": "What is an LRU cache?",
    "answer": "An access-order LinkedHashMap moves recently accessed entries and can evict the eldest entry.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-42-how-does-treemap-differ-from-hashmap",
    "question": "How does TreeMap differ from HashMap?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-43-how-does-concurrenthashmap-differ-from-hashtable",
    "question": "How does ConcurrentHashMap differ from Hashtable?",
    "answer": "HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
    "sectionAnchor": "section-7-14"
  },
  {
    "id": "java-core-7-interview-44-what-is-concurrentmodificationexception",
    "question": "What is ConcurrentModificationException?",
    "answer": "Fail-fast iterators best-effort detect structural changes; use Iterator.remove or a suitable concurrent collection.",
    "sectionAnchor": "section-7-19"
  },
  {
    "id": "java-core-7-interview-45-can-concurrentmodificationexception-occur-in-one-thread",
    "question": "Can ConcurrentModificationException occur in one thread?",
    "answer": "Fail-fast iterators best-effort detect structural changes; use Iterator.remove or a suitable concurrent collection.",
    "sectionAnchor": "section-7-19"
  },
  {
    "id": "java-core-7-interview-46-how-can-you-safely-remove-elements-while-iterating",
    "question": "How can you safely remove elements while iterating?",
    "answer": "Use the iterator’s own remove() after next(), or collect removals separately. Structural mutation through the collection during iteration can invalidate a fail-fast iterator.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-interview-47-what-is-the-difference-between-iterator-and-listiterator",
    "question": "What is the difference between Iterator and ListIterator?",
    "answer": "Fail-fast iterators best-effort detect structural changes; use Iterator.remove or a suitable concurrent collection.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-48-what-is-the-difference-between-comparable-and-comparator",
    "question": "What is the difference between Comparable and Comparator?",
    "answer": "Comparable defines natural order in a type; Comparator supplies external ordering strategies.",
    "sectionAnchor": "section-7-22"
  },
  {
    "id": "java-core-7-interview-49-why-should-a-comparator-avoid-integer-subtraction",
    "question": "Why should a comparator avoid integer subtraction?",
    "answer": "Comparable defines natural order in a type; Comparator supplies external ordering strategies.",
    "sectionAnchor": "section-7-22"
  },
  {
    "id": "java-core-7-interview-50-what-is-the-difference-between-arrays-aslist-and-arraylist",
    "question": "What is the difference between Arrays.asList() and ArrayList?",
    "answer": "ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-51-what-is-the-difference-between-unmodifiablelist-and-list-copyof",
    "question": "What is the difference between unmodifiableList() and List.copyOf()?",
    "answer": "An unmodifiable view rejects writes through that reference but still reflects backing changes; a copy is independent.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-52-are-list-of-elements-deeply-immutable",
    "question": "Are List.of() elements deeply immutable?",
    "answer": "No. List.of creates an unmodifiable list structure, but mutable objects stored as elements can still change.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-53-how-does-copyonwritearraylist-iteration-work",
    "question": "How does CopyOnWriteArrayList iteration work?",
    "answer": "ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-interview-54-what-is-a-weakly-consistent-iterator",
    "question": "What is a weakly consistent iterator?",
    "answer": "Fail-fast iterators best-effort detect structural changes; use Iterator.remove or a suitable concurrent collection.",
    "sectionAnchor": "section-7-21"
  },
  {
    "id": "java-core-7-interview-55-what-is-a-blockingqueue",
    "question": "What is a BlockingQueue?",
    "answer": "Queue offers FIFO operations; ArrayDeque is a resizable double-ended queue and avoids linked-node overhead.",
    "sectionAnchor": "section-7-11"
  }
]

export const challenges = [
  {
    "id": "java-core-7-challenge-01-arraylist-capacity",
    "title": "ArrayList capacity",
    "code": "List<Integer> list = new ArrayList<>(10);\nSystem.out.println(list.size());",
    "output": "0",
    "explanation": "The logical size is zero. Capacity is ten in this OpenJDK-style construction, but capacity is not exposed by the List API.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-challenge-02-remove-by-index",
    "title": "Remove by index",
    "code": "List<Integer> a = new ArrayList<>(List.of(10,20,30));\na.remove(1);\nSystem.out.println(a);",
    "output": "[10, 30]",
    "explanation": "remove(1) selects the overload that removes the element at index 1.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-challenge-03-remove-by-value",
    "title": "Remove by value",
    "code": "List<Integer> a = new ArrayList<>(List.of(10,20,30));\na.remove(Integer.valueOf(20));\nSystem.out.println(a);",
    "output": "[10, 30]",
    "explanation": "Integer.valueOf(20) selects remove(Object), so the matching value is removed.",
    "sectionAnchor": "section-7-1"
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
    "sectionAnchor": "section-7-8"
  },
  {
    "id": "java-core-7-challenge-07-treeset-sorting",
    "title": "TreeSet sorting",
    "code": "Set<Integer> s = new TreeSet<>(List.of(30,10,20,10));\nSystem.out.println(s);",
    "output": "[10, 20, 30]",
    "explanation": "TreeSet stores distinct values in natural sorted order.",
    "sectionAnchor": "section-7-8"
  },
  {
    "id": "java-core-7-challenge-08-treeset-comparator-equivalence",
    "title": "TreeSet comparator equivalence",
    "code": "Set<String> s = new TreeSet<>(Comparator.comparingInt(String::length));\ns.add(\"Java\");\ns.add(\"Core\");\nSystem.out.println(s.size());",
    "output": "1",
    "explanation": "The comparator returns zero for both four-character strings, so they occupy one TreeSet equivalence class.",
    "sectionAnchor": "section-7-8"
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
    "sectionAnchor": "section-7-11"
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
    "sectionAnchor": "section-7-14"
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
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-challenge-17-fixed-size-list",
    "title": "Fixed-size list",
    "code": "List<String> a = Arrays.asList(\"A\",\"B\");\na.add(\"C\");",
    "output": "UnsupportedOperationException",
    "explanation": "Arrays.asList supports element replacement but not structural growth.",
    "sectionAnchor": "section-7-4"
  },
  {
    "id": "java-core-7-challenge-18-unmodifiable-view",
    "title": "Unmodifiable view",
    "code": "List<Integer> a = new ArrayList<>(List.of(1));\nList<Integer> b = Collections.unmodifiableList(a);\na.add(2);\nSystem.out.println(b);",
    "output": "[1, 2]",
    "explanation": "The wrapper rejects writes through the view but reflects changes made to the backing list.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-challenge-19-unmodifiable-snapshot",
    "title": "Unmodifiable snapshot",
    "code": "List<Integer> a = new ArrayList<>(List.of(1));\nList<Integer> b = List.copyOf(a);\na.add(2);\nSystem.out.println(b);",
    "output": "[1]",
    "explanation": "List.copyOf creates an unmodifiable shallow snapshot of the source element sequence.",
    "sectionAnchor": "section-7-1"
  },
  {
    "id": "java-core-7-challenge-20-binary-search",
    "title": "Binary search",
    "code": "List<Integer> a = List.of(10,20,30,40);",
    "output": "2",
    "explanation": "30 is present at index 2 in the sorted list.",
    "sectionAnchor": "section-7-1"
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
    "explanation": "Reconstructed answer: Map. Choose the collection by its contract and implementation. Explain ordering, duplicate handling, equality and the relevant average or worst-case complexity.",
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
    "explanation": "Reconstructed answer: Resizable reference array. ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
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
    "explanation": "Reconstructed answer: O(1). ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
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
    "explanation": "Reconstructed answer: O(n). LinkedList stores linked nodes; finding an index takes linear traversal even though insertion at a known node is constant time.",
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
    "explanation": "Reconstructed answer: Stack. Choose the collection by its contract and implementation. Explain ordering, duplicate handling, equality and the relevant average or worst-case complexity.",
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
    "explanation": "Reconstructed answer: Set. Choose the collection by its contract and implementation. Explain ordering, duplicate handling, equality and the relevant average or worst-case complexity.",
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
    "explanation": "Reconstructed answer: HashMap. HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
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
    "explanation": "Reconstructed answer: LinkedHashSet. Set rejects duplicates according to its equality or comparator equivalence rules.",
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
    "explanation": "Reconstructed answer: Red-black tree. TreeSet and TreeMap maintain comparator order using a balanced search tree and support logarithmic navigation.",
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
    "explanation": "Reconstructed answer: null. Queue offers FIFO operations; ArrayDeque is a resizable double-ended queue and avoids linked-node overhead.",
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
    "explanation": "Reconstructed answer: ArrayDeque. Choose the collection by its contract and implementation. Explain ordering, duplicate handling, equality and the relevant average or worst-case complexity.",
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
    "explanation": "Reconstructed answer: Binary heap. PriorityQueue exposes its least element by natural order or comparator; its iterator is not sorted.",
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
    "explanation": "Reconstructed answer: No. PriorityQueue exposes its least element by natural order or comparator; its iterator is not sorted.",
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
    "explanation": "Reconstructed answer: 0.75. HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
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
    "explanation": "Reconstructed answer: 12. HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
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
    "explanation": "Reconstructed answer: Bitwise AND. HashMap and HashSet use hashCode to choose a bucket and equals to resolve key equality; equal keys must have equal hashes.",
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
    "explanation": "Reconstructed answer: Yes. Yes. If a.equals(b) is true, the contract requires a.hashCode() == b.hashCode(); the converse is not required.",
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
    "explanation": "Reconstructed answer: 64. Choose the collection by its contract and implementation. Explain ordering, duplicate handling, equality and the relevant average or worst-case complexity.",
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
    "explanation": "Reconstructed answer: LinkedHashMap. Choose the collection by its contract and implementation. Explain ordering, duplicate handling, equality and the relevant average or worst-case complexity.",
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
    "explanation": "Reconstructed answer: ConcurrentHashMap. Choose the collection by its contract and implementation. Explain ordering, duplicate handling, equality and the relevant average or worst-case complexity.",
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
    "explanation": "Reconstructed answer: iterator.remove(). Use the iterator’s own remove() after next(), or collect removals separately. Structural mutation through the collection during iteration can invalidate a fail-fast iterator.",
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
    "explanation": "Reconstructed answer: compareTo(). Comparable defines natural order in a type; Comparator supplies external ordering strategies.",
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
    "explanation": "Reconstructed answer: An unmodifiable shallow snapshot of the element sequence. Choose the collection by its contract and implementation. Explain ordering, duplicate handling, equality and the relevant average or worst-case complexity.",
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
    "explanation": "Reconstructed answer: No. An unmodifiable view rejects writes through that reference but still reflects backing changes; a copy is independent.",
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
    "explanation": "Reconstructed answer: Snapshot. ArrayList uses a growable array; indexed reads are constant time, while middle insertion/removal shifts references.",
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
    "explanation": "Reconstructed answer: take(). Queue offers FIFO operations; ArrayDeque is a resizable double-ended queue and avoids linked-node overhead.",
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
    "explanation": "Reconstructed answer: TreeMap. Comparable defines natural order in a type; Comparator supplies external ordering strategies.",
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
    "explanation": "Reconstructed answer: Its associated value is replaced. Choose the collection by its contract and implementation. Explain ordering, duplicate handling, equality and the relevant average or worst-case complexity.",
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
    "explanation": "Reconstructed answer: keySet(). An unmodifiable view rejects writes through that reference but still reflects backing changes; a copy is independent.",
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
    "explanation": "Reconstructed answer: ArrayList. Choose the collection by its contract and implementation. Explain ordering, duplicate handling, equality and the relevant average or worst-case complexity.",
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
