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
    for (const route of ['/about/executive', '/about/structure', '/about/strategy', '/about/student-club', '/about/student-club/leaders']) {
      await test.step(`Visit ${route}`, async () => {
        await expectHealthyPage(page, route);
      });
    }

    await page.goto('/about/student-club', { waitUntil: 'domcontentloaded' });
    await expectNoHorizontalOverflow(page);
    await expect(
      page.getByText('แสดงตำแหน่ง รูปภาพ และหน้าที่ความรับผิดชอบของแกนนำแต่ละฝ่าย'),
    ).toHaveCount(0);
    await expect(page.locator('#leaders article').first()).toBeVisible();
    await expect(page.locator('#leaders').getByText('หัวหน้าฝ่ายวิชาการและประกันคุณภาพ')).toHaveCount(0);

    const leadersLink = page.locator('a[href="/about/student-club/leaders"]').first();
    await expect(leadersLink).toBeVisible();
    await leadersLink.click();
    await page.waitForURL('**/about/student-club/leaders');
    await expectNoHorizontalOverflow(page);
    await expect(page.getByText('ระดับที่ 1 • นายกสโมสรนักศึกษา')).toBeVisible();
    await expect(page.getByText('ระดับที่ 2 • รองนายก / อุปนายกสโมสรนักศึกษา')).toBeVisible();
    expect(await page.locator('main article').count()).toBeGreaterThanOrEqual(3);
    await expect(page.locator('main a[href="/about/student-club"]').first()).toBeVisible();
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
