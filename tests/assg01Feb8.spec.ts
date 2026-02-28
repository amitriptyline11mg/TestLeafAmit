
import { test } from '@playwright/test';

test('Launching redbus in Edge', async ({ browser }, testInfo) => {
  test.skip(testInfo.project.name !== 'Microsoft Edge', 'Run only in Microsoft Edge project');
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://www.redbus.in/');
  console.log('Title:', await page.title());
  console.log('URL:', page.url());
  await context.close();
});

test('flipkart in WebKit', async ({ browser }, testInfo) => {
  test.skip(testInfo.project.name !== 'webkit', 'run only in WebKit project');
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://www.flipkart.com/');
  console.log('Title:', await page.title());
  console.log('URL:', page.url());
  await context.close();
});