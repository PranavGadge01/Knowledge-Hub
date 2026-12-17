import type { Question } from '../../content/types'

export type Answers = Record<string, number>

export function validateQuiz(quiz: Question[]) {
  const ids = new Set<string>()
  for (const question of quiz) {
    if (!question.id || ids.has(question.id) || !question.question || !question.explanation || question.options.length < 2 || !Number.isInteger(question.correct) || question.correct < 0 || question.correct >= question.options.length) throw new Error(`Invalid quiz question: ${question.id}`)
    ids.add(question.id)
  }
}

export function scoreQuiz(quiz: Question[], answers: Answers) {
  validateQuiz(quiz)
  const rows = quiz.map(question => {
    const choice = answers[question.id]
    const answered = Number.isInteger(choice) && choice >= 0 && choice < question.options.length
    return { id: question.id, choice: answered ? choice : null, correct: answered && choice === question.correct }
  })
  return { rows, total: rows.length, answered: rows.filter(row => row.choice !== null).length, score: rows.filter(row => row.correct).length }
}
