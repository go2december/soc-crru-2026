import { expect, test } from '@playwright/test';
import { expectHealthyPage, UAT_PREFIX } from '../fixtures/personas';

test.describe('Persona: Chiang Rai Studies — Public & Admin CRUD @persona @admin @crud', () => {
  test('can browse remaining Chiang Rai Studies about pages', async ({ page }) => {
    test.setTimeout(60_000);
    for (const route of [
      '/chiang-rai-studies/about/goals-mission',
      '/chiang-rai-studies/about/objectives',
      '/chiang-rai-studies/about/structure',
    ]) {
      await test.step(`Visit ${route}`, async () => {
        await expectHealthyPage(page, route);
      });
    }
  });

  test('can sign in via Chiang Rai dev login, create article, verify it, and clean up', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    const apiBase = process.env.PLAYWRIGHT_API_URL || 'http://localhost:3001';
    const uniqueTitle = `${UAT_PREFIX} บทความเชียงราย ${Date.now()}`;
    let createdId: string | null = null;

    try {
      // 1. Sign in via sanctioned sandbox Developer Bypass button
      await page.goto('/chiang-rai-studies/admin/login', { waitUntil: 'load' });
      const devLoginBtn = page.getByRole('button', { name: /Developer Bypass/i });
      await expect(devLoginBtn).toBeVisible({ timeout: 10_000 });
      await devLoginBtn.click();

      await page.waitForURL(/\/chiang-rai-studies\/admin/, { timeout: 25_000 });
      await expect(page.locator('body')).toBeVisible();

      // 2. Navigate to Create Article
      await page.goto('/chiang-rai-studies/admin/articles/create', { waitUntil: 'load' }).catch(() => null);
      const titleInput = page.locator('input[placeholder="ชื่อบทความวิชาการ"]');
      await expect(titleInput).toBeVisible({ timeout: 15_000 });
      await titleInput.fill(uniqueTitle);

      const editor = page.locator('.ql-editor').first();
      await expect(editor).toBeVisible({ timeout: 10_000 });
      await editor.click();
      await editor.fill('เนื้อหาบทความทดสอบระบบ UAT ศูนย์เชียงรายศึกษา');
      await editor.blur();

      // 3. Submit form and capture POST /api/chiang-rai/articles
      const createResponsePromise = page.waitForResponse(
        (res) => res.url().includes('/api/chiang-rai/articles') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await page.getByRole('button', { name: /บันทึกบทความ/ }).click({ force: true });
      const createResponse = await createResponsePromise;
      expect(createResponse.status()).toBeLessThan(400);

      const body = await createResponse.json().catch(() => null);
      if (body?.id) {
        createdId = String(body.id);
      }

      // 4. Verify redirect to /chiang-rai-studies/admin/articles and visibility of created record
      await page.waitForURL(/\/chiang-rai-studies\/admin\/articles/, { timeout: 20_000 });
      await expect(page.getByText(uniqueTitle)).toBeVisible({ timeout: 15_000 });

      // 5. Verify other Chiang Rai admin sub-module pages render cleanly while authenticated
      for (const adminRoute of [
        '/chiang-rai-studies/admin/activities/create',
        '/chiang-rai-studies/admin/artifacts/create',
        '/chiang-rai-studies/admin/learning-sites/create',
        '/chiang-rai-studies/admin/staff',
        '/chiang-rai-studies/admin/settings',
      ]) {
        await test.step(`Verify ${adminRoute}`, async () => {
          await expectHealthyPage(page, adminRoute);
        });
      }
    } finally {
      // 5. Clean up [UAT-TEST] record from sandbox database
      if (createdId) {
        await page.request
          .delete(`${apiBase}/api/chiang-rai/articles/${createdId}`)
          .catch(() => null);
      }
    }
  });
});
