import { expect, test } from '@playwright/test'
import { quiz } from '../src/content/java/core-java/chapter-03/assessments/quiz'

const path = '/library/java/core-java/object-oriented-programming'

test('reconstructs OOP interview and challenge answers and restores practice progress', async ({ page }) => {
  await page.goto(path + '?mode=practice#challenges')
  const assignments = page.getByRole('region', { name: 'Practical assignments' })
  await expect(assignments.getByRole('checkbox')).toHaveCount(24)
  const firstAssignment = assignments.getByRole('checkbox', { name: /Student class/ })
  await firstAssignment.check()
  await expect(assignments.getByRole('progressbar', { name: 'Level 1 — OOP fundamentals assignment progress' })).toHaveAttribute('value', '1')

  const interview = page.getByRole('region', { name: 'Interview questions' })
  await expect(interview.locator('details')).toHaveCount(40)
  const firstQuestion = interview.locator('#interview-oop-pillars')
  await expect(firstQuestion.getByText(/Encapsulation protects state/)).toBeHidden()
  await firstQuestion.locator('summary').click()
  await expect(firstQuestion.getByText(/Encapsulation protects state/)).toBeVisible()
  await expect(firstQuestion.getByRole('link')).toHaveAttribute('href', path + '#section-3-1')

  const challenges = page.getByRole('region', { name: 'Predict the output' })
  await expect(challenges.getByRole('button', { name: 'Reveal output' })).toHaveCount(12)
  const constructor = challenges.locator('.predict-output').nth(3)
  await constructor.getByRole('textbox', { name: 'Your prediction (optional)' }).fill('A\nB')
  await constructor.getByRole('button', { name: 'Reveal output' }).click()
  expect(await constructor.locator('pre').textContent()).toBe('A\nB')
  await constructor.getByRole('checkbox', { name: 'Mark as revised' }).check()
  await constructor.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(constructor.locator('pre')).toHaveCount(0)
  await expect(constructor.getByRole('textbox')).toHaveValue('')
  await page.reload()
  await expect(firstAssignment).toBeChecked()
  await expect(constructor.getByRole('checkbox', { name: 'Mark as revised' })).toBeChecked()
})

test('scores and retries the 20-question OOP assessment', async ({ page }) => {
  await page.goto(path + '?mode=practice#quiz')
  const assessment = page.getByRole('region', { name: 'Chapter quiz' })
  const submit = assessment.getByRole('button', { name: 'Submit quiz' })
  await expect(submit).toBeDisabled()
  for (const [index, question] of quiz.entries()) {
    const answer = question.options[index ? question.correct : 0]
    await assessment.locator('#quiz-' + question.id).getByRole('radio', { name: answer, exact: true }).check()
  }
  await submit.click()
  await expect(assessment.getByText('Score 19 / 20')).toBeVisible()
  await assessment.getByRole('checkbox', { name: 'Review incorrect answers' }).check()
  await expect(assessment.locator('fieldset')).toHaveCount(1)
  await assessment.getByRole('button', { name: 'Retry quiz' }).click()
  await expect(assessment.getByText('0 / 20 answered')).toBeVisible()
  await expect(submit).toBeDisabled()
  await page.reload()
  await expect(assessment.getByText('Latest saved score 19/20')).toBeVisible()
})
