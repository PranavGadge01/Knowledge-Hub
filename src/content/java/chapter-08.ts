import type { Chapter } from '../types'

export const javaChapter08: Chapter = {
  "id": "java-core-8",
  "subjectId": "java",
  "volumeId": "core-java",
  "path": "/library/java/core-java/modern-java-features",
  "title": "Java 8 and Modern Java Features",
  "description": "Turn a loop into a stream pipeline, group orders by customer and see how records and pattern matching simplify Java code.",
  "sourceIntro": true,
  "number": 8,
  "tags": [
    "Java 17",
    "Core Java",
    "Java SE",
    "hands-on"
  ],
  "prerequisites": [
    "Review Chapter 7 and be comfortable compiling and running Java programs."
  ],
  "objectives": [
    "Explain the core java 8 and modern java features concepts and their Java 17 semantics.",
    "Trace representative examples and compare common implementation choices.",
    "Apply the concepts in the integrated project and practice exercises."
  ],
  "source": {
    "file": "ChatGPT-Structure Java Notes Plan-20261203-2107.pdf",
    "pages": [
      305,
      474
    ]
  },
  "intro": "java/core-java/chapter-08/sections/intro.mdx",
  "sections": [
    {
      "id": "java-core-8:8-1",
      "number": "8.1",
      "title": "Introduction to functional programming",
      "anchor": "section-8-1",
      "file": "java/core-java/chapter-08/sections/8-1.mdx",
      "pages": [
        309,
        312
      ]
    },
    {
      "id": "java-core-8:8-2",
      "number": "8.2",
      "title": "Lambda expressions",
      "anchor": "section-8-2",
      "file": "java/core-java/chapter-08/sections/8-2.mdx",
      "pages": [
        313,
        319
      ]
    },
    {
      "id": "java-core-8:8-3",
      "number": "8.3",
      "title": "Functional interfaces",
      "anchor": "section-8-3",
      "file": "java/core-java/chapter-08/sections/8-3.mdx",
      "pages": [
        320,
        322
      ]
    },
    {
      "id": "java-core-8:8-4",
      "number": "8.4",
      "title": "Built-in functional interfaces in detail",
      "anchor": "section-8-4",
      "file": "java/core-java/chapter-08/sections/8-4.mdx",
      "pages": [
        322,
        329
      ]
    },
    {
      "id": "java-core-8:8-5",
      "number": "8.5",
      "title": "Method references",
      "anchor": "section-8-5",
      "file": "java/core-java/chapter-08/sections/8-5.mdx",
      "pages": [
        330,
        332
      ]
    },
    {
      "id": "java-core-8:8-6",
      "number": "8.6",
      "title": "Default and static interface methods",
      "anchor": "section-8-6",
      "file": "java/core-java/chapter-08/sections/8-6.mdx",
      "pages": [
        333,
        338
      ]
    },
    {
      "id": "java-core-8:8-7",
      "number": "8.7",
      "title": "Introduction to the Stream API",
      "anchor": "section-8-7",
      "file": "java/core-java/chapter-08/sections/8-7.mdx",
      "pages": [
        339,
        342
      ]
    },
    {
      "id": "java-core-8:8-8",
      "number": "8.8",
      "title": "Stream internals and lazy evaluation",
      "anchor": "section-8-8",
      "file": "java/core-java/chapter-08/sections/8-8.mdx",
      "pages": [
        343,
        346
      ]
    },
    {
      "id": "java-core-8:8-9",
      "number": "8.9",
      "title": "Intermediate stream operations",
      "anchor": "section-8-9",
      "file": "java/core-java/chapter-08/sections/8-9.mdx",
      "pages": [
        347,
        356
      ]
    },
    {
      "id": "java-core-8:8-10",
      "number": "8.10",
      "title": "Terminal operations and reduction",
      "anchor": "section-8-10",
      "file": "java/core-java/chapter-08/sections/8-10.mdx",
      "pages": [
        357,
        363
      ]
    },
    {
      "id": "java-core-8:8-11",
      "number": "8.11",
      "title": "Collectors — collecting and grouping stream data",
      "anchor": "section-8-11",
      "file": "java/core-java/chapter-08/sections/8-11.mdx",
      "pages": [
        364,
        375
      ]
    },
    {
      "id": "java-core-8:8-12",
      "number": "8.12",
      "title": "Primitive streams",
      "anchor": "section-8-12",
      "file": "java/core-java/chapter-08/sections/8-12.mdx",
      "pages": [
        376,
        378
      ]
    },
    {
      "id": "java-core-8:8-13",
      "number": "8.13",
      "title": "Parallel streams and performance",
      "anchor": "section-8-13",
      "file": "java/core-java/chapter-08/sections/8-13.mdx",
      "pages": [
        379,
        383
      ]
    },
    {
      "id": "java-core-8:8-14",
      "number": "8.14",
      "title": "Stream pitfalls and resource management",
      "anchor": "section-8-14",
      "file": "java/core-java/chapter-08/sections/8-14.mdx",
      "pages": [
        384,
        386
      ]
    },
    {
      "id": "java-core-8:8-15",
      "number": "8.15",
      "title": "Optional — handling potentially missing values",
      "anchor": "section-8-15",
      "file": "java/core-java/chapter-08/sections/8-15.mdx",
      "pages": [
        387,
        394
      ]
    },
    {
      "id": "java-core-8:8-16",
      "number": "8.16",
      "title": "Java Date and Time API",
      "anchor": "section-8-16",
      "file": "java/core-java/chapter-08/sections/8-16.mdx",
      "pages": [
        395,
        403
      ]
    },
    {
      "id": "java-core-8:8-17",
      "number": "8.17",
      "title": "Additional Java 8 API improvements",
      "anchor": "section-8-17",
      "file": "java/core-java/chapter-08/sections/8-17.mdx",
      "pages": [
        404,
        405
      ]
    },
    {
      "id": "java-core-8:8-18",
      "number": "8.18",
      "title": "Java feature timeline",
      "anchor": "section-8-18",
      "file": "java/core-java/chapter-08/sections/8-18.mdx",
      "pages": [
        406,
        407
      ]
    },
    {
      "id": "java-core-8:8-19",
      "number": "8.19",
      "title": "Local variable type inference — var",
      "anchor": "section-8-19",
      "file": "java/core-java/chapter-08/sections/8-19.mdx",
      "pages": [
        408,
        410
      ]
    },
    {
      "id": "java-core-8:8-20",
      "number": "8.20",
      "title": "Switch expressions",
      "anchor": "section-8-20",
      "file": "java/core-java/chapter-08/sections/8-20.mdx",
      "pages": [
        411,
        413
      ]
    },
    {
      "id": "java-core-8:8-21",
      "number": "8.21",
      "title": "Text blocks",
      "anchor": "section-8-21",
      "file": "java/core-java/chapter-08/sections/8-21.mdx",
      "pages": [
        414,
        415
      ]
    },
    {
      "id": "java-core-8:8-22",
      "number": "8.22",
      "title": "Records",
      "anchor": "section-8-22",
      "file": "java/core-java/chapter-08/sections/8-22.mdx",
      "pages": [
        416,
        421
      ]
    },
    {
      "id": "java-core-8:8-23",
      "number": "8.23",
      "title": "Pattern matching for instanceof",
      "anchor": "section-8-23",
      "file": "java/core-java/chapter-08/sections/8-23.mdx",
      "pages": [
        422,
        423
      ]
    },
    {
      "id": "java-core-8:8-24",
      "number": "8.24",
      "title": "Sealed classes and interfaces",
      "anchor": "section-8-24",
      "file": "java/core-java/chapter-08/sections/8-24.mdx",
      "pages": [
        424,
        429
      ]
    },
    {
      "id": "java-core-8:8-25",
      "number": "8.25",
      "title": "Integrated mini-project — Order Analytics Engine",
      "anchor": "section-8-25",
      "file": "java/core-java/chapter-08/sections/8-25.mdx",
      "pages": [
        430,
        442
      ]
    },
    {
      "id": "java-core-8:8-26",
      "number": "8.26",
      "title": "Chapter revision and interview preparation",
      "anchor": "section-8-26",
      "file": "java/core-java/chapter-08/sections/8-26.mdx",
      "pages": [
        443,
        449
      ]
    },
    {
      "id": "java-core-8:8-27",
      "number": "8.27",
      "title": "Predict-the-output challenges and MCQs",
      "anchor": "section-8-27",
      "file": "java/core-java/chapter-08/sections/8-27.mdx",
      "pages": [
        450,
        463
      ]
    },
    {
      "id": "java-core-8:8-28",
      "number": "8.28",
      "title": "Practical coding assignments",
      "anchor": "section-8-28",
      "file": "java/core-java/chapter-08/sections/8-28.mdx",
      "pages": [
        464,
        474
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
      "number": 9,
      "title": "Multithreading and Concurrency"
    }
  ],
  "revision": "java/core-java/chapter-08/revision.mdx",
  "practice": "java/core-java/chapter-08/practice.mdx",
  "challenges": "java/core-java/chapter-08/challenges.mdx",
  "simulationSet": "java-core-next",
  "modes": [
    "notes",
    "revision",
    "practice"
  ],
  "status": "available"
}
