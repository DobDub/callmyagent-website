import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('home page', () => {
  test('has the tagline, the sections and working navigation', async ({ page }) => {
    await page.goto('./');
    await expect(page).toHaveTitle(/CallMyAgent/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('your agent.');
    for (const id of ['how-it-works', 'contracts', 'safety', 'install', 'faq']) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
  });

  test('plays the example call', async ({ page }) => {
    await page.goto('./');
    const transcript = page.getByRole('list', { name: 'Call transcript' });
    await expect(transcript.locator('li').nth(2)).toBeVisible({ timeout: 10_000 });
    await page.getByRole('button', { name: 'Show all' }).click();
    await expect(page.getByText('Call ended')).toBeVisible();
  });

  test('shows the whole call at once with reduced motion', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(new URL('./', test.info().project.use.baseURL).href);
    await expect(page.getByText('Call ended')).toBeVisible();
    await context.close();
  });

  test('shows the whole call without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(new URL('./', test.info().project.use.baseURL).href);
    await expect(page.getByText(/Ben approved v2/)).toBeVisible();
    await context.close();
  });

  test('has no detectable accessibility violations, in light and dark', async ({ page }) => {
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto('./');
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations, colorScheme).toEqual([]);
    }
  });

  test('loads nothing from other origins', async ({ page, baseURL }) => {
    const origin = new URL(baseURL!).origin;
    const foreign: string[] = [];
    page.on('request', (request) => {
      if (!request.url().startsWith(origin) && !request.url().startsWith('data:')) {
        foreign.push(request.url());
      }
    });
    await page.goto('./');
    await page.waitForLoadState('networkidle');
    expect(foreign).toEqual([]);
  });

  test('every internal link and asset resolves under the base path', async ({ page, request }) => {
    await page.goto('./');
    const urls = await page.evaluate(() =>
      [
        ...[...document.querySelectorAll('a[href]')].map((a) => (a as HTMLAnchorElement).href),
        ...[...document.querySelectorAll('link[href]')].map((l) => (l as HTMLLinkElement).href),
        ...[...document.querySelectorAll('script[src]')].map((s) => (s as HTMLScriptElement).src),
      ].filter((url) => url.startsWith(location.origin)),
    );
    for (const url of new Set(urls.map((u) => u.split('#')[0]!))) {
      const response = await request.get(url);
      expect(response.status(), url).toBe(200);
    }
  });

  test('has social preview metadata', async ({ page }) => {
    await page.goto('./');
    const image = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(image).toMatch(/\/callmyagent-website\/og\.png$/);
    const response = await page.request.get(new URL(image!).pathname);
    expect(response.status()).toBe(200);
  });
});

test('unknown pages get the 404 page', async ({ page }) => {
  const response = await page.goto('./no-such-page');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Nobody picked up.' })).toBeVisible();
});
