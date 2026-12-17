import { expect, test } from '@playwright/test'

test('lambda calculator keeps generated Java and integer arithmetic consistent', async ({ page }) => {
  await page.goto('/library/java/core-java/modern-java-features#section-8-2')
  const calculator = page.getByRole('region', { name: 'Lambda calculator', exact: true })
  const result = calculator.getByText('Result', { exact: true }).locator('..')
  const left = calculator.getByRole('spinbutton', { name: 'Left operand' })
  const right = calculator.getByRole('spinbutton', { name: 'Right operand' })
  const operation = calculator.getByLabel('Operation')

  await expect(result).toContainText('15')
  await operation.selectOption('-')
  await expect(result).toContainText('5')
  await operation.selectOption('*')
  await expect(result).toContainText('50')
  await expect(calculator.locator('pre').first()).toContainText('x * y')

  await operation.selectOption('/')
  await right.fill('3')
  await expect(result).toContainText('3')
  await left.fill('-10')
  await expect(result).toContainText('-3')
  await expect(calculator.locator('pre').first()).toContainText('applyAsInt(-10, 3)')

  await right.fill('0')
  await expect(result).toContainText('ArithmeticException: / by zero')
  await expect(calculator.getByRole('status')).toContainText('before assigning result')

  await page.setViewportSize({ width: 375, height: 812 })
  await calculator.scrollIntoViewIfNeeded()
  await expect(operation).toBeVisible()
  await operation.selectOption('+')
  await expect(result).toContainText('-10')
})
