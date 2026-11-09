


//IIFE function: config file is not applicable

import { Browser, Page, chromium, firefox, webkit } from "playwright";

(async () => {
    let browser: Browser = await chromium.launch({ headless: false });

    //let browser: Browser = await chromium.launch({ channel: 'chromium', headless: false });//CFT
    //let browser: Browser = await chromium.launch({ channel: 'chrome', headless: false });
    //let browser: Browser = await chromium.launch({ channel: 'msedge', headless: false });
    //let browser: Browser = await chromium.launch({ headless: false, executablePath: '/Applications/Opera.app/Contents/MacOS/Opera' });
    //let browser: Browser = await chromium.launch({ headless: true, executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser' });

    //firefox: Nightly
    //let browser: Browser = await firefox.launch({ headless: false });

    //webkit: safari
    //let browser: Browser = await webkit.launch({ headless: false });

    let page: Page = await browser.newPage();
    await page.goto('https://www.amazon.com');
    await page.waitForTimeout(5000);
    let title: string = await page.title();
    console.log('title is: ', title);
    let url: string = page.url();
    console.log('url is: ', url);

    await page.waitForTimeout(5000);

    await browser.close();


})();