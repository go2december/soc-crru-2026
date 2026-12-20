import { expect, test, type Page } from '@playwright/test';
import { UAT_PREFIX } from '../fixtures/personas';

async function signInAsDevAdmin(page: Page) {
  await page.goto('/admin/login', { waitUntil: 'load' });
  const devLoginBtn = page.getByRole('button', { name: /Developer Login/i });
  await expect(devLoginBtn).toBeVisible({ timeout: 10_000 });
  await devLoginBtn.click();
  await page.waitForURL(/\/admin\/dashboard/, { timeout: 25_000 });
}

test.describe('Batch 1 — Faculty Admin CRUD (Research, Academic Services, Procurement) @persona @admin @crud @batch1', () => {
  const apiBase = process.env.PLAYWRIGHT_API_URL || 'http://localhost:3001';

  test('can create, verify, and clean up a Research Project', async ({ page }) => {
    test.setTimeout(60_000);
    const title = `${UAT_PREFIX} โครงการวิจัย ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/research/create', { waitUntil: 'load' }).catch(() => null);

      const titleInput = page.locator('form input[required]').first();
      await expect(titleInput).toBeVisible({ timeout: 15_000 });
      await titleInput.fill(title);

      const createPromise = page.waitForResponse(
        (res) => res.url().includes('/api/research/projects') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await page.locator('form button[type="submit"]').first().click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await page.waitForURL(/\/admin\/research/, { timeout: 20_000 });
      await expect(page.getByText(title)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request.delete(`${apiBase}/api/research/projects/${createdId}`).catch(() => null);
      }
    }
  });

  test('can create, verify, and clean up an Academic Service', async ({ page }) => {
    test.setTimeout(60_000);
    const title = `${UAT_PREFIX} บริการวิชาการ ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/academic-services/create', { waitUntil: 'load' }).catch(() => null);

      const titleInput = page.locator('input[placeholder*="โครงการส่งเสริม"]');
      await expect(titleInput).toBeVisible({ timeout: 15_000 });
      await titleInput.fill(title);

      const createPromise = page.waitForResponse(
        (res) => res.url().includes('/api/academic-services') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await page.locator('form button[type="submit"]').first().click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await page.waitForURL(/\/admin\/academic-services/, { timeout: 20_000 });
      await expect(page.getByText(title)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request.delete(`${apiBase}/api/academic-services/${createdId}`).catch(() => null);
      }
    }
  });

  test('can create, verify, and clean up a Procurement Notice', async ({ page }) => {
    test.setTimeout(60_000);
    const title = `${UAT_PREFIX} ประกาศจัดซื้อจัดจ้าง ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/procurement/create', { waitUntil: 'load' }).catch(() => null);

      const fiscalYearInput = page.locator('input[placeholder="เช่น 2568"]');
      await expect(fiscalYearInput).toBeVisible({ timeout: 15_000 });
      if (!(await fiscalYearInput.inputValue())) {
        await fiscalYearInput.fill('2568');
      }

      const titleInput = page.locator('textarea[placeholder*="จ้างเหมาปรับปรุง"], input[placeholder*="จ้างเหมาปรับปรุง"]');
      await titleInput.fill(title);

      const budgetInput = page.locator('input[placeholder="0.00"]').first();
      await budgetInput.fill('50000');

      const createPromise = page.waitForResponse(
        (res) => res.url().includes('/api/procurement') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await page.locator('form button[type="submit"]').first().click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await page.waitForURL(/\/admin\/procurement/, { timeout: 20_000 });
      await expect(page.getByText(title)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request.delete(`${apiBase}/api/procurement/${createdId}`).catch(() => null);
      }
    }
  });
});
