



import { test, Page, chromium, Browser, Locator } from '@playwright/test';


// test.use({
//     viewport: { height: 600, width: 800 }
// })

test('right context click test', async ({ page }) => {

    //page.setViewportSize({ width: 500, height: 600 });

    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');

    await page.getByText('right click me', { exact: true }).click({ button: 'right' });



    await page.pause();

});