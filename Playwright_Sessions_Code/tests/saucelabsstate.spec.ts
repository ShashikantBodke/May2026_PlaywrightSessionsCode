
import { test, expect, Page, chromium, Browser, webkit } from '@playwright/test';

// test('login state test', async ({ page }) => {
//     await page.goto('https://www.saucedemo.com/');
//     await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
//     await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
//     await page.getByRole('button', { name: 'Login' }).click();
//     await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();

//     await page.context().storageState({ path: 'saucestate.json' });
// });


test.use({ storageState: 'saucestate.json' });
test('cart test', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/cart.html');
    await page.pause();

});