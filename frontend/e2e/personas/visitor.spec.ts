import { expect, test } from '@playwright/test';
import {
  expectHealthyPage,
  expectNoHorizontalOverflow,
  PERSONAS,
} from '../fixtures/personas';

test.describe('Persona: Prospective Student & Public Visitor @smoke @persona', () => {
  test('can land on homepage and see faculty branding without errors', async ({ page }) => {
    await expectHealthyPage(page, '/');
    await expect(page).toHaveTitle(/.+/);
    await expect(page.locator('header, nav').first()).toBeVisible();
    await expect(page.locator('footer').first()).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });

  test('can browse core public discovery routes', async ({ page }) => {
    test.setTimeout(60_000);
    for (const route of PERSONAS.visitor.entryRoutes) {
      await test.step(`Visit ${route}`, async () => {
        await expectHealthyPage(page, route);
      });
    }
  });

  test('can explore student & research portals', async ({ page }) => {
    for (const route of PERSONAS.student.entryRoutes) {
      await test.step(`Visit ${route}`, async () => {
        await expectHealthyPage(page, route);
      });
    }
  });
});
