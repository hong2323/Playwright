import {test, expect} from '@playwright/test';

test('trace Practice', async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator('form input[name="name"]').fill("John");
    await page.locator('input[name="email"]').fill("john@example.com");
    await page.getByLabel("Password").fill("abc123");
    await page.getByLabel("Check me out if you love IceCreams!").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByRole("button", {name: 'Submit'}).click();
    await expect(page.getByText("Success! The Form has been submitted successfully!")).toBeVisible();
});
 