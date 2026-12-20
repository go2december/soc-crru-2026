import { test } from '@playwright/test';
import { expectHealthyPage } from '../fixtures/personas';

test.describe('Level 2 — Researcher & Chiang Rai Studies Journey @persona @journey', () => {
  test('can browse research database, journal, MOU, services, and startups', async ({ page }) => {
    test.setTimeout(90_000);
    const researchRoutes = [
      '/research/database',
      '/research/journal',
      '/research/mou',
      '/research/services',
      '/research/services/request',
      '/research/startups',
    ];
    for (const route of researchRoutes) {
      await test.step(`Visit ${route}`, async () => {
        await expectHealthyPage(page, route);
      });
    }
  });

  test('can browse Chiang Rai Studies sub-portals', async ({ page }) => {
    test.setTimeout(90_000);
    const crsRoutes = [
      '/chiang-rai-studies/about/history',
      '/chiang-rai-studies/activities',
      '/chiang-rai-studies/archive',
      '/chiang-rai-studies/articles',
      '/chiang-rai-studies/learning-sites',
      '/chiang-rai-studies/staff',
      '/chiang-rai-studies/contact',
    ];
    for (const route of crsRoutes) {
      await test.step(`Visit ${route}`, async () => {
        await expectHealthyPage(page, route);
      });
    }
  });

  test('can browse staff e-service and procurement notices', async ({ page }) => {
    test.setTimeout(60_000);
    for (const route of ['/eservice/staff', '/eservice/staff/forms', '/eservice/procurement']) {
      await test.step(`Visit ${route}`, async () => {
        await expectHealthyPage(page, route);
      });
    }
  });
});
