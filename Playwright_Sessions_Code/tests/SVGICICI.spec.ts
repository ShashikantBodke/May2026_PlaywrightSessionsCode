import { test, Page, chromium, Browser, Locator } from '@playwright/test';

test("ICICI Prudential SVG Test ", async ({ page }) => {
    await page.goto("https://www.iciciprulife.com/insurance-guide/financial-planning-tools-calculators/power-compounding-calculator.html")
    await page.waitForURL(/.*power-compounding-calculator.html.*/);

    let element = page.locator(".highcharts-markers .highcharts-point");
    let out = await element.all();

    let count = 1;
    for (let c of out) {
        await c.hover(); //hover will trigger the element detection

        let box = await c.boundingBox();
        let x = box!.x + box!.width / 2;
        let y = box!.y + box!.height / 2;

        await page.mouse.move(x, y);
        console.log(count, ':', await page.locator('.highcharts-tooltip').textContent());
        await page.waitForTimeout(200);
        count++;
    }

    await page.pause();

});


test('all choices selection', async ({ page }) => {
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');

    await page.getByRole('textbox', { name: 'Select' }).nth(0).click();
    let allElements = await page.locator('span.comboTreeItemTitle').all();
    const count = allElements.length;
    console.log(count); //45

    for (let i = 0; i < 15; i++) { //0-14
        let ele = allElements[i];
        await ele.click();
        await page.waitForTimeout(300);
    }

});




test('Select activity type test ', async ({ page }) => {
    await page.goto('https://www1.aer.ca/pubdocs/#/application-query');
    await page.locator('#activityType').click();
    await page.waitForTimeout(5000);
    await page.getByText('Disposition', { exact: true }).click();   //failing at this line 

    await page.pause();
});



