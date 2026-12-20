import { expect, test } from '@playwright/test';
import { expectHealthyPage } from '../fixtures/personas';

test.describe('Persona: Admin & Auth Guard @smoke @persona @admin', () => {
  test('unauthenticated visitor is blocked from faculty admin dashboard', async ({ page }) => {
    await page.goto('/admin/dashboard', { waitUntil: 'domcontentloaded' }).catch(() => null);
    await expect(page).toHaveURL(/\/admin\/login/, { timeout: 25_000 });
  });

  test('unauthenticated visitor is blocked from Chiang Rai Studies admin', async ({ page }) => {
    await page.goto('/chiang-rai-studies/admin', { waitUntil: 'domcontentloaded' }).catch(() => null);
    await expect(page).toHaveURL(/\/login/, { timeout: 25_000 });
  });

  test('admin login pages render cleanly', async ({ page }) => {
    await expectHealthyPage(page, '/admin/login');
    await expectHealthyPage(page, '/chiang-rai-studies/admin/login');
  });
});
