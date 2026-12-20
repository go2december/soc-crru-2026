import { expect, type Page } from '@playwright/test';

export const UAT_PREFIX = '[UAT-TEST]';

export interface PersonaProfile {
  id: 'visitor' | 'student' | 'staff' | 'admin';
  label: string;
  role: 'GUEST' | 'STAFF' | 'EDITOR' | 'ADMIN';
  entryRoutes: string[];
}

export const PERSONAS: Record<PersonaProfile['id'], PersonaProfile> = {
  visitor: {
    id: 'visitor',
    label: 'Prospective Student / Public Visitor',
    role: 'GUEST',
    entryRoutes: ['/', '/news', '/about', '/about/staff', '/academics/short-courses'],
  },
  student: {
    id: 'student',
    label: 'Current Student / Researcher',
    role: 'GUEST',
    entryRoutes: ['/research', '/eservice', '/chiang-rai-studies'],
  },
  staff: {
    id: 'staff',
    label: 'Faculty Staff / Editor',
    role: 'STAFF',
    entryRoutes: ['/admin/login', '/admin/dashboard', '/admin/profile'],
  },
  admin: {
    id: 'admin',
    label: 'Faculty Admin',
    role: 'ADMIN',
    entryRoutes: ['/admin/login', '/admin/dashboard', '/admin/site-settings', '/chiang-rai-studies/admin/login'],
  },
};

/**
 * Navigates to a route and verifies there are no server errors (5xx),
 * uncaught page errors, or Next.js runtime error overlays.
 */
export async function expectHealthyPage(page: Page, path: string) {
  const pageErrors: string[] = [];
  const serverErrors: string[] = [];

  const onPageError = (err: Error) => pageErrors.push(err.message);
  const onResponse = (res: { status: () => number; url: () => string }) => {
    const url = res.url();
    // External mock images proxied via /_next/image return 500 in offline sandboxes
    const isExternalImageProxy = url.includes('/_next/image?url=http');
    if (res.status() >= 500 && !isExternalImageProxy) {
      serverErrors.push(`${res.status()} ${url}`);
    }
  };

  page.on('pageerror', onPageError);
  page.on('response', onResponse);

  try {
    let response = await page.goto(path, { waitUntil: 'domcontentloaded' }).catch(() => null);
    if (!response) {
      // Retry once if Next.js dev server triggered a Fast Refresh / compilation reload
      response = await page.goto(path, { waitUntil: 'domcontentloaded' });
    }
    expect(response, `No response for ${path}`).not.toBeNull();
    expect(response!.status(), `Unexpected HTTP status on ${path}`).toBeLessThan(400);

    await expect(page.locator('body')).toBeVisible();
    await expect(page.locator('[data-nextjs-dialog]')).toHaveCount(0);

    expect(pageErrors, `Uncaught page errors on ${path}`).toEqual([]);
    expect(serverErrors, `Server 5xx errors on ${path}`).toEqual([]);
  } finally {
    page.off('pageerror', onPageError);
    page.off('response', onResponse);
  }
}

/**
 * Verifies the page does not overflow horizontally on the current viewport.
 */
export async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth + 2;
  });
  expect(overflow, 'Horizontal overflow detected on current viewport').toBe(false);
}
