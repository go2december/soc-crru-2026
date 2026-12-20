import { expect, test } from '@playwright/test';

test.describe('Level 3 — Edge Cases, Accessibility & Deep Auth Guards @edge @a11y @security', () => {
  test('unknown route renders a graceful 404 page instead of 500', async ({ page }) => {
    const response = await page.goto('/non-existent-uat-route-404', {
      waitUntil: 'domcontentloaded',
    });
    expect(response).not.toBeNull();
    expect(response!.status()).toBe(404);
    await expect(page.locator('body')).toBeVisible();
  });

  test('core pages expose Thai/valid html lang and primary heading for accessibility', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    for (const route of ['/', '/programs', '/research']) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      const lang = await page.locator('html').getAttribute('lang');
      expect(lang, `Missing <html lang> on ${route}`).toBeTruthy();

      const h1Count = await page.locator('h1').count();
      expect(h1Count, `Expected at least one <h1> on ${route}`).toBeGreaterThan(0);
    }
  });

  test('deep admin sub-routes block unauthenticated visitors @admin', async ({ page }) => {
    test.setTimeout(60_000);
    const protectedRoutes = [
      '/admin/news',
      '/admin/staff',
      '/admin/site-settings',
      '/chiang-rai-studies/admin/articles',
    ];
    for (const route of protectedRoutes) {
      await test.step(`Verify guard on ${route}`, async () => {
        await page.goto(route, { waitUntil: 'domcontentloaded' }).catch(() => null);
        await expect(page).toHaveURL(/\/login/, { timeout: 25_000 });
      });
    }
  });
});
