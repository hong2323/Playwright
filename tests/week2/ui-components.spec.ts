import { test, expect } from '@playwright/test';
import { text } from 'node:stream/consumers';

test('UI component test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    //Dropdown/Select
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");
    await expect(dropdown).toHaveValue("consult");

    //Radio Buttons
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    console.log(await page.locator(".radiotextsty").last().isChecked());

    //Checkbox
    await page.locator("#terms").check();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    await expect(page.locator("#terms")).not.toBeChecked();

    //Child Windows/Tabs
    const documentLink = page.locator("a[href*='documents-request']");
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(),
    ])
    const text = await newPage.locator(".red").textContent();
    console.log(text);

    
    




    





});