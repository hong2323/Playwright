import { test } from '@playwright/test';

test('test setup', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://example.com');

});


    