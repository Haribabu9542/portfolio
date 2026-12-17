import { test, expect, type Page } from '@playwright/test';

const SECTION_IDS = [
  'home', 'about', 'skills', 'projects', 'github',
  'experience', 'education', 'achievements', 'contact', 'footer',
];

/** Guard against the mobile horizontal-overflow bug: page must fit its viewport. */
async function assertNoHorizontalOverflow(page: Page, label: string) {
  const metrics = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(
    metrics.scroll,
    `${label}: horizontal overflow (scrollWidth ${metrics.scroll} > clientWidth ${metrics.client})`,
  ).toBeLessThanOrEqual(metrics.client + 1);
}

test.describe('Core layout (desktop + mobile)', () => {
  test('reveals all sections with no uncaught errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`console: ${m.text()}`);
    });

    await page.goto('/');
    await expect(page.locator('#home')).toBeVisible({ timeout: 10000 });
    for (const id of SECTION_IDS) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }

    // Ignore expected network failures (e.g. GitHub API blocked / rate-limited
    // in the offline CI sandbox) and other resource-load issues — we only care
    // about genuine JavaScript errors.
    const real = errors.filter(
      (e) => !/api\.github\.com|favicon|Failed to load resource|net::ERR|Failed to fetch|ERR_NAME_NOT_RESOLVED|40[0-9]/i.test(e),
    );
    expect(real, `Unexpected errors: ${real.join(' | ')}`).toEqual([]);
  });

  test('no horizontal overflow at this viewport (mobile-regression guard)', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(400);
    await assertNoHorizontalOverflow(page, 'base');
  });

  test('theme toggle switches light/dark background', async ({ page }) => {
    await page.goto('/');
    const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const before = await bg();
    await page.getByRole('button', { name: 'Toggle color theme' }).click();
    await page.waitForTimeout(500);
    const after = await bg();
    expect(after).not.toEqual(before);
  });
});

test.describe('Projects & modal', () => {
  test('filtering by Apache Kafka shows only the ICE project', async ({ page }) => {
    await page.goto('/');
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: 'Apache Kafka', exact: true }).click();
    await page.waitForTimeout(700); // allow exit animation to finish
    await expect(page.getByText('ICE — Real-Time Automotive IoT Platform')).toBeVisible();
    await expect(page.getByText('Reporting Dashboard')).toHaveCount(0);
  });

  test('modal opens and the X (Close) button closes it — regression for z-index bug', async ({ page }) => {
    await page.goto('/');
    await page.locator('#projects').scrollIntoViewIfNeeded();
    const card = page.getByRole('button', { name: /Reporting Dashboard/i }).first();
    await card.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Reporting Dashboard');

    // Click the X. Before the fix, the header content overlay intercepted the click.
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(dialog).toBeHidden({ timeout: 5000 });

    // Re-open and close via Escape to ensure it works repeatedly.
    await card.click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden({ timeout: 5000 });
  });
});

test.describe('Contact form', () => {
  test('empty submit surfaces validation errors', async ({ page }) => {
    await page.goto('/');
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: /Send Message/i }).click();
    await expect(page.getByText('Please enter your name.')).toBeVisible();
    await expect(page.getByText('Please enter your email.')).toBeVisible();
    await expect(page.getByText('Please add a subject.')).toBeVisible();
    await expect(page.getByText('Please write a message.')).toBeVisible();
  });

  test('invalid email is rejected', async ({ page }) => {
    await page.goto('/');
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.getByRole('textbox', { name: 'Your Name' }).fill('Test User');
    await page.getByRole('textbox', { name: 'Email' }).fill('not-an-email');
    await page.getByRole('textbox', { name: 'Subject' }).fill('Hello there');
    await page.getByRole('textbox', { name: 'Message' }).fill('This is a sufficiently long message body.');
    await page.getByRole('button', { name: /Send Message/i }).click();
    await expect(page.getByText('Enter a valid email address.')).toBeVisible();
  });
});

test.describe('Routing', () => {
  test('unknown route renders the 404 page', async ({ page }) => {
    await page.goto('/#/this-route-does-not-exist');
    await expect(page.getByText('Page not found')).toBeVisible();
    await expect(page.getByText('404', { exact: true })).toBeVisible();
  });
});

test.describe('Mobile navigation', () => {
  test('experience timeline cards remain readable on mobile', async ({ page }) => {
    if ((page.viewportSize()?.width ?? 0) > 600) test.skip();

    await page.goto('/');
    const card = page.locator('#experience .MuiPaper-root').first();
    await expect(card).toBeVisible();
    const bounds = await card.boundingBox();
    expect(bounds?.width).toBeGreaterThan((page.viewportSize()?.width ?? 0) * 0.7);
  });

  test('hamburger opens and closes the drawer', async ({ page }) => {
    await page.goto('/');
    const menuBtn = page.getByRole('button', { name: 'Open menu' });
    if (!(await menuBtn.isVisible())) test.skip(); // desktop has no hamburger

    await expect(menuBtn).toBeInViewport();
    await menuBtn.click();
    const drawerHeading = page.getByText('Menu', { exact: true });
    await expect(drawerHeading).toBeVisible();
    await page.getByRole('button', { name: 'Close menu' }).click();
    await expect(drawerHeading).toBeHidden();
    await assertNoHorizontalOverflow(page, 'mobile-drawer');
  });
});
