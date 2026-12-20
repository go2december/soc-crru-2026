import { expect, test, type Page } from '@playwright/test';
import { UAT_PREFIX } from '../fixtures/personas';

async function signInAsDevAdmin(page: Page) {
  await page.goto('/admin/login', { waitUntil: 'load' });
  const devLoginBtn = page.getByRole('button', { name: /Developer Login/i });
  await expect(devLoginBtn).toBeVisible({ timeout: 10_000 });
  await devLoginBtn.click();
  await page.waitForURL(/\/admin\/dashboard/, { timeout: 25_000 });
}

test.describe('Batch 3 — Faculty Admin CRUD (Departments, Positions, Programs) @persona @admin @crud @batch3', () => {
  const apiBase = process.env.PLAYWRIGHT_API_URL || 'http://localhost:3001';

  test('can create, verify, and clean up a Department', async ({ page }) => {
    test.setTimeout(60_000);
    const nameTh = `${UAT_PREFIX} หน่วยงาน ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/departments', { waitUntil: 'load' }).catch(() => null);

      const addBtn = page.getByRole('button', { name: /เพิ่มหน่วยงานใหม่/ }).first();
      await expect(addBtn).toBeVisible({ timeout: 15_000 });
      await addBtn.click({ force: true });

      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible({ timeout: 10_000 });

      await dialog.locator('input[placeholder*="สาขาวิชาสังคมวิทยา"]').fill(nameTh);

      const createPromise = page.waitForResponse(
        (res) => res.url().endsWith('/api/departments') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await dialog.locator('button[type="submit"]').click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await expect(page.getByText(nameTh)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request.delete(`${apiBase}/api/departments/${createdId}`).catch(() => null);
      }
    }
  });

  test('can create, verify, and clean up an Academic Position', async ({ page }) => {
    test.setTimeout(60_000);
    const nameTh = `${UAT_PREFIX} ตำแหน่ง ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/positions', { waitUntil: 'load' }).catch(() => null);

      const addBtn = page.getByRole('button', { name: /เพิ่มข้อมูล/ }).first();
      await expect(addBtn).toBeVisible({ timeout: 15_000 });
      await addBtn.click();

      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible({ timeout: 10_000 });

      await dialog.locator('input[required]').first().fill(nameTh);

      const createPromise = page.waitForResponse(
        (res) =>
          (res.url().includes('/api/staff/academic-positions') ||
            res.url().includes('/api/staff/admin-positions')) &&
          res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await dialog.locator('button[type="submit"]').click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await expect(page.getByText(nameTh)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request
          .delete(`${apiBase}/api/staff/academic-positions/${createdId}`)
          .catch(() => null);
      }
    }
  });

  test('can create, verify, and clean up a Program', async ({ page }) => {
    test.setTimeout(60_000);
    const ts = Date.now();
    const code = `uat-${ts}`;
    const nameTh = `${UAT_PREFIX} หลักสูตร ${ts}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/programs/new', { waitUntil: 'load' }).catch(() => null);

      const codeInput = page.locator('input[placeholder*="social-sci"]');
      await expect(codeInput).toBeVisible({ timeout: 15_000 });
      await codeInput.fill(code);

      await page.locator('input[placeholder*="ศิลปศาสตรบัณฑิต"]').fill(nameTh);

      const createPromise = page.waitForResponse(
        (res) => res.url().endsWith('/api/programs') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await page.getByRole('button', { name: /บันทึกหลักสูตร/ }).click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await page.waitForURL(/\/admin\/programs/, { timeout: 20_000 });
      await expect(page.getByText(nameTh)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request.delete(`${apiBase}/api/programs/${createdId}`).catch(() => null);
      }
    }
  });
});
