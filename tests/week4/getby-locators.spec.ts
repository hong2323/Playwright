import {test, expect} from '@playwright/test';

test('getBy locators', async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    //getByLabel
    await page.getByLabel("Check me out if you love IceCreams!").click();
    await page.getByLabel("Gender").selectOption("Female");

    //getByPlaceholder
    await page.getByPlaceholder("Password").fill("abc123");

    //getByRole
    await page.getByRole("button", {name: 'Submit'}).click();

    //getByText
    await page.getByText("Success! The Form has been submitted successfully!").isVisible();

});

test('getBy locators - practice', async ({ page }) => {
    await page.goto("https://playwright.dev/");
    await expect(
    page.getByAltText('Playwright logo').first()
  ).toBeVisible();
});


test('getByTitle', async ({ page }) => {
  await page.goto('https://www.w3schools.com/html/html_links.asp');
  const homeLink = page.getByTitle('Home');
  await expect(homeLink).toBeVisible();
});
