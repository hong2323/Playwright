import { test, expect } from '@playwright/test';
 
test('basic automation test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    //fill username & password
    await page.locator('#username').type("rahulshettyacademy");
    await page.locator("[type='password']").type("Learning@830$3mK2");

    //click on sign in button
    await page.locator("#signInBtn").click();

});






