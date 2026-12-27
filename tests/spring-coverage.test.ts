import { expect, test } from 'vitest'
import { chapters } from '../src/content/library'
import type { Assessment } from '../src/content/types'

const added = chapters.filter(c => c.number >= 15 && c.number <= 26)
const assessments = import.meta.glob<Assessment>(
  '../src/content/java/{spring-framework-and-boot,professional-backend-development}/chapter-*/assessment.ts',
  {eager:true}
)

test('all 12 Spring additions have a unique assessment for every topic', () => {
  const identifiers = new Set<string>()
  expect(added).toHaveLength(12)
  for (const chapter of added) {
    const file = '../src/content/java/'+chapter.volumeId+'/chapter-'+chapter.number+'/assessment.ts'
    const {quiz, interview, assignments} = assessments[file]
    const anchors = chapter.sections.map(s=>s.anchor)
    expect(quiz.map(q=>q.sectionAnchor)).toEqual(anchors)
    expect(interview.length).toBeGreaterThanOrEqual(3)
    expect(assignments.length).toBeGreaterThan(0)
    for (const item of [...quiz,...interview,...assignments]) {
      expect(identifiers.has(item.id)).toBe(false)
      identifiers.add(item.id)
    }
    for (const item of interview) expect(anchors).toContain(item.sectionAnchor)
    for (const item of quiz) {
      expect(new Set(item.options).size).toBe(4)
      expect(item.options[item.correct]).toBeTruthy()
      expect(item.explanation.length).toBeGreaterThan(12)
    }
  }
})

test('the JDBC, JPA and MVC page ranges have no uncovered PDF pages', () => {
  const topics = added.filter(c=>c.number>=19).flatMap(c=>c.sections)
  for (const [file,count] of [['11.pdf',6],['12.pdf',31],['13.pdf',9]] as const) {
    for (let page=1;page<=count;page++) {
      const hits = topics.filter(s => s.sources?.some(ref=>ref.file===file && ref.pages &&
        ref.pages[0]<=page && page<=ref.pages[1]))
      expect(hits.length,file+' page '+page).toBeGreaterThan(0)
    }
  }
})
