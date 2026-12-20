import { expect, test, type Page } from '@playwright/test';
import { UAT_PREFIX } from '../fixtures/personas';

async function signInAsDevAdmin(page: Page) {
  await page.goto('/admin/login', { waitUntil: 'load' });
  const devLoginBtn = page.getByRole('button', { name: /Developer Login/i });
  await expect(devLoginBtn).toBeVisible({ timeout: 10_000 });
  await devLoginBtn.click();
  await page.waitForURL(/\/admin\/dashboard/, { timeout: 25_000 });
}

test.describe('Batch 4 — Faculty Admin CRUD (Staff, Journal, Admissions) @persona @admin @crud @batch4', () => {
  const apiBase = process.env.PLAYWRIGHT_API_URL || 'http://localhost:3001';

  test('can create, verify, and clean up a Staff Profile', async ({ page }) => {
    test.setTimeout(60_000);
    const firstName = `${UAT_PREFIX} ทดสอบ`;
    const lastName = `บุคลากร${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/staff', { waitUntil: 'load' }).catch(() => null);

      const addBtn = page.getByRole('button', { name: /เพิ่มบุคลากร/ }).first();
      await expect(addBtn).toBeVisible({ timeout: 15_000 });
      await addBtn.click({ force: true });

      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible({ timeout: 10_000 });

      const requiredInputs = dialog.locator('input[required]');
      await requiredInputs.nth(0).fill(firstName);
      await requiredInputs.nth(1).fill(lastName);

      // Select first available department if empty
      const deptSelect = dialog.locator('select[required]').first();
      const currentDept = await deptSelect.inputValue();
      if (!currentDept) {
        await deptSelect.selectOption({ index: 1 });
      }

      const createPromise = page.waitForResponse(
        (res) => res.url().endsWith('/api/staff') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await dialog.locator('button[type="submit"]').click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await expect(page.getByText(lastName)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request.delete(`${apiBase}/api/staff/${createdId}`).catch(() => null);
      }
    }
  });

  test('can create, verify, and clean up a Journal Editorial Member', async ({ page }) => {
    test.setTimeout(60_000);
    const name = `${UAT_PREFIX} กองบรรณาธิการ ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/journal', { waitUntil: 'load' }).catch(() => null);

      const addBtn = page.getByRole('button', { name: /เพิ่มกรรมการ/ }).first();
      await expect(addBtn).toBeVisible({ timeout: 15_000 });
      await addBtn.click({ force: true });

      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible({ timeout: 10_000 });

      await dialog.locator('input[placeholder*="จามรี"]').fill(name);
      await dialog.locator('input[placeholder*="บรรณาธิการ"]').fill('กองบรรณาธิการ');
      await dialog.locator('input[placeholder*="มหาวิทยาลัยราชภัฏเชียงราย"]').fill('CRRU Test');

      const createPromise = page.waitForResponse(
        (res) =>
          res.url().endsWith('/api/journal/editorial-board') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await dialog.locator('button[type="submit"]').click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await expect(page.getByText(name)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request
          .delete(`${apiBase}/api/journal/editorial-board/${createdId}`)
          .catch(() => null);
      }
    }
  });

  test('can create, verify, and clean up an Admissions Schedule', async ({ page }) => {
    test.setTimeout(60_000);
    const roundName = `${UAT_PREFIX} รอบรับสมัคร ${Date.now()}`;
    let createdId: string | null = null;

    try {
      await signInAsDevAdmin(page);
      await page.goto('/admin/admissions', { waitUntil: 'load' }).catch(() => null);

      const addBtn = page.getByRole('button', { name: /เพิ่มกำหนดการ|เพิ่มรอบ/ }).first();
      await expect(addBtn).toBeVisible({ timeout: 15_000 });
      await addBtn.click({ force: true });

      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible({ timeout: 10_000 });

      await dialog.locator('input[placeholder*="Portfolio"]').fill(roundName);
      const dateInputs = dialog.locator('input[type="date"]');
      await dateInputs.nth(0).fill('2026-01-01');
      await dateInputs.nth(1).fill('2026-02-01');

      const createPromise = page.waitForResponse(
        (res) =>
          res.url().endsWith('/api/admissions/schedules') && res.request().method() === 'POST',
        { timeout: 20_000 }
      );

      await dialog.locator('button[type="submit"]').click({ force: true });
      const res = await createPromise;
      expect(res.status()).toBeLessThan(400);

      const body = await res.json().catch(() => null);
      if (body?.id) createdId = String(body.id);

      await expect(page.getByText(roundName)).toBeVisible({ timeout: 15_000 });
    } finally {
      if (createdId) {
        await page.request
          .delete(`${apiBase}/api/admissions/schedules/${createdId}`)
          .catch(() => null);
      }
    }
  });
});
