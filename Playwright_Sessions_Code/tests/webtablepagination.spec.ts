
import { test, Page, chromium, Browser, Locator } from '@playwright/test';

test('webtable pagination with single selection test', async ({ page }) => {

    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    while (true) {

        let isUserPresent = await page.getByRole('cell', { name: 'john_doe' }).first().isVisible();
        if (isUserPresent) {
            //user is found on the 1st page:
            await page.locator('#dataTable tr').filter({ hasText: 'john_doe' }).first().locator('input[type="checkbox"]').check();
            break;
        }
        else {
            //ele is not present on the 1st page, pagination logic:
            //click on next icon
            let nextEle = page.getByRole('button', { name: '›' });
            await page.waitForTimeout(3000);
            await nextEle.click();//10th page

            let isDisabled = await nextEle.isDisabled();//true
            if (isDisabled) {
                //pagination is over....
                console.log('pagination is over.....');
                break;
            }
        }
    }

    await page.pause();

});




test('webtable pagination with multiple selection test', async ({ page }) => {

    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    while (true) {

        let allUserChecks = await page.locator('table#dataTable tr').filter({ hasText: 'john_doe' }).locator('input[type="checkbox"]').all();

        if (allUserChecks.length > 0) {
            for (let e of allUserChecks) {
                await e.check();
            }
        }
        //go the next page: pagination logic:
        let nextEle = page.getByRole('button', { name: '›' });
        let isDisabled = await nextEle.isDisabled();//true
        if (isDisabled) {
            //pagination is over....
            console.log('pagination is over.....');
            break;
        }
        await page.waitForTimeout(500);
        await nextEle.click();//10th page
    }

    await page.pause();

});
