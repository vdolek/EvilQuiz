import { expect, test } from '@playwright/test';

test('a quiz left for another page goes on where it was', async ({ page }) => {
  await page.goto('/kviz');
  await page.getByRole('button', { name: 'Spustit kvíz' }).click();
  const question = await page.getByRole('main').getByRole('heading', { level: 1 }).textContent();
  await page.keyboard.press('1');

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Přehled' })).toBeVisible();
  await page.goto('/kviz');

  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveText(question ?? '');
  await expect(page.getByRole('main').getByRole('heading', { name: 'Komentář' })).toBeVisible();
});
