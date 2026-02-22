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

    //verify text content
    console.log(await page.locator(".card-body a").first().textContent());
    console.log(await page.locator(".card-body a").nth(1).textContent());

    //Verify element visibility
    await expect(page.locator(".card-body a").first()).toBeVisible();
    await expect(page.locator(".card-body a").nth(1)).toBeVisible();

    //Get element text and log it
    const firstCardText = await page.locator(".card-body a").first().textContent();
    const secondCardText = await page.locator(".card-body a").nth(1).textContent();
    console.log("First Card Text: " + firstCardText);
    console.log("Second Card Text: " + secondCardText);

});






