export type PageRange = readonly [number, number]
export type SourceReference = { file: string; label?: string; pages?: PageRange }
export type Mode = 'notes' | 'revision' | 'practice'
export type Section = {
  id: string; number: string; title: string; anchor: string; file: string; pages?: PageRange; sources?: SourceReference[]
}
export type Chapter = {
  id: string; subjectId: string; volumeId: string; path: string; title: string; description: string; number: number
  tags: string[]; prerequisites: string[]; objectives: string[]; intro: string; sections: Section[]
  source: SourceReference; additionalSources?: SourceReference[]
  relatedChapters: { volumeId: string; number: number; title: string }[]
  sourceIntro?: boolean
  revision?: string
  practice?: string
  challenges?: string
  simulationSet?: 'java-fundamentals' | 'java-oop' | 'java-core-next' | 'java-advanced'
  modes: Mode[]; status: 'available'
}
export type RoadmapChapter = { number: number; slug: string; title: string; description: string; topics: string[] }
export type Volume = { id: string; title: string; description: string; project: string; chapters: RoadmapChapter[] }
export type Subject = {
  id: string; name: string; shortName: string; description: string; guide: string
  collection: { id: string; title: string }
  volumes: Volume[]
}
export type Question = { id: string; question: string; options: string[]; correct: number; explanation: string; sectionAnchor?: string }
export type InterviewQuestion = {
  id: string
  question: string
  answer: string
  sectionAnchor?: string
  whyAsked?: string
  followUps?: string[]
}
export type Assignment = { id: string; title: string; description: string; difficulty?: 'Beginner' | 'Intermediate' | 'Advanced'; group?: string }
export type AssignmentGroup = { id: string; title: string }
export type OutputChallenge = { id: string; code: string; output: string; explanation: string; title?: string; sectionAnchor?: string }
export type Assessment = {
  quiz: Question[]; interview: InterviewQuestion[]; assignments: Assignment[]; challenges?: OutputChallenge[]
  assignmentGroups?: AssignmentGroup[]; assignmentInstruction?: string
}
