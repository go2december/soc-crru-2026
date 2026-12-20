import { expect, test, type Page } from '@playwright/test';
import { UAT_PREFIX } from '../fixtures/personas';

async function signInAsChiangRaiAdmin(page: Page) {
  await page.goto('/chiang-rai-studies/admin/login', { waitUntil: 'load' });
  const devLoginBtn = page.getByRole('button', { name: /Developer Bypass/i });
  await expect(devLoginBtn).toBeVisible({ timeout: 10_000 });
  await devLoginBtn.click();
  await page.waitForURL(/\/chiang-rai-studies\/admin/, { timeout: 25_000 });
}

test.describe('Batch 5 — Chiang Rai Studies CRUD (Activities, Artifacts, Learning Sites) @persona @admin @crud @batch5', () => {
  const apiBase = process.env.PLAYWRIGHT_API_URL || 'http://localhost:3001';

  test('can create, verify, and clean up an Activity', async ({ page }) => {
    test.setTimeout(60_000);
    const title = `${UAT_PREFIX} กิจกรรมเชียงราย ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsChiangRaiAdmin(page);
      await page.goto('/chiang-rai-studies/admin/activities/create', { waitUntil: 'load' }).catch(() => null);

      const titleInput = page.locator('input[placeholder="ชื่อกิจกรรมหรือข่าวสาร"]');
      await expect(titleInput).toBeVisible({ timeout: 15_000 });
      await titleInput.fill(title);

      const editor = page.locator('.ql-editor').first();
      await expect(editor).toBeVisible({ timeout: 10_000 });
      await editor.click();
      await editor.fill('เนื้อหากิจกรรมทดสอบระบบ UAT');
      await editor.blur();

      const createPromise = page.waitForResponse(
        (res) => res.url().endsWith('/api/chiang-rai/activities') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await page.locator('form button[type="submit"]').first().click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await page.waitForURL(/\/chiang-rai-studies\/admin\/activities/, { timeout: 20_000 });
      await expect(page.getByText(title)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request
          .delete(`${apiBase}/api/chiang-rai/activities/${createdId}`)
          .catch(() => null);
      }
    }
  });

  test('can create, verify, and clean up an Artifact', async ({ page }) => {
    test.setTimeout(60_000);
    const title = `${UAT_PREFIX} อัตลักษณ์ ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsChiangRaiAdmin(page);
      await page.goto('/chiang-rai-studies/admin/artifacts/create', { waitUntil: 'load' }).catch(() => null);

      const titleInput = page.locator('input[placeholder="ชื่อข้อมูลอัตลักษณ์"]');
      await expect(titleInput).toBeVisible({ timeout: 15_000 });
      await titleInput.fill(title);

      const editor = page.locator('.ql-editor').first();
      await expect(editor).toBeVisible({ timeout: 10_000 });
      await editor.click();
      await editor.fill('เนื้อหาคลังข้อมูล 5 อัตลักษณ์ ทดสอบ UAT');
      await editor.blur();

      const createPromise = page.waitForResponse(
        (res) => res.url().endsWith('/api/chiang-rai/artifacts') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await page.locator('form button[type="submit"]').first().click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await page.waitForURL(/\/chiang-rai-studies\/admin\/artifacts/, { timeout: 20_000 });
      await expect(page.getByText(title)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request
          .delete(`${apiBase}/api/chiang-rai/artifacts/${createdId}`)
          .catch(() => null);
      }
    }
  });

  test('can create, verify, and clean up a Learning Site', async ({ page }) => {
    test.setTimeout(60_000);
    const title = `${UAT_PREFIX} แหล่งเรียนรู้ ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsChiangRaiAdmin(page);
      await page.goto('/chiang-rai-studies/admin/learning-sites/create', { waitUntil: 'load' }).catch(() => null);

      const titleInput = page.locator('form input[required]').first();
      await expect(titleInput).toBeVisible({ timeout: 15_000 });
      await titleInput.fill(title);

      const editor = page.locator('.ql-editor').first();
      await expect(editor).toBeVisible({ timeout: 10_000 });
      await editor.click();
      await editor.fill('เนื้อหาแหล่งเรียนรู้ทางวัฒนธรรม ทดสอบ UAT');
      await editor.blur();

      const createPromise = page.waitForResponse(
        (res) =>
          res.url().endsWith('/api/chiang-rai/learning-sites') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await page.locator('form button[type="submit"]').first().click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await page.waitForURL(/\/chiang-rai-studies\/admin\/learning-sites/, { timeout: 20_000 });
      await expect(page.getByText(title)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request
          .delete(`${apiBase}/api/chiang-rai/learning-sites/${createdId}`)
          .catch(() => null);
      }
    }
  });
});
