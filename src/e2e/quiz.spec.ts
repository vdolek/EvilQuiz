import { expect, test } from '@playwright/test';

test('a quiz left for another page goes on where it was', async ({ page }) => {
  await page.goto('/kviz');
  await page.getByRole('button', { name: 'Spustit kvíz' }).click();
  const main = page.getByRole('main');
  const question = await main.getByRole('heading', { level: 1 }).textContent();
  await page.keyboard.press('1');
  await expect(main.getByRole('heading', { name: 'Komentář' })).toBeVisible();

  const navigation = page.getByRole('navigation', { name: 'Hlavní navigace' });
  await navigation.getByRole('link', { name: 'Přehled' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Přehled' })).toBeVisible();
  await navigation.getByRole('link', { name: 'Kvíz' }).click();

  await expect(main.getByRole('heading', { level: 1 })).toHaveText(question ?? '');
  await expect(main.getByRole('heading', { name: 'Komentář' })).toBeVisible();
});
