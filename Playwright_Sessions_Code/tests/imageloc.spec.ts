



import { test } from '@playwright/test';

test('element with placeholder test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register'); //enter the url
    await page.getByAltText('naveenopencart').highlight();
    await page.waitForTimeout(4000);
    await page.getByAltText('naveenopencart').click();

    await page.waitForTimeout(4000);

    //DOM: accessibility (browser): image
    //PW: getByRole....role = img

});



