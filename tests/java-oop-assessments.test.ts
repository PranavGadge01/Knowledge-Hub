import { describe, expect, it } from 'vitest'
import { scoreQuiz } from '../src/components/assessment/scoring'
import { assignmentGroups, assignments, challenges, interview, quiz } from '../src/content/java/core-java/chapter-03/assessment'
import { decodeProgress, empty, withoutChapter } from '../src/progress/model'

describe('Chapter 3 source assessment', () => {
  it('keeps independent stable IDs and matching source counts', () => {
    const sections = /^section-3-(?:[1-9]|1[0-9]|2[0-4])$/
    for (const [entries, count] of [[quiz, 20], [interview, 40], [challenges, 12], [assignments, 24]] as const) {
      expect(entries).toHaveLength(count)
      expect(new Set(entries.map(entry => entry.id)).size).toBe(count)
      expect(entries.every(entry => /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(entry.id))).toBe(true)
    }
    for (const entry of [...interview, ...challenges]) {
      expect(entry.sectionAnchor).toMatch(sections)
    }
    expect(assignmentGroups.map(group => assignments.filter(assignment => assignment.group === group.id).length)).toEqual([6, 6, 8, 4])
  })

  it('scores the 20 reconstructed choices in the original option order', () => {
    const selected = [
      'Encapsulation', 'The reference value is copied', 'Default constructor', 'this', 'Yes', 'Overriding it', 'Yes',
      'Actual object type', 'No', 'ClassCastException at runtime', 'false', 'It may remain abstract', 'public static final',
      'Default', 'By a class override', 'HAS-A relationship', 'Composition', 'They have equal hash codes',
      'try-with-resources', 'Dependency Inversion',
    ]

    expect(quiz.map(question => question.options[question.correct])).toEqual(selected)
    expect(quiz.every(question => question.options.length === 4)).toBe(true)
    const answers = Object.fromEntries(quiz.map((question, index) => [question.id, question.options.indexOf(selected[index])]))
    expect(scoreQuiz(quiz, answers)).toMatchObject({ answered: 20, score: 20, total: 20 })
    expect(scoreQuiz(quiz, { ...answers, [quiz[0].id]: 0 })).toMatchObject({ answered: 20, score: 19, total: 20 })
    expect(scoreQuiz(quiz, {})).toMatchObject({ answered: 0, score: 0, total: 20 })
  })

  it('preserves the expected results, compilation errors and Java code', () => {
    expect(challenges.map(challenge => challenge.output)).toEqual([
      'Java', 'Compilation error', '0', 'A\nB', 'A', 'B', '10', 'C', '99', 'Compilation error', 'false', '0',
    ])
    expect(challenges[0].code).toContain('b.name = "Java";')
    expect(challenges[3].code).toContain('class B extends A')
    expect(challenges[11].code).toContain('int x = 100;')
  })
})

describe('Chapter 3 practice progress', () => {
  it('restores challenge and assignment progress and reads older backups', () => {
    const legacy = JSON.parse(JSON.stringify(empty()))
    delete legacy.challenges
    legacy.assignments = ['java-core-02:marks-report']
    expect(decodeProgress(JSON.stringify(legacy))).toMatchObject({ assignments: legacy.assignments, challenges: [] })

    const practice = {
      ...empty(),
      assignments: [...legacy.assignments, 'java-core-03:student-class'],
      challenges: ['java-core-03:constructor-chaining'],
    }
    expect(decodeProgress(JSON.stringify(practice))).toEqual(practice)
    expect(withoutChapter(practice, 'java-core-03')).toMatchObject({ assignments: legacy.assignments, challenges: [] })
  })
})
