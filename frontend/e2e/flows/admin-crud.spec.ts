import { expect, test } from '@playwright/test';
import { UAT_PREFIX } from '../fixtures/personas';

test.describe('Persona: Faculty Admin — Login & News CRUD @persona @admin @crud', () => {
  test('can sign in via sandbox dev login, create news, verify it, and clean up', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    const apiBase = process.env.PLAYWRIGHT_API_URL || 'http://localhost:3001';
    const uniqueTitle = `${UAT_PREFIX} ทดสอบระบบข่าว ${Date.now()}`;
    let createdId: string | null = null;

    try {
      // 1. Sign in via sanctioned sandbox Dev Login button
      await page.goto('/admin/login', { waitUntil: 'load' });
      const devLoginBtn = page.getByRole('button', { name: /Developer Login/i });
      await expect(devLoginBtn).toBeVisible({ timeout: 10_000 });
      await devLoginBtn.click();

      await page.waitForURL(/\/admin\/dashboard/, { timeout: 25_000 });
      await expect(page.locator('body')).toBeVisible();

      // 2. Navigate to Create News and submit a [UAT-TEST] record
      await page.goto('/admin/news/create', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('heading', { name: /สร้างข่าวใหม่/ })).toBeVisible({
        timeout: 15_000,
      });

      const titleInput = page.locator('form input[required]').first();
      await titleInput.fill(uniqueTitle);

      const editor = page.locator('.ql-editor').first();
      await expect(editor).toBeVisible({ timeout: 10_000 });
      await editor.click();
      await editor.fill('เนื้อหาทดสอบระบบ UAT อัตโนมัติ (จะถูกลบหลังจบเทสต์)');

      const createResponsePromise = page.waitForResponse(
        (res) => res.url().includes('/api/news') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await editor.blur();
      await page.getByRole('button', { name: /บันทึกข่าว/ }).click({ force: true });
      const createResponse = await createResponsePromise;
      expect(createResponse.status()).toBeLessThan(400);

      const body = await createResponse.json().catch(() => null);
      if (body?.id) {
        createdId = String(body.id);
      }

      // 3. Verify redirect to /admin/news and visibility of created record
      await page.waitForURL(/\/admin\/news/, { timeout: 20_000 });
      await expect(page.getByText(uniqueTitle)).toBeVisible({ timeout: 15_000 });
    } finally {
      // 4. Clean up [UAT-TEST] record from sandbox database
      if (createdId) {
        await page.request.delete(`${apiBase}/api/news/${createdId}`).catch(() => null);
      }
    }
  });
});
