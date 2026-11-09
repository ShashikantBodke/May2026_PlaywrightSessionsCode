import { test, expect, Page, chromium, Browser, webkit } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});


test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('get started link 2', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('get started link 3', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('google test', async ({ page }) => {
  // let browser: Browser = await chromium.launch({ channel: 'chrome', headless: false });//open browser
  //let browser: Browser = await webkit.launch({ headless: false });
  // let page: Page = await browser.newPage();//create a new page
  await page.goto('https://google.com'); //enter the url
  let title: string = await page.title();//get the title
  console.log(title);
  let pageUrl: string = page.url();//get the url
  console.log(pageUrl);

});




