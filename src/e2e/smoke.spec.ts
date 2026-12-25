import { expect, test } from '@playwright/test';

test('the app renders and keeps working offline', async ({ page, context }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Přehled' })).toBeVisible();

  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  await page.reload();

  await expect(page.getByRole('heading', { level: 1, name: 'Přehled' })).toBeVisible();
});

test('/version is answered as JSON, not by the app the service worker holds', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();

  const response = await page.goto('/version');

  expect(await response?.json()).toHaveProperty('version');
});
