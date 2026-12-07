import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';

const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], { stdio: 'inherit' });
let browser;
try {
  for (let i = 0; i < 100; i++) {
    try { if ((await fetch('http://127.0.0.1:4173')).ok) break; } catch {}
    if (i === 99) throw new Error('Preview server did not start');
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  let mode = 'success';
  let calls = 0;
  let release;
  const repo = { id: 1, name: 'project-' + 'long'.repeat(30), description: '<img src=x onerror=alert(1)>', language: null, html_url: 'https://github.com/Antei22/tripgo' };
  await page.route('https://api.github.com/users/Antei22/repos?*', async route => {
    calls++;
    const current = mode;
    if (current === 'loading') await new Promise(resolve => { release = resolve; });
    if (current === 'network') return route.abort();
    await route.fulfill({ status: current === 'rate' ? 403 : 200, contentType: 'application/json',
      body: JSON.stringify(current === 'empty' ? [] : current === 'malformed' ? {} : [repo]) });
  });
  async function status(text) {
    await page.waitForFunction(value => document.querySelector('#projects-status')?.textContent?.includes(value), text);
  }
  await page.goto('http://127.0.0.1:4173');
  await page.getByRole('link', { name: 'Открыть на GitHub' }).waitFor();
  assert.equal(await page.locator('#projects-list h3').textContent(), repo.name);
  assert.equal(await page.locator('#projects-list img').count(), 0, 'API text must not become HTML');
  assert.match(await page.locator('#projects-list').textContent(), /Язык не указан/);
  assert.equal(await page.locator('#projects-list a').getAttribute('href'), repo.html_url);
  assert.equal(await page.locator('#projects-list p').textContent(), repo.description);
  await page.locator('img').evaluateAll(images => images.forEach(img => { img.loading = 'eager'; }));
  await page.waitForFunction(() => [...document.images].every(img => img.complete && img.naturalWidth > 0));
  assert.equal(await page.locator('img').evaluateAll(images => images.every(img => img.complete && img.naturalWidth > 0)), true, 'Images must load');
  const beforeTheme = await page.locator('body').evaluate(body => body.classList.contains('dark-theme'));
  await page.locator('#theme-button').click();
  assert.equal(await page.locator('body').evaluate(body => body.classList.contains('dark-theme')), !beforeTheme);
  await page.reload();
  await page.getByRole('link', { name: 'Открыть на GitHub' }).waitFor();
  assert.equal(await page.locator('body').evaluate(body => body.classList.contains('dark-theme')), !beforeTheme);
  await page.locator('#basket-button').click();
  await page.locator('#basket-button').click();
  assert.match(await page.locator('#basket-result').textContent(), /2/);
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'Horizontal overflow at ' + width);
  }
  mode = 'empty';
  await page.locator('#projects-refresh').click();
  await status('Ничего не найдено');
  assert.equal(await page.locator('#projects-list article').count(), 0);
  mode = 'rate';
  await page.locator('#projects-refresh').click();
  await status('ограничил');
  mode = 'malformed';
  await page.locator('#projects-refresh').click();
  await status('неожиданный');
  mode = 'loading';
  await page.locator('#projects-refresh').click();
  await status('Загрузка');
  assert.equal(await page.locator('#projects-refresh').isDisabled(), true);
  await page.waitForFunction(() => document.querySelector('#projects-list')?.getAttribute('aria-busy') === 'true');
  while (!release) await new Promise(resolve => setTimeout(resolve, 10));
  release();
  await page.getByRole('link', { name: 'Открыть на GitHub' }).waitFor();
  mode = 'network';
  await page.locator('#projects-refresh').click();
  await status('подключение');
  mode = 'success';
  await page.getByRole('button', { name: 'Повторить', exact: true }).click();
  await page.getByRole('link', { name: 'Открыть на GitHub' }).waitFor();
  assert.ok(calls >= 7);
  assert.equal(await page.locator('a[href="../../index.html"]').count(), 1);
  assert.equal(await page.locator('a[href="../../index.html#team"]').count(), 1);
  // A deliberately aborted request may log a browser network error; application errors must not occur.
  assert.deepEqual(errors.filter(error => !/ERR_FAILED|403|Failed to load resource/.test(error)), []);
  console.log('PASS: projects, safe text, loading, empty, HTTP/network errors, retry, theme persistence, score, images and mobile layout');
} finally {
  await browser?.close();
  server.kill('SIGTERM');
}
