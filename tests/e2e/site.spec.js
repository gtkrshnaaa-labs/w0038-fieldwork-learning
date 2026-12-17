const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const ROOT = path.resolve(__dirname, '../..');
const POSTS = ['how-much-tutoring-is-too-much', 'what-a-first-session-looks-like', 'helping-with-homework-without-hovering'];

async function imagesLoaded(page) {
  await page.evaluate(() => { document.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; }); });
  await expect.poll(() => page.$$eval('img', (imgs) => imgs.every((i) => i.complete && i.naturalWidth > 0)), { timeout: 7000 }).toBe(true);
}

test('home renders workbook hero, stats, steps, subjects, tutors, quotes, and notes', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Learning');
  await expect(page.locator('.fw-stats div')).toHaveCount(4);
  await expect(page.locator('.step-grid li')).toHaveCount(3);
  await expect(page.locator('.mini-subject')).toHaveCount(4);
  await expect(page.locator('.tutor-chip')).toHaveCount(3);
  await expect(page.locator('.sticky-quote')).toHaveCount(2);
  await expect(page.locator('.note-teaser')).toHaveCount(2);
  await imagesLoaded(page);
  expect(errors).toEqual([]);
});

test('subject stage filters update cards, count, and reset', async ({ page }) => {
  await page.goto('/pages/subjects.html');
  await expect(page.locator('.subject-card')).toHaveCount(6);
  await page.locator('[data-stage="Primary"]').click();
  await expect(page.locator('.subject-card:not([hidden])')).toHaveCount(3);
  await expect(page.locator('#subject-count')).toHaveText('Showing 3 of 6 subjects');
  await expect(page.locator('[data-stage="Primary"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-stage="Exams"]').click();
  await expect(page.locator('.subject-card:not([hidden])')).toHaveCount(3);
  await page.locator('[data-stage="All"]').click();
  await expect(page.locator('.subject-card:not([hidden])')).toHaveCount(6);
  await expect(page.locator('.subject-card').nth(0).locator('a.btn')).toHaveAttribute('href', 'pages/plan.html?subject=maths');
});

test('plan builder updates subject, format, sessions, goals, and monthly estimate', async ({ page }) => {
  await page.goto('/pages/plan.html');
  await expect(page.locator('#summary-subject')).toHaveText('Maths');
  await expect(page.locator('#summary-total')).toHaveText('$168');
  await page.locator('#plan-subject').selectOption('english');
  await page.locator('#plan-year').selectOption('Year 10 to 11');
  await page.locator('input[name="format"][value="In person at the library"]').check();
  await page.locator('input[name="sessions"][value="6"]').check();
  await page.locator('input[name="goal"][value="Build confidence"]').check();
  await page.locator('input[name="goal"][value="Exam technique"]').check();
  await expect(page.locator('#summary-subject')).toHaveText('English & Writing');
  await expect(page.locator('#summary-year')).toHaveText('Year 10 to 11 / In person at the library');
  await expect(page.locator('#summary-format')).toHaveText('In person at the library / $52 per session');
  await expect(page.locator('#summary-sessions')).toHaveText('6 sessions a month');
  await expect(page.locator('#summary-goals')).toContainText('Build confidence, Exam technique');
  await expect(page.locator('#summary-total')).toHaveText('$312');
  await expect(page.locator('#summary-note')).toContainText('second weekly check-in');
});

test('plan builder validates contact and goals then persists confirmation', async ({ page }) => {
  await page.goto('/pages/plan.html');
  await page.locator('.plan-summary button[type="submit"]').click();
  await expect(page.locator('#plan-result')).toBeHidden();
  await expect(page.locator('#plan-status')).toContainText('learner first name');
  await page.locator('#plan-student').fill('Nell');
  await page.locator('#plan-email').fill('parent@example.com');
  await page.locator('.plan-summary button[type="submit"]').click();
  await expect(page.locator('#plan-result')).toBeHidden();
  await expect(page.locator('#plan-status')).toContainText('at least one goal');
  await page.locator('input[name="goal"][value="Catch up on gaps"]').check();
  await page.locator('input[name="sessions"][value="8"]').check();
  await page.locator('.plan-summary button[type="submit"]').click();
  await expect(page.locator('#plan-result')).toBeVisible();
  await expect(page.locator('#plan-result')).toContainText('Nell');
  await expect(page.locator('#plan-result')).toContainText('$336');
  await expect(page.locator('#plan-result')).toContainText('FW-2026-');
  await page.reload();
  await expect(page.locator('#plan-result')).toBeVisible();
  await expect(page.locator('#plan-result')).toContainText('Nell');
});

test('subject query parameter preselects the learning plan subject', async ({ page }) => {
  await page.goto('/pages/plan.html?subject=science');
  await expect(page.locator('#plan-subject')).toHaveValue('science');
  await expect(page.locator('#summary-subject')).toHaveText('Sciences');
  await expect(page.locator('#summary-total')).toHaveText('$168');
});

test('tutors page lists four profiles, principles, and library details', async ({ page }) => {
  await page.goto('/pages/tutors.html');
  await expect(page.locator('.tutor-profile')).toHaveCount(4);
  await expect(page.locator('.principle-grid article')).toHaveCount(3);
  await expect(page.locator('.tutor-facts div')).toHaveCount(4);
  await expect(page.locator('.library-callout a[href^="mailto:"]')).toBeVisible();
  await imagesLoaded(page);
});

test('notes index lists three notes and article renders prose with related card', async ({ page }) => {
  await page.goto('/pages/notes.html');
  await expect(page.locator('.note-row')).toHaveCount(3);
  await page.goto('/pages/notes/how-much-tutoring-is-too-much.html');
  await expect(page.locator('h1')).toHaveText('How much tutoring is too much?');
  await expect(page.locator('.article-prose p')).toHaveCount(2);
  await expect(page.locator('.article-prose blockquote')).toBeVisible();
  await expect(page.locator('.article-aside a.btn')).toHaveAttribute('href', 'pages/plan.html');
});

test('subjects page lists every focus and subject count', async ({ page }) => {
  await page.goto('/pages/subjects.html');
  await expect(page.locator('.subject-card')).toHaveCount(6);
  await expect(page.locator('.subject-card').nth(4)).toContainText('Study Skills');
  await expect(page.locator('.subject-card').nth(4).locator('.session-list li')).toHaveCount(4);
  await imagesLoaded(page);
});

test('all routes render and internal links resolve', async ({ page }) => {
  const routes = ['index.html', 'pages/subjects.html', 'pages/tutors.html', 'pages/plan.html', 'pages/notes.html', ...POSTS.map((slug) => `pages/notes/${slug}.html`)];
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const route of routes) {
    await page.goto('/' + (route === 'index.html' ? '' : route));
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.title()).not.toBe('');
    await expect(page.locator('.site-footer a[href="https://github.com/gtkrshnaaa"]')).toBeVisible();
    const links = await page.$$eval('a[href]', (nodes) => nodes.map((n) => ({ raw: n.getAttribute('href'), absolute: n.href })));
    for (const link of links) {
      if (!link.raw || link.raw.startsWith('#') || link.raw.startsWith('mailto:')) continue;
      const resolved = new URL(link.absolute);
      if (resolved.origin !== new URL(page.url()).origin) continue;
      const local = path.join(ROOT, decodeURIComponent(resolved.pathname));
      expect(fs.existsSync(local), `broken link ${link.raw} on ${route}`).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test('responsive layouts avoid overflow and axe checks pass', async ({ page }) => {
  test.setTimeout(70000);
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1280, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const route of ['/', '/pages/subjects.html', '/pages/tutors.html', '/pages/plan.html']) {
      await page.goto(route);
      await imagesLoaded(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `overflow on ${route} at ${viewport.width}px`).toBeLessThanOrEqual(1);
    }
  }
  const routes = ['/', '/pages/subjects.html', '/pages/tutors.html', '/pages/plan.html', '/pages/notes.html', '/pages/notes/what-a-first-session-looks-like.html'];
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
    expect(results.violations, `axe violations on ${route}: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
  }
  await page.goto('/pages/plan.html');
  await page.locator('#plan-student').fill('Nell');
  await page.locator('#plan-email').fill('parent@example.com');
  await page.locator('input[name="goal"][value="Build confidence"]').check();
  await page.locator('.plan-summary button[type="submit"]').click();
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  expect(results.violations, `axe plan confirmation: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
});
