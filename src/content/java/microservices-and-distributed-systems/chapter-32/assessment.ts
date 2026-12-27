import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "systems-32-1",
    "question": "Which design lets a new application revisit retained Kafka records independently?",
    "options": [
      "Another worker in a fully assigned group",
      "A shorter retention window",
      "A separate group with a suitable starting offset"
    ],
    "correct": 2,
    "explanation": "Independent group positions allow different applications to read the same retained event history.",
    "sectionAnchor": "section-32-1"
  },
  {
    "id": "systems-32-2",
    "question": "What does the broker’s partition order establish?",
    "options": [
      "A global clock for the topic",
      "Append order within one partition",
      "The completion order of workers"
    ],
    "correct": 1,
    "explanation": "Ordering is local to a partition. Key distribution controls which events share that order.",
    "sectionAnchor": "section-32-2"
  },
  {
    "id": "systems-32-3",
    "question": "After processing offset 7 in order, which offset should this consumer commit?",
    "options": [
      "8",
      "7",
      "6"
    ],
    "correct": 0,
    "explanation": "The committed position identifies the next record to read after recovery.",
    "sectionAnchor": "section-32-3"
  },
  {
    "id": "systems-32-4",
    "question": "When should a worker acknowledge a durable local effect?",
    "options": [
      "Before checking the payload",
      "When the publisher receives a confirm",
      "After its transaction commits"
    ],
    "correct": 2,
    "explanation": "A late acknowledgement permits recovery. Deduplication protects against repeated effects.",
    "sectionAnchor": "section-32-4"
  },
  {
    "id": "systems-32-5",
    "question": "What must be preserved when replaying the same business event?",
    "options": [
      "A new identity on every attempt",
      "Its stable event identity",
      "Only the current timestamp"
    ],
    "correct": 1,
    "explanation": "A bounded retry and dead-letter process needs an explicit recovery owner and stable event identity.",
    "sectionAnchor": "section-32-5"
  },
  {
    "id": "systems-32-6",
    "question": "Payment failed and the release timed out. Which state is honest?",
    "options": [
      "Release pending",
      "Cancelled and fully reconciled",
      "Paid"
    ],
    "correct": 0,
    "explanation": "A saga tracks unresolved compensation until the compensating action is known to have completed.",
    "sectionAnchor": "section-32-6"
  },
  {
    "id": "systems-32-7",
    "question": "Which operations must share the local transaction?",
    "options": [
      "Consumer ack and browser rendering",
      "Two unrelated databases",
      "Booking write and outbox insert"
    ],
    "correct": 2,
    "explanation": "Recording the intended event atomically closes one failure window. Relay delivery can still repeat.",
    "sectionAnchor": "section-32-7"
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "discuss-32-1",
    "sectionAnchor": "section-32-2",
    "question": "Why can adding partitions upset per-key history?",
    "answer": "Changing the partition count can change the computed destination for a key. Old events remain on the original partition."
  },
  {
    "id": "discuss-32-2",
    "sectionAnchor": "section-32-4",
    "question": "Is publisher confirmation a delivery receipt from a consumer?",
    "answer": "No. Consumer processing and publisher confirmations are independent."
  },
  {
    "id": "discuss-32-3",
    "sectionAnchor": "section-32-7",
    "question": "Where can duplicate publication occur?",
    "answer": "A relay can stop after broker acknowledgement but before committing its own completion marker."
  }
]

export const assignments: Assignment[] = [
  {
    "id": "network-project-32",
    "title": "Inspect the outbox transaction",
    "description": "Prove a failed outbox insert cannot consume the final seat.",
    "difficulty": "Advanced"
  }
]
