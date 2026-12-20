import { expect, test, type Page } from '@playwright/test';
import { expectHealthyPage } from '../fixtures/personas';

// Valid 1x1 transparent PNG buffer for upload testing
const TINY_PNG_BUFFER = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

async function signInAsDevAdmin(page: Page) {
  await page.goto('/admin/login', { waitUntil: 'load' });
  const devLoginBtn = page.getByRole('button', { name: /Developer Login/i });
  await expect(devLoginBtn).toBeVisible({ timeout: 10_000 });
  await devLoginBtn.click();
  await page.waitForURL(/\/admin\/dashboard/, { timeout: 25_000 });
}

test.describe('Batch 6 — Media Upload & System Admin Pages @persona @admin @upload @system', () => {
  test('can upload a news thumbnail image and delete it cleanly', async ({ page }) => {
    test.setTimeout(60_000);
    await signInAsDevAdmin(page);
    await page.goto('/admin/news/create', { waitUntil: 'load' }).catch(() => null);

    const fileInput = page.locator('input[type="file"][accept="image/*"]').first();
    await expect(fileInput).toBeAttached({ timeout: 15_000 });

    const uploadPromise = page.waitForResponse(
      (res) => res.url().includes('/api/upload/news') && res.request().method() === 'POST',
      { timeout: 20_000 }
    );

    await fileInput.setInputFiles({
      name: 'uat-test-pixel.png',
      mimeType: 'image/png',
      buffer: TINY_PNG_BUFFER,
    });

    const uploadRes = await uploadPromise;
    expect(uploadRes.status()).toBeLessThan(400);

    const deleteBtn = page.getByRole('button', { name: /ลบรูปปก/ });
    await expect(deleteBtn).toBeVisible({ timeout: 10_000 });

    const deletePromise = page.waitForResponse(
      (res) => res.url().includes('/api/upload/news') && res.request().method() === 'DELETE',
      { timeout: 20_000 }
    );
    await deleteBtn.click({ force: true });
    const deleteRes = await deletePromise;
    expect(deleteRes.status()).toBeLessThan(400);
  });

  test('authenticated admin can open system & service management pages cleanly', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await signInAsDevAdmin(page);

    for (const route of [
      '/admin/site-settings',
      '/admin/users',
      '/admin/staff-services',
      '/admin/student-services',
      '/admin/staff/resume-requests',
      '/admin/profile',
    ]) {
      await test.step(`Visit ${route}`, async () => {
        await expectHealthyPage(page, route);
      });
    }
  });
});
