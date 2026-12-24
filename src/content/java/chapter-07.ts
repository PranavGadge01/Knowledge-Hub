import type { Chapter } from '../types'

export const javaChapter07: Chapter = {
  "id": "java-core-7",
  "subjectId": "java",
  "volumeId": "core-java",
  "path": "/library/java/core-java/collections-framework",
  "title": "Collections Framework",
  "description": "Choose a collection by the operations it needs to support. Follow a print job through a queue and look up its status by ID.",
  "sourceIntro": true,
  "number": 7,
  "tags": [
    "Java 17",
    "Core Java",
    "Java SE",
    "hands-on"
  ],
  "prerequisites": [
    "Review Chapter 6 and be comfortable compiling and running Java programs."
  ],
  "objectives": [
    "Explain the core collections framework concepts and their Java 17 semantics.",
    "Trace representative examples and compare common implementation choices.",
    "Apply the concepts in the integrated project and practice exercises."
  ],
  "source": {
    "file": "ChatGPT-Structure Java Notes Plan-20261203-2107.pdf",
    "pages": [
      147,
      304
    ]
  },
  "intro": "java/core-java/chapter-07/sections/intro.mdx",
  "sections": [
    {
      "id": "java-core-7:7-1",
      "number": "7.1",
      "title": "Why do we need collections?",
      "anchor": "section-7-1",
      "file": "java/core-java/chapter-07/sections/7-1.mdx",
      "pages": [
        151,
        153
      ]
    },
    {
      "id": "java-core-7:7-2",
      "number": "7.2",
      "title": "Collections Framework hierarchy",
      "anchor": "section-7-2",
      "file": "java/core-java/chapter-07/sections/7-2.mdx",
      "pages": [
        154,
        157
      ]
    },
    {
      "id": "java-core-7:7-3",
      "number": "7.3",
      "title": "Common collection operations",
      "anchor": "section-7-3",
      "file": "java/core-java/chapter-07/sections/7-3.mdx",
      "pages": [
        158,
        159
      ]
    },
    {
      "id": "java-core-7:7-4",
      "number": "7.4",
      "title": "List in Java",
      "anchor": "section-7-4",
      "file": "java/core-java/chapter-07/sections/7-4.mdx",
      "pages": [
        160,
        161
      ]
    },
    {
      "id": "java-core-7:7-5",
      "number": "7.5",
      "title": "ArrayList — complete internal working",
      "anchor": "section-7-5",
      "file": "java/core-java/chapter-07/sections/7-5.mdx",
      "pages": [
        162,
        168
      ]
    },
    {
      "id": "java-core-7:7-6",
      "number": "7.6",
      "title": "LinkedList — internal working",
      "anchor": "section-7-6",
      "file": "java/core-java/chapter-07/sections/7-6.mdx",
      "pages": [
        169,
        172
      ]
    },
    {
      "id": "java-core-7:7-7",
      "number": "7.7",
      "title": "Vector and Stack",
      "anchor": "section-7-7",
      "file": "java/core-java/chapter-07/sections/7-7.mdx",
      "pages": [
        173,
        175
      ]
    },
    {
      "id": "java-core-7:7-8",
      "number": "7.8",
      "title": "Set and HashSet",
      "anchor": "section-7-8",
      "file": "java/core-java/chapter-07/sections/7-8.mdx",
      "pages": [
        176,
        180
      ]
    },
    {
      "id": "java-core-7:7-9",
      "number": "7.9",
      "title": "LinkedHashSet",
      "anchor": "section-7-9",
      "file": "java/core-java/chapter-07/sections/7-9.mdx",
      "pages": [
        181,
        182
      ]
    },
    {
      "id": "java-core-7:7-10",
      "number": "7.10",
      "title": "TreeSet and red-black trees",
      "anchor": "section-7-10",
      "file": "java/core-java/chapter-07/sections/7-10.mdx",
      "pages": [
        183,
        187
      ]
    },
    {
      "id": "java-core-7:7-11",
      "number": "7.11",
      "title": "Queue interface",
      "anchor": "section-7-11",
      "file": "java/core-java/chapter-07/sections/7-11.mdx",
      "pages": [
        188,
        189
      ]
    },
    {
      "id": "java-core-7:7-12",
      "number": "7.12",
      "title": "ArrayDeque — double-ended queue",
      "anchor": "section-7-12",
      "file": "java/core-java/chapter-07/sections/7-12.mdx",
      "pages": [
        190,
        193
      ]
    },
    {
      "id": "java-core-7:7-13",
      "number": "7.13",
      "title": "PriorityQueue — binary heap internals",
      "anchor": "section-7-13",
      "file": "java/core-java/chapter-07/sections/7-13.mdx",
      "pages": [
        194,
        199
      ]
    },
    {
      "id": "java-core-7:7-14",
      "number": "7.14",
      "title": "Map in Java",
      "anchor": "section-7-14",
      "file": "java/core-java/chapter-07/sections/7-14.mdx",
      "pages": [
        200,
        204
      ]
    },
    {
      "id": "java-core-7:7-15",
      "number": "7.15",
      "title": "HashMap — complete internal working",
      "anchor": "section-7-15",
      "file": "java/core-java/chapter-07/sections/7-15.mdx",
      "pages": [
        205,
        215
      ]
    },
    {
      "id": "java-core-7:7-16",
      "number": "7.16",
      "title": "equals() and hashCode() contract",
      "anchor": "section-7-16",
      "file": "java/core-java/chapter-07/sections/7-16.mdx",
      "pages": [
        216,
        222
      ]
    },
    {
      "id": "java-core-7:7-17",
      "number": "7.17",
      "title": "LinkedHashMap and LRU cache",
      "anchor": "section-7-17",
      "file": "java/core-java/chapter-07/sections/7-17.mdx",
      "pages": [
        223,
        226
      ]
    },
    {
      "id": "java-core-7:7-18",
      "number": "7.18",
      "title": "TreeMap",
      "anchor": "section-7-18",
      "file": "java/core-java/chapter-07/sections/7-18.mdx",
      "pages": [
        227,
        229
      ]
    },
    {
      "id": "java-core-7:7-19",
      "number": "7.19",
      "title": "Hashtable and ConcurrentHashMap",
      "anchor": "section-7-19",
      "file": "java/core-java/chapter-07/sections/7-19.mdx",
      "pages": [
        230,
        232
      ]
    },
    {
      "id": "java-core-7:7-20",
      "number": "7.20",
      "title": "Specialized maps",
      "anchor": "section-7-20",
      "file": "java/core-java/chapter-07/sections/7-20.mdx",
      "pages": [
        233,
        234
      ]
    },
    {
      "id": "java-core-7:7-21",
      "number": "7.21",
      "title": "Iterator, ListIterator and fail-fast behavior",
      "anchor": "section-7-21",
      "file": "java/core-java/chapter-07/sections/7-21.mdx",
      "pages": [
        235,
        241
      ]
    },
    {
      "id": "java-core-7:7-22",
      "number": "7.22",
      "title": "Comparable and Comparator",
      "anchor": "section-7-22",
      "file": "java/core-java/chapter-07/sections/7-22.mdx",
      "pages": [
        242,
        247
      ]
    },
    {
      "id": "java-core-7:7-23",
      "number": "7.23",
      "title": "Collections utility methods",
      "anchor": "section-7-23",
      "file": "java/core-java/chapter-07/sections/7-23.mdx",
      "pages": [
        248,
        251
      ]
    },
    {
      "id": "java-core-7:7-24",
      "number": "7.24",
      "title": "Immutable, unmodifiable and fixed-size collections",
      "anchor": "section-7-24",
      "file": "java/core-java/chapter-07/sections/7-24.mdx",
      "pages": [
        252,
        256
      ]
    },
    {
      "id": "java-core-7:7-25",
      "number": "7.25",
      "title": "Thread safety and concurrent collections",
      "anchor": "section-7-25",
      "file": "java/core-java/chapter-07/sections/7-25.mdx",
      "pages": [
        257,
        262
      ]
    },
    {
      "id": "java-core-7:7-26",
      "number": "7.26",
      "title": "Time complexity and collection selection",
      "anchor": "section-7-26",
      "file": "java/core-java/chapter-07/sections/7-26.mdx",
      "pages": [
        263,
        267
      ]
    },
    {
      "id": "java-core-7:7-27",
      "number": "7.27",
      "title": "Integrated mini-project — PrintJobManager",
      "anchor": "section-7-27",
      "file": "java/core-java/chapter-07/sections/7-27.mdx",
      "pages": [
        268,
        277
      ]
    },
    {
      "id": "java-core-7:7-28",
      "number": "7.28",
      "title": "Chapter revision and interview preparation",
      "anchor": "section-7-28",
      "file": "java/core-java/chapter-07/sections/7-28.mdx",
      "pages": [
        278,
        283
      ]
    },
    {
      "id": "java-core-7:7-29",
      "number": "7.29",
      "title": "Predict-the-output challenges and MCQs",
      "anchor": "section-7-29",
      "file": "java/core-java/chapter-07/sections/7-29.mdx",
      "pages": [
        284,
        296
      ]
    },
    {
      "id": "java-core-7:7-30",
      "number": "7.30",
      "title": "Practical coding assignments",
      "anchor": "section-7-30",
      "file": "java/core-java/chapter-07/sections/7-30.mdx",
      "pages": [
        297,
        304
      ]
    }
  ],
  "relatedChapters": [
    {
      "volumeId": "core-java",
      "number": 3,
      "title": "Object-Oriented Programming in Java"
    },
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
      "number": 8,
      "title": "Java 8 and Modern Java Features"
    },
    {
      "volumeId": "core-java",
      "number": 9,
      "title": "Multithreading and Concurrency"
    }
  ],
  "revision": "java/core-java/chapter-07/revision.mdx",
  "practice": "java/core-java/chapter-07/practice.mdx",
  "challenges": "java/core-java/chapter-07/challenges.mdx",
  "simulationSet": "java-core-next",
  "modes": [
    "notes",
    "revision",
    "practice"
  ],
  "status": "available"
}
