import { expect, test } from '@playwright/test';

test('an uncaught error opens a dialog with details to copy, without the query of the page', async ({ page }) => {
  await page.goto('/otazky?hledat=tajne');
  await expect(page.getByRole('heading', { level: 1, name: 'Otázky' })).toBeVisible();

  await page.evaluate(() => {
    setTimeout(() => {
      throw new TypeError('Synthetic failure');
    });
  });

  const dialog = page.getByRole('dialog', { name: 'Něco se pokazilo' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Podrobnosti' }).click();
  await expect(dialog.getByText('TypeError: Synthetic failure')).toBeVisible();
  await expect(dialog.getByText('/otazky', { exact: true })).toBeVisible();
  await expect(dialog).not.toContainText('tajne');

  await dialog.getByRole('button', { name: 'Zavřít' }).last().click();
  await expect(dialog).toBeHidden();
});
