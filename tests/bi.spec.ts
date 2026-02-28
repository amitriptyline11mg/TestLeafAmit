import { test, expect } from '@playwright/test';

test('Hello', async ({browser})=>{
      // BLCP
const context = await browser.newContext();
const page = await context.newPage();

})



test('Redbus-Edge', async ({ browser }, testInfo) => {
  test.skip(testInfo.project.name !== 'Microsoft Edge', 'Not MS Edge');
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.redbus.in/');

  console.log(page.url());
  console.log(await page.title());

  await context.close();
});

test('flipkart-WebKit', async ({ browser }, testInfo) => {
  test.skip(testInfo.project.name !== 'webkit', 'Not Webkit');
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.flipkart.com/');

  console.log(page.url());
  console.log(await page.title());

  await context.close();
});