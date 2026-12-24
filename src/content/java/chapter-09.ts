import type { Chapter } from '../types'

export const javaChapter09: Chapter = {
  "id": "java-core-9",
  "subjectId": "java",
  "volumeId": "core-java",
  "path": "/library/java/core-java/multithreading-and-concurrency",
  "title": "Multithreading and Concurrency",
  "description": "Trace two threads sharing state, diagnose a race and build a print manager that coordinates concurrent work.",
  "sourceIntro": true,
  "number": 9,
  "tags": [
    "Java 17",
    "Core Java",
    "Java SE",
    "hands-on"
  ],
  "prerequisites": [
    "Review Chapter 8 and be comfortable compiling and running Java programs."
  ],
  "objectives": [
    "Explain the core multithreading and concurrency concepts and their Java 17 semantics.",
    "Trace representative examples and compare common implementation choices.",
    "Apply the concepts in the integrated project and practice exercises."
  ],
  "source": {
    "file": "ChatGPT-Structure Java Notes Plan-20261203-2107.pdf",
    "pages": [
      475,
      611
    ]
  },
  "intro": "java/core-java/chapter-09/sections/intro.mdx",
  "sections": [
    {
      "id": "java-core-9:9-1",
      "number": "9.1",
      "title": "Processes and threads",
      "anchor": "section-9-1",
      "file": "java/core-java/chapter-09/sections/9-1.mdx",
      "pages": [
        481,
        482
      ]
    },
    {
      "id": "java-core-9:9-2",
      "number": "9.2",
      "title": "Concurrency vs parallelism",
      "anchor": "section-9-2",
      "file": "java/core-java/chapter-09/sections/9-2.mdx",
      "pages": [
        483,
        484
      ]
    },
    {
      "id": "java-core-9:9-3",
      "number": "9.3",
      "title": "Creating threads in Java",
      "anchor": "section-9-3",
      "file": "java/core-java/chapter-09/sections/9-3.mdx",
      "pages": [
        485,
        487
      ]
    },
    {
      "id": "java-core-9:9-4",
      "number": "9.4",
      "title": "Thread lifecycle and scheduling",
      "anchor": "section-9-4",
      "file": "java/core-java/chapter-09/sections/9-4.mdx",
      "pages": [
        488,
        492
      ]
    },
    {
      "id": "java-core-9:9-5",
      "number": "9.5",
      "title": "Important Thread methods",
      "anchor": "section-9-5",
      "file": "java/core-java/chapter-09/sections/9-5.mdx",
      "pages": [
        493,
        496
      ]
    },
    {
      "id": "java-core-9:9-6",
      "number": "9.6",
      "title": "Race conditions and critical sections",
      "anchor": "section-9-6",
      "file": "java/core-java/chapter-09/sections/9-6.mdx",
      "pages": [
        497,
        500
      ]
    },
    {
      "id": "java-core-9:9-7",
      "number": "9.7",
      "title": "Synchronization and intrinsic locks",
      "anchor": "section-9-7",
      "file": "java/core-java/chapter-09/sections/9-7.mdx",
      "pages": [
        501,
        504
      ]
    },
    {
      "id": "java-core-9:9-8",
      "number": "9.8",
      "title": "Deadlock, livelock and starvation",
      "anchor": "section-9-8",
      "file": "java/core-java/chapter-09/sections/9-8.mdx",
      "pages": [
        505,
        507
      ]
    },
    {
      "id": "java-core-9:9-9",
      "number": "9.9",
      "title": "Java Memory Model — JMM",
      "anchor": "section-9-9",
      "file": "java/core-java/chapter-09/sections/9-9.mdx",
      "pages": [
        508,
        512
      ]
    },
    {
      "id": "java-core-9:9-10",
      "number": "9.10",
      "title": "volatile and atomic variables",
      "anchor": "section-9-10",
      "file": "java/core-java/chapter-09/sections/9-10.mdx",
      "pages": [
        513,
        517
      ]
    },
    {
      "id": "java-core-9:9-11",
      "number": "9.11",
      "title": "ReentrantLock and explicit locking",
      "anchor": "section-9-11",
      "file": "java/core-java/chapter-09/sections/9-11.mdx",
      "pages": [
        518,
        520
      ]
    },
    {
      "id": "java-core-9:9-12",
      "number": "9.12",
      "title": "wait(), notify() and notifyAll()",
      "anchor": "section-9-12",
      "file": "java/core-java/chapter-09/sections/9-12.mdx",
      "pages": [
        521,
        523
      ]
    },
    {
      "id": "java-core-9:9-13",
      "number": "9.13",
      "title": "Producer-consumer problem",
      "anchor": "section-9-13",
      "file": "java/core-java/chapter-09/sections/9-13.mdx",
      "pages": [
        524,
        526
      ]
    },
    {
      "id": "java-core-9:9-14",
      "number": "9.14",
      "title": "Advanced thread coordination utilities",
      "anchor": "section-9-14",
      "file": "java/core-java/chapter-09/sections/9-14.mdx",
      "pages": [
        527,
        529
      ]
    },
    {
      "id": "java-core-9:9-15",
      "number": "9.15",
      "title": "ThreadLocal — separate state for each thread",
      "anchor": "section-9-15",
      "file": "java/core-java/chapter-09/sections/9-15.mdx",
      "pages": [
        530,
        531
      ]
    },
    {
      "id": "java-core-9:9-16",
      "number": "9.16",
      "title": "Executor framework",
      "anchor": "section-9-16",
      "file": "java/core-java/chapter-09/sections/9-16.mdx",
      "pages": [
        532,
        535
      ]
    },
    {
      "id": "java-core-9:9-17",
      "number": "9.17",
      "title": "Thread pools and ThreadPoolExecutor",
      "anchor": "section-9-17",
      "file": "java/core-java/chapter-09/sections/9-17.mdx",
      "pages": [
        536,
        542
      ]
    },
    {
      "id": "java-core-9:9-18",
      "number": "9.18",
      "title": "Callable and Future",
      "anchor": "section-9-18",
      "file": "java/core-java/chapter-09/sections/9-18.mdx",
      "pages": [
        543,
        545
      ]
    },
    {
      "id": "java-core-9:9-19",
      "number": "9.19",
      "title": "CompletableFuture — asynchronous programming",
      "anchor": "section-9-19",
      "file": "java/core-java/chapter-09/sections/9-19.mdx",
      "pages": [
        546,
        552
      ]
    },
    {
      "id": "java-core-9:9-20",
      "number": "9.20",
      "title": "Fork/Join framework",
      "anchor": "section-9-20",
      "file": "java/core-java/chapter-09/sections/9-20.mdx",
      "pages": [
        553,
        555
      ]
    },
    {
      "id": "java-core-9:9-21",
      "number": "9.21",
      "title": "Concurrent collections",
      "anchor": "section-9-21",
      "file": "java/core-java/chapter-09/sections/9-21.mdx",
      "pages": [
        556,
        558
      ]
    },
    {
      "id": "java-core-9:9-22",
      "number": "9.22",
      "title": "Thread-safety design and backend applications",
      "anchor": "section-9-22",
      "file": "java/core-java/chapter-09/sections/9-22.mdx",
      "pages": [
        559,
        562
      ]
    },
    {
      "id": "java-core-9:9-23",
      "number": "9.23",
      "title": "Diagnostics, testing and performance",
      "anchor": "section-9-23",
      "file": "java/core-java/chapter-09/sections/9-23.mdx",
      "pages": [
        563,
        565
      ]
    },
    {
      "id": "java-core-9:9-24",
      "number": "9.24",
      "title": "Virtual threads — Java 21 extension",
      "anchor": "section-9-24",
      "file": "java/core-java/chapter-09/sections/9-24.mdx",
      "pages": [
        566,
        571
      ]
    },
    {
      "id": "java-core-9:9-25",
      "number": "9.25",
      "title": "Integrated mini-project — ConcurrentPrintManager",
      "anchor": "section-9-25",
      "file": "java/core-java/chapter-09/sections/9-25.mdx",
      "pages": [
        572,
        579
      ]
    },
    {
      "id": "java-core-9:9-26",
      "number": "9.26",
      "title": "Chapter revision and interview preparation",
      "anchor": "section-9-26",
      "file": "java/core-java/chapter-09/sections/9-26.mdx",
      "pages": [
        580,
        587
      ]
    },
    {
      "id": "java-core-9:9-27",
      "number": "9.27",
      "title": "Predict-the-output challenges and MCQs",
      "anchor": "section-9-27",
      "file": "java/core-java/chapter-09/sections/9-27.mdx",
      "pages": [
        588,
        604
      ]
    },
    {
      "id": "java-core-9:9-28",
      "number": "9.28",
      "title": "Practical coding assignments",
      "anchor": "section-9-28",
      "file": "java/core-java/chapter-09/sections/9-28.mdx",
      "pages": [
        605,
        611
      ]
    }
  ],
  "relatedChapters": [
    {
      "volumeId": "core-java",
      "number": 4,
      "title": "Memory Management and Class Structure"
    },
    {
      "volumeId": "core-java",
      "number": 5,
      "title": "Strings, Wrappers and Generics"
    },
    {
      "volumeId": "core-java",
      "number": 6,
      "title": "Exception Handling and File Handling"
    },
    {
      "volumeId": "core-java",
      "number": 7,
      "title": "Collections Framework"
    },
    {
      "volumeId": "core-java",
      "number": 8,
      "title": "Java 8 and Modern Java Features"
    }
  ],
  "revision": "java/core-java/chapter-09/revision.mdx",
  "practice": "java/core-java/chapter-09/practice.mdx",
  "challenges": "java/core-java/chapter-09/challenges.mdx",
  "simulationSet": "java-core-next",
  "modes": [
    "notes",
    "revision",
    "practice"
  ],
  "status": "available"
}
