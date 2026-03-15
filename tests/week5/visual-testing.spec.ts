import {test, expect} from '@playwright/test';

test('full page screenshot', async ({page}) =>{
    await page.goto('https://playwright.dev');
    await expect(page).toHaveScreenshot({
        fullPage: true
    });
});

test('element screenshot', async ({page}) => {
    await page.goto('https://playwright.dev');
    const logo = page.locator('.navbar__title');
    await expect(logo).toHaveScreenshot();
});

test('compare screenshot', async ({page}) => {
    await page.goto('https://playwright.dev');
    await expect(page).toHaveScreenshot('homepage.png');
});

test('handle dynamic content', async ({page}) => {
    await page.goto('https://playwright.dev');
    await expect(page).toHaveScreenshot({
        mask: [
            page.locator('img'),
            page.locator('.timestamp')
        ]
    });
});

test('test diference view point', async ({page}) =>{
    await page.goto('https://playwright.dev');
    await page.setViewportSize({
        width: 375,
        height: 667
    });
    await expect(page).toHaveScreenshot();
});

