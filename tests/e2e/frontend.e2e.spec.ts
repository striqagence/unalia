import { test, expect } from '@playwright/test'

test.describe('Site national', () => {
  test('affiche la page d’accueil', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await expect(page).toHaveTitle(/Unalia/)
    await expect(page.locator('h1').first()).toContainText('Nos experts vous accompagnent')
  })
})
