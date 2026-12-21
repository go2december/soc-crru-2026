import { expect, test, type Page } from '@playwright/test';

const TINY_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

const TINY_PDF = Buffer.from(
  '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Count 0/Kids[]>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF\n',
  'utf-8'
);

// Minimal ZIP/DOCX magic bytes header ("PK\x03\x04")
const TINY_DOCX = Buffer.from([
  0x50, 0x4b, 0x03, 0x04, 0x14, 0x00, 0x00, 0x00,
  0x08, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
]);

// Disguised Windows PE/EXE header ("MZ")
const FAKE_EXE = Buffer.from([0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00, 0x00, 0x00]);

async function signInAsDevAdmin(page: Page) {
  await page.goto('/admin/login', { waitUntil: 'load' });
  const devLoginBtn = page.getByRole('button', { name: /Developer Login/i });
  await expect(devLoginBtn).toBeVisible({ timeout: 10_000 });
  await devLoginBtn.click();
  await page.waitForURL(/\/admin\/dashboard/, { timeout: 25_000 });
}

test.describe('Comprehensive Media & Document Uploads @persona @admin @upload @security', () => {
  const apiBase = process.env.PLAYWRIGHT_API_URL || 'http://localhost:3001';

  test('can upload and delete a PDF attachment in News Create UI', async ({ page }) => {
    test.setTimeout(60_000);
    await signInAsDevAdmin(page);
    await page.goto('/admin/news/create', { waitUntil: 'load' }).catch(() => null);

    // Attachment input is the 3rd file input (after thumbnail and gallery)
    const attachmentInput = page.locator('input[type="file"]').nth(2);
    await expect(attachmentInput).toBeAttached({ timeout: 15_000 });

    const uploadPromise = page.waitForResponse(
      (res) => res.url().includes('/api/upload/news/attachment') && res.request().method() === 'POST',
      { timeout: 20_000 }
    );

    await attachmentInput.setInputFiles({
      name: 'uat-test-doc.pdf',
      mimeType: 'application/pdf',
      buffer: TINY_PDF,
    });

    const uploadRes = await uploadPromise;
    expect(uploadRes.status()).toBeLessThan(400);

    await expect(page.getByText('uat-test-doc.pdf')).toBeVisible({ timeout: 10_000 });

    const deletePromise = page.waitForResponse(
      (res) => res.url().includes('/api/upload/news') && res.request().method() === 'DELETE',
      { timeout: 20_000 }
    );
    await page.getByRole('button', { name: /^ลบ$/ }).first().click({ force: true });
    const deleteRes = await deletePromise;
    expect(deleteRes.status()).toBeLessThan(400);
  });

  test('document upload endpoints accept PDF & Word (.docx) per policy and clean up', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await signInAsDevAdmin(page);

    const pdfFile = { name: 'uat-test.pdf', mimeType: 'application/pdf', buffer: TINY_PDF };
    const docxFile = {
      name: 'uat-test.docx',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      buffer: TINY_DOCX,
    };

    const multiDocEndpoints = [
      { post: '/api/upload/news/attachment', del: '/api/upload/news' },
      { post: '/api/upload/programs', del: '/api/upload/programs' },
    ];

    for (const ep of multiDocEndpoints) {
      for (const file of [pdfFile, docxFile]) {
        const res = await page.request.post(`${apiBase}${ep.post}`, {
          multipart: { file },
        });
        expect(res.status(), `Failed upload ${file.name} to ${ep.post}`).toBeLessThan(400);
        const body = await res.json();
        const uploadedUrl = body.url || body.fileUrl;
        expect(uploadedUrl, `Missing url/fileUrl from ${ep.post}`).toBeTruthy();

        const delRes = await page.request.delete(`${apiBase}${ep.del}`, {
          data: { url: uploadedUrl },
        });
        expect(delRes.status(), `Failed cleanup on ${ep.del}`).toBeLessThan(400);
      }
    }

    // Procurement upload is intentionally PDF-only
    const procPdfRes = await page.request.post(`${apiBase}/api/upload/procurement`, {
      multipart: { file: pdfFile },
    });
    expect(procPdfRes.status()).toBeLessThan(400);
    const procBody = await procPdfRes.json();
    expect(procBody.fileUrl).toBeTruthy();
    const procDelRes = await page.request.delete(`${apiBase}/api/upload/procurement`, {
      data: { url: procBody.fileUrl },
    });
    expect(procDelRes.status()).toBeLessThan(400);

    const procDocxRes = await page.request.post(`${apiBase}/api/upload/procurement`, {
      multipart: { file: docxFile },
    });
    expect(procDocxRes.status()).toBe(400);
  });

  test('all remaining image upload endpoints accept PNG and clean up', async ({ page }) => {
    test.setTimeout(60_000);
    await signInAsDevAdmin(page);

    const imageEndpoints = [
      { post: '/api/upload/chiang-rai', del: '/api/upload/chiang-rai' },
      { post: '/api/upload/research', del: '/api/upload/research' },
      { post: '/api/upload/banner', del: '/api/upload/banner' },
      { post: '/api/upload/site-settings', del: '/api/upload/site-settings' },
      { post: '/api/upload/staff', del: null },
      { post: '/api/upload/course', del: null },
    ];

    for (const ep of imageEndpoints) {
      const res = await page.request.post(`${apiBase}${ep.post}`, {
        multipart: {
          file: { name: 'uat-pixel.png', mimeType: 'image/png', buffer: TINY_PNG },
        },
      });
      expect(res.status(), `Failed image upload to ${ep.post}`).toBeLessThan(400);
      const body = await res.json();
      expect(body.url, `Missing url from ${ep.post}`).toBeTruthy();

      if (ep.del) {
        const delRes = await page.request.delete(`${apiBase}${ep.del}`, {
          data: { url: body.url },
        });
        expect(delRes.status(), `Failed cleanup on ${ep.del}`).toBeLessThan(400);
      }
    }
  });

  test('rejects disguised executable binaries (magic bytes security check)', async ({ page }) => {
    test.setTimeout(60_000);
    await signInAsDevAdmin(page);

    const badPdfRes = await page.request.post(`${apiBase}/api/upload/news/attachment`, {
      multipart: {
        file: { name: 'evil.pdf', mimeType: 'application/pdf', buffer: FAKE_EXE },
      },
    });
    expect(badPdfRes.status()).toBe(400);

    const badImgRes = await page.request.post(`${apiBase}/api/upload/news`, {
      multipart: {
        file: { name: 'evil.png', mimeType: 'image/png', buffer: FAKE_EXE },
      },
    });
    expect(badImgRes.status()).toBe(400);
  });
});
