import { expect, test, type Page } from '@playwright/test';
import {
  expectHealthyPage,
  expectNoHorizontalOverflow,
  UAT_PREFIX,
} from '../fixtures/personas';

async function signInAsDevAdmin(page: Page) {
  await page.goto('/admin/login', { waitUntil: 'load' });
  const devLoginBtn = page.getByRole('button', { name: /Developer Login/i });
  await expect(devLoginBtn).toBeVisible({ timeout: 10_000 });
  await devLoginBtn.click();
  await page.waitForURL(/\/admin\/dashboard/, { timeout: 25_000 });
}

test.describe('Awards & Honors (Public + Auth Guard + Admin CRUD) @persona @admin @crud @awards', () => {
  const apiBase = process.env.PLAYWRIGHT_API_URL || 'http://localhost:3001';

  test('public /about/awards page loads cleanly without horizontal overflow', async ({
    page,
  }) => {
    await expectHealthyPage(page, '/about/awards');
    await expect(
      page.getByRole('heading', { name: /เชิดชูเกียรติและผลงานดีเด่น/ }),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'ผลงานดีเด่น' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'บุคลากรดีเด่น' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'นักศึกษาดีเด่น' })).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });

  test('unauthenticated visit to /admin/awards redirects to /admin/login', async ({
    page,
  }) => {
    await page.goto('/admin/awards', { waitUntil: 'load' });
    await page.waitForURL(/\/admin\/login/, { timeout: 15_000 });
  });

  test('can create student award with multiple recipients and advisor, verify public view, and clean up', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    const title = `${UAT_PREFIX} รางวัลนักศึกษาดีเด่น ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/awards', { waitUntil: 'load' });

      const addBtn = page
        .getByRole('button', { name: /เพิ่มรางวัล/ })
        .first();
      await expect(addBtn).toBeVisible({ timeout: 15_000 });
      await addBtn.click();

      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible({ timeout: 10_000 });

      await dialog.locator('#award-title').fill(title);
      await dialog.locator('#award-category').selectOption('STUDENT');

      // Fill first recipient
      const recipientInputs = dialog.getByPlaceholder(
        'ชื่อ-นามสกุล ผู้ได้รับรางวัล',
      );
      await recipientInputs.nth(0).fill('นายทดสอบ หนึ่ง');

      // Add second recipient
      await dialog.getByRole('button', { name: /เพิ่มผู้รับรางวัล/ }).click();
      await recipientInputs.nth(1).fill('นางสาวทดสอบ สอง');

      // Add advisor (manual)
      await dialog.getByRole('button', { name: /เพิ่มอาจารย์ที่ปรึกษา/ }).click();
      const advisorModeSelect = dialog
        .locator('select')
        .filter({ hasText: 'กรอกชื่อเอง (ภายนอก)' })
        .last();
      await advisorModeSelect.selectOption('manual');
      await dialog
        .getByPlaceholder('ชื่อ-นามสกุล อาจารย์')
        .first()
        .fill('ผศ.ดร.ที่ปรึกษา ทดสอบ');

      const createPromise = page.waitForResponse(
        (res) =>
          res.url().endsWith('/api/awards') && res.request().method() === 'POST',
        { timeout: 20_000 },
      );

      await dialog.locator('button[type="submit"]').click();
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await expect(page.getByText(title)).toBeVisible({ timeout: 15_000 });

      // Verify on public detail page
      if (createdId) {
        await expectHealthyPage(page, `/about/awards/${createdId}`);
        await expect(page.getByText('นายทดสอบ หนึ่ง')).toBeVisible();
        await expect(page.getByText('นางสาวทดสอบ สอง')).toBeVisible();
        await expect(page.getByText('ผศ.ดร.ที่ปรึกษา ทดสอบ')).toBeVisible();
      }
    } finally {
      if (createdId) {
        await page.request
          .delete(`${apiBase}/api/awards/${createdId}`)
          .catch(() => null);
      }
    }
  });
});
