import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { chapters } from '../src/content/library'
import * as chapter06 from '../src/content/java/core-java/chapter-06/assessment'
import * as chapter07 from '../src/content/java/core-java/chapter-07/assessment'
import * as chapter08 from '../src/content/java/core-java/chapter-08/assessment'
import * as chapter09 from '../src/content/java/core-java/chapter-09/assessment'

describe('Java tutorial reasoning and assessment feedback', () => {
  it('has a reader-controlled reasoning answer in every reviewed section', () => {
    const reviewed = chapters.filter(chapter => chapter.subjectId === 'java' && chapter.number <= 13)
    expect(reviewed).toHaveLength(13)
    for (const chapter of reviewed) {
      for (const section of chapter.sections) {
        const article = readFileSync(path.join(process.cwd(), 'src', 'content', section.file), 'utf8')
        expect(article, section.id).toContain('### Understand the why and how')
        expect(article, section.id).toContain('<details className="answer-reveal tutor-answer">')
        expect(article, section.id).toContain('<summary>Check your reasoning</summary>')
      }
    }
  })

  it('provides question-specific explanations for previously mismatched interview and quiz feedback', () => {
    expect(chapter06.interview.find(item => item.question === 'Do checked exceptions occur at compile time?')?.answer).toContain('while the program executes')
    expect(chapter07.interview.find(item => item.question === 'Why cannot ArrayList<int> be used in Java 17?')?.answer).toContain('reference types')
    expect(chapter08.interview.find(item => item.question === 'What does this refer to inside a lambda?')?.answer).toContain('enclosing context')
    expect(chapter09.quiz.find(item => item.question === 'Does a singleton Spring service automatically become thread-safe?')?.explanation).toContain('Shared mutable fields')
    expect(chapter09.quiz.find(item => item.question === 'Which CompletableFuture method flattens a dependent asynchronous stage?')?.explanation).toContain('completion stage')
  })

  it('links the repaired output challenges to the relevant lessons', () => {
    expect(chapter06.challenges.find(item => item.title === 'Return in finally')?.sectionAnchor).toBe('section-6-7')
    expect(chapter07.challenges.find(item => item.title === 'TreeSet sorting')?.sectionAnchor).toBe('section-7-10')
    expect(chapter08.challenges.find(item => item.title === 'Lazy stream')?.sectionAnchor).toBe('section-8-8')
    expect(chapter09.challenges.find(item => item.title === 'Atomic counter')?.sectionAnchor).toBe('section-9-10')
  })

  it('renders real output reveal controls in the formerly flattened challenge sections', () => {
    const sourceSections = [
      { chapter: 6, section: 27, count: chapter06.challenges.length },
      { chapter: 7, section: 29, count: chapter07.challenges.length },
      { chapter: 8, section: 27, count: chapter08.challenges.length },
      { chapter: 9, section: 27, count: chapter09.challenges.length },
    ]
    for (const { chapter, section, count } of sourceSections) {
      const article = readFileSync(path.join(process.cwd(), 'src', 'content', 'java', 'core-java', `chapter-0${chapter}`, 'sections', `${chapter}-${section}.mdx`), 'utf8')
      expect(article.match(/<RevealOutput /g)).toHaveLength(count)
      expect(article).not.toMatch(/^Reveal (answer|output)$/m)
      expect(article).toContain('?mode=practice#quiz')
    }
  })

})
