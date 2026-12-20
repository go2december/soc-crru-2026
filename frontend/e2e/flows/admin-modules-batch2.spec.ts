import { expect, test, type Page } from '@playwright/test';
import { UAT_PREFIX } from '../fixtures/personas';

async function signInAsDevAdmin(page: Page) {
  await page.goto('/admin/login', { waitUntil: 'load' });
  const devLoginBtn = page.getByRole('button', { name: /Developer Login/i });
  await expect(devLoginBtn).toBeVisible({ timeout: 10_000 });
  await devLoginBtn.click();
  await page.waitForURL(/\/admin\/dashboard/, { timeout: 25_000 });
}

test.describe('Batch 2 — Faculty Admin CRUD (MOU, Short Courses, Banners) @persona @admin @crud @batch2', () => {
  const apiBase = process.env.PLAYWRIGHT_API_URL || 'http://localhost:3001';

  test('can create, verify, and clean up an MOU', async ({ page }) => {
    test.setTimeout(60_000);
    const title = `${UAT_PREFIX} MOU ความร่วมมือ ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/mou/create', { waitUntil: 'load' }).catch(() => null);

      const titleInput = page.locator('input[placeholder*="บันทึกข้อตกลง"], textarea[placeholder*="บันทึกข้อตกลง"]');
      await expect(titleInput).toBeVisible({ timeout: 15_000 });
      await titleInput.fill(title);

      const partnerInput = page.locator('input[placeholder*="องค์การบริหารส่วนจังหวัด"]');
      await partnerInput.fill('หน่วยงานทดสอบ UAT');

      const createPromise = page.waitForResponse(
        (res) => res.url().includes('/api/mous') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await page.locator('form button[type="submit"]').first().click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await page.waitForURL(/\/admin\/mou/, { timeout: 20_000 });
      await expect(page.getByText(title)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request.delete(`${apiBase}/api/mous/${createdId}`).catch(() => null);
      }
    }
  });

  test('can create, verify, and clean up a Short Course', async ({ page }) => {
    test.setTimeout(60_000);
    const title = `${UAT_PREFIX} หลักสูตรระยะสั้น ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/short-courses', { waitUntil: 'load' }).catch(() => null);

      const addBtn = page.getByRole('button', { name: /เพิ่มหลักสูตรใหม่|เพิ่มหลักสูตรแรก/ }).first();
      await expect(addBtn).toBeVisible({ timeout: 15_000 });
      await addBtn.click();

      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible({ timeout: 10_000 });

      const titleInput = dialog.locator('input[required]').first();
      await titleInput.fill(title);

      const urlInput = dialog.locator('input#lifelongUrl');
      await urlInput.fill('https://lifelong.crru.ac.th/course/detail/uat-test');

      const createPromise = page.waitForResponse(
        (res) => res.url().endsWith('/api/short-courses') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await dialog.locator('button[type="submit"]').click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await expect(page.getByText(title)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request.delete(`${apiBase}/api/short-courses/${createdId}`).catch(() => null);
      }
    }
  });

  test('can create, verify, and clean up a Banner slide', async ({ page }) => {
    test.setTimeout(60_000);
    const title = `${UAT_PREFIX} แบนเนอร์ ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/banners', { waitUntil: 'load' }).catch(() => null);

      const addBtn = page.getByRole('button', { name: /เพิ่มสไลด์ใหม่/ }).first();
      await expect(addBtn).toBeVisible({ timeout: 15_000 });
      await addBtn.click();

      const imageInput = page.locator('input[placeholder*="/uploads/banners"]');
      await expect(imageInput).toBeVisible({ timeout: 10_000 });
      await imageInput.fill('/images/cr-studies-logo.png');

      const titleInput = page.locator('input[placeholder*="หัวข้อสั้นกระชับ"]');
      await titleInput.fill(title);

      const createPromise = page.waitForResponse(
        (res) => res.url().endsWith('/api/banners') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await page.getByRole('button', { name: /บันทึกสไลด์/ }).click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await expect(page.getByText(title)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request.delete(`${apiBase}/api/banners/${createdId}`).catch(() => null);
      }
    }
  });
});
