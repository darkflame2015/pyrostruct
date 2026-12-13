import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { chromium } from 'playwright-core';

const root = resolve('out');
const origin = 'https://pyrostruct.test';
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
await mkdir('test-results', { recursive: true });

try {
  for (const width of [1440, 390, 320, 768]) {
    const page = await browser.newPage({
      viewport: { width, height: width > 800 ? 900 : 844 },
      reducedMotion: 'reduce',
    });
    page.setDefaultTimeout(5000);
    page.on('pageerror', error => errors.push(error.message));
    let conversions = 0;
    let submissions = 0;

    // Fulfil every request locally. No network traffic to production or payment providers.
    await page.route('**/*', route => {
      const { origin: host, pathname } = new URL(route.request().url());
      if (host === 'https://cdn.jsdelivr.net' && pathname.endsWith('/inr.json')) {
        conversions++;
        return route.fulfill({ json: { inr: { usd: 0.012, eur: 0.011, cad: 0.016 } } });
      }
      if (host !== origin) return route.abort();
      if (pathname === '/api/contact') {
        submissions++;
        return route.fulfill({ json: { message: 'Test accepted' } });
      }
      const path = resolve(root, '.' + pathname, pathname.endsWith('/') ? 'index.html' : '');
      if (!path.startsWith(root + sep)) return route.abort();
      return route.fulfill({ path });
    });

    for (const route of ['/', '/about/', '/services/', '/pricing/', '/contact/']) {
      await page.goto(origin + route, { waitUntil: 'networkidle' });
      const name = route.split('/')[1] || 'home';
      const dimensions = await page.evaluate(() => {
        const heading = document.querySelector('h1').getBoundingClientRect();
        const resources = performance.getEntriesByType('resource');
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          headingVisible: heading.top >= 0 && heading.bottom <= innerHeight,
          scripts: resources.filter(r => r.initiatorType === 'script').length,
          bytes: resources.reduce((sum, r) => sum + r.encodedBodySize, 0),
        };
      });
      console.log(name, width, dimensions);
      if (width >= 390) {
        await page.screenshot({ path: 'test-results/' + name + '-' + width + '.png', fullPage: true });
      }
      assert.equal(dimensions.overflow, 0, name + ' overflows at ' + width);
      assert.ok(dimensions.headingVisible, name + ' heading is outside the viewport');
      if (route === '/') {
        assert.equal(dimensions.scripts, 1);
        if (width < 900) {
          const toggle = page.locator('#nav-menu summary');
          await toggle.click();
          assert.ok(await page.locator('#nav-menu a').first().isVisible());
          await toggle.press('Escape');
          assert.ok(!await page.locator('#nav-menu a').first().isVisible());
        }
        await page.getByRole('button', { name: 'Terms & Conditions' }).click();
        await page.getByRole('dialog').waitFor();
        await page.getByRole('button', { name: 'I Understand' }).click();
        await page.getByRole('dialog').waitFor({ state: 'hidden' });
      }
      if (route === '/pricing/') {
        assert.equal(conversions, 0);
        await page.getByRole('button', { name: 'EUR', exact: true }).click();
        await page.getByText('€132', { exact: true }).waitFor();
        assert.equal(conversions, 1);
        await page.getByText('How long does a typical project take?').click();
        await page.getByText('Starter projects typically take', { exact: false }).waitFor();
      }
      if (route === '/contact/') {
        await page.getByLabel('Name', { exact: true }).fill('Site test');
        await page.getByLabel('Email', { exact: true }).fill('qa@example.test');
        await page.getByLabel('Subject', { exact: true }).selectOption('General Inquiry');
        await page.getByLabel('Message', { exact: true }).fill('Local form test');
        await page.getByRole('button', { name: 'Send message' }).click();
        await page.getByRole('button', { name: 'Message sent' }).waitFor();
        assert.equal(submissions, 1);
      }
    }
    await page.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
