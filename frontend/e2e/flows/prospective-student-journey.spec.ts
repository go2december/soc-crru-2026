import { expect, test } from '@playwright/test';
import { expectHealthyPage, expectNoHorizontalOverflow } from '../fixtures/personas';

test.describe('Level 2 — Prospective Student Journey @persona @journey', () => {
  test('can explore academic programs and credit bank', async ({ page }) => {
    test.setTimeout(60_000);
    for (const route of ['/programs', '/academics/credit-bank', '/academics/short-courses']) {
      await test.step(`Visit ${route}`, async () => {
        await expectHealthyPage(page, route);
        await expectNoHorizontalOverflow(page);
      });
    }
  });

  test('can explore faculty governance, executive, and strategy pages', async ({ page }) => {
    test.setTimeout(60_000);
    for (const route of ['/about/executive', '/about/structure', '/about/strategy', '/about/student-club']) {
      await test.step(`Visit ${route}`, async () => {
        await expectHealthyPage(page, route);
      });
    }
  });

  test('can browse student e-service, forms, and academic calendar', async ({ page }) => {
    test.setTimeout(60_000);
    for (const route of ['/eservice/student', '/eservice/student/forms', '/eservice/calendar']) {
      await test.step(`Visit ${route}`, async () => {
        await expectHealthyPage(page, route);
      });
    }

    // Verify interactive search box on student forms works without crashing
    await page.goto('/eservice/student/forms', { waitUntil: 'domcontentloaded' });
    const searchInput = page.locator('input[type="search"], input[placeholder*="ค้นหา"]').first();
    if ((await searchInput.count()) > 0) {
      await searchInput.fill('คำร้อง');
      await expect(searchInput).toHaveValue('คำร้อง');
    }
  });
});
