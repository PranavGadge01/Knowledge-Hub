import type { Chapter } from '../types'

export const javaChapter06: Chapter = {
  "id": "java-core-6",
  "subjectId": "java",
  "volumeId": "core-java",
  "path": "/library/java/core-java/exception-handling-and-file-handling",
  "title": "Exception Handling and File Handling",
  "description": "Follow an exception through the call stack, close resources safely and build a file-backed student records app.",
  "sourceIntro": true,
  "number": 6,
  "tags": [
    "Java 17",
    "Core Java",
    "Java SE",
    "hands-on"
  ],
  "prerequisites": [
    "Review Chapter 5 and be comfortable compiling and running Java programs."
  ],
  "objectives": [
    "Explain the core exception handling and file handling concepts and their Java 17 semantics.",
    "Trace representative examples and compare common implementation choices.",
    "Apply the concepts in the integrated project and practice exercises."
  ],
  "source": {
    "file": "ChatGPT-Structure Java Notes Plan-20261203-2107.pdf",
    "pages": [
      2,
      146
    ]
  },
  "intro": "java/core-java/chapter-06/sections/intro.mdx",
  "sections": [
    {
      "id": "java-core-6:6-1",
      "number": "6.1",
      "title": "Introduction to exceptions",
      "anchor": "section-6-1",
      "file": "java/core-java/chapter-06/sections/6-1.mdx",
      "pages": [
        6,
        8
      ]
    },
    {
      "id": "java-core-6:6-2",
      "number": "6.2",
      "title": "Throwable hierarchy",
      "anchor": "section-6-2",
      "file": "java/core-java/chapter-06/sections/6-2.mdx",
      "pages": [
        9,
        11
      ]
    },
    {
      "id": "java-core-6:6-3",
      "number": "6.3",
      "title": "Checked and unchecked exceptions",
      "anchor": "section-6-3",
      "file": "java/core-java/chapter-06/sections/6-3.mdx",
      "pages": [
        12,
        15
      ]
    },
    {
      "id": "java-core-6:6-4",
      "number": "6.4",
      "title": "Errors in Java",
      "anchor": "section-6-4",
      "file": "java/core-java/chapter-06/sections/6-4.mdx",
      "pages": [
        16,
        16
      ]
    },
    {
      "id": "java-core-6:6-5",
      "number": "6.5",
      "title": "The try-catch mechanism",
      "anchor": "section-6-5",
      "file": "java/core-java/chapter-06/sections/6-5.mdx",
      "pages": [
        17,
        21
      ]
    },
    {
      "id": "java-core-6:6-6",
      "number": "6.6",
      "title": "Multiple catch blocks and multi-catch",
      "anchor": "section-6-6",
      "file": "java/core-java/chapter-06/sections/6-6.mdx",
      "pages": [
        22,
        25
      ]
    },
    {
      "id": "java-core-6:6-7",
      "number": "6.7",
      "title": "The finally block",
      "anchor": "section-6-7",
      "file": "java/core-java/chapter-06/sections/6-7.mdx",
      "pages": [
        26,
        29
      ]
    },
    {
      "id": "java-core-6:6-8",
      "number": "6.8",
      "title": "throw vs throws",
      "anchor": "section-6-8",
      "file": "java/core-java/chapter-06/sections/6-8.mdx",
      "pages": [
        30,
        32
      ]
    },
    {
      "id": "java-core-6:6-9",
      "number": "6.9",
      "title": "Exception propagation and stack unwinding",
      "anchor": "section-6-9",
      "file": "java/core-java/chapter-06/sections/6-9.mdx",
      "pages": [
        33,
        37
      ]
    },
    {
      "id": "java-core-6:6-10",
      "number": "6.10",
      "title": "Custom exceptions and exception chaining",
      "anchor": "section-6-10",
      "file": "java/core-java/chapter-06/sections/6-10.mdx",
      "pages": [
        38,
        43
      ]
    },
    {
      "id": "java-core-6:6-11",
      "number": "6.11",
      "title": "Exceptions in method overriding",
      "anchor": "section-6-11",
      "file": "java/core-java/chapter-06/sections/6-11.mdx",
      "pages": [
        44,
        45
      ]
    },
    {
      "id": "java-core-6:6-12",
      "number": "6.12",
      "title": "Try-with-resources",
      "anchor": "section-6-12",
      "file": "java/core-java/chapter-06/sections/6-12.mdx",
      "pages": [
        46,
        50
      ]
    },
    {
      "id": "java-core-6:6-13",
      "number": "6.13",
      "title": "Suppressed exceptions",
      "anchor": "section-6-13",
      "file": "java/core-java/chapter-06/sections/6-13.mdx",
      "pages": [
        51,
        55
      ]
    },
    {
      "id": "java-core-6:6-14",
      "number": "6.14",
      "title": "Professional exception-handling practices",
      "anchor": "section-6-14",
      "file": "java/core-java/chapter-06/sections/6-14.mdx",
      "pages": [
        56,
        57
      ]
    },
    {
      "id": "java-core-6:6-15",
      "number": "6.15",
      "title": "Introduction to files and streams",
      "anchor": "section-6-15",
      "file": "java/core-java/chapter-06/sections/6-15.mdx",
      "pages": [
        58,
        59
      ]
    },
    {
      "id": "java-core-6:6-16",
      "number": "6.16",
      "title": "The File class",
      "anchor": "section-6-16",
      "file": "java/core-java/chapter-06/sections/6-16.mdx",
      "pages": [
        60,
        63
      ]
    },
    {
      "id": "java-core-6:6-17",
      "number": "6.17",
      "title": "Path and Files — Modern Java file handling",
      "anchor": "section-6-17",
      "file": "java/core-java/chapter-06/sections/6-17.mdx",
      "pages": [
        64,
        67
      ]
    },
    {
      "id": "java-core-6:6-18",
      "number": "6.18",
      "title": "File and directory operations",
      "anchor": "section-6-18",
      "file": "java/core-java/chapter-06/sections/6-18.mdx",
      "pages": [
        68,
        73
      ]
    },
    {
      "id": "java-core-6:6-19",
      "number": "6.19",
      "title": "Byte input and output streams",
      "anchor": "section-6-19",
      "file": "java/core-java/chapter-06/sections/6-19.mdx",
      "pages": [
        74,
        79
      ]
    },
    {
      "id": "java-core-6:6-20",
      "number": "6.20",
      "title": "Character streams and encoding",
      "anchor": "section-6-20",
      "file": "java/core-java/chapter-06/sections/6-20.mdx",
      "pages": [
        80,
        84
      ]
    },
    {
      "id": "java-core-6:6-21",
      "number": "6.21",
      "title": "Buffered streams, readers and writers",
      "anchor": "section-6-21",
      "file": "java/core-java/chapter-06/sections/6-21.mdx",
      "pages": [
        85,
        91
      ]
    },
    {
      "id": "java-core-6:6-22",
      "number": "6.22",
      "title": "Data streams, random access and NIO",
      "anchor": "section-6-22",
      "file": "java/core-java/chapter-06/sections/6-22.mdx",
      "pages": [
        92,
        97
      ]
    },
    {
      "id": "java-core-6:6-23",
      "number": "6.23",
      "title": "Serialization and deserialization",
      "anchor": "section-6-23",
      "file": "java/core-java/chapter-06/sections/6-23.mdx",
      "pages": [
        98,
        103
      ]
    },
    {
      "id": "java-core-6:6-24",
      "number": "6.24",
      "title": "Resource management and secure file handling",
      "anchor": "section-6-24",
      "file": "java/core-java/chapter-06/sections/6-24.mdx",
      "pages": [
        104,
        109
      ]
    },
    {
      "id": "java-core-6:6-25",
      "number": "6.25",
      "title": "Integrated practical project — StudentFileApp",
      "anchor": "section-6-25",
      "file": "java/core-java/chapter-06/sections/6-25.mdx",
      "pages": [
        110,
        121
      ]
    },
    {
      "id": "java-core-6:6-26",
      "number": "6.26",
      "title": "Chapter revision and interview preparation",
      "anchor": "section-6-26",
      "file": "java/core-java/chapter-06/sections/6-26.mdx",
      "pages": [
        122,
        127
      ]
    },
    {
      "id": "java-core-6:6-27",
      "number": "6.27",
      "title": "Predict-the-output challenges and MCQs",
      "anchor": "section-6-27",
      "file": "java/core-java/chapter-06/sections/6-27.mdx",
      "pages": [
        128,
        138
      ]
    },
    {
      "id": "java-core-6:6-28",
      "number": "6.28",
      "title": "Practical coding assignments",
      "anchor": "section-6-28",
      "file": "java/core-java/chapter-06/sections/6-28.mdx",
      "pages": [
        139,
        146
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
      "number": 7,
      "title": "Collections Framework"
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
  "revision": "java/core-java/chapter-06/revision.mdx",
  "practice": "java/core-java/chapter-06/practice.mdx",
  "challenges": "java/core-java/chapter-06/challenges.mdx",
  "simulationSet": "java-core-next",
  "modes": [
    "notes",
    "revision",
    "practice"
  ],
  "status": "available"
}
