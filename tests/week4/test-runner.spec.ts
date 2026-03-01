import { test, expect } from '@playwright/test';

test('From authentication', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    //Fill username & password
    await page.locator('#username').fill('tomsmith');
    await page.locator('#password').fill('SuperSecretPassword!');

    //Click button login
    await page.locator('button[type="submit"]').click();
    const successMessage = page.locator('#flash');
    await expect(successMessage).toContainText('You logged into a secure area!');
    console.log('Message:', await successMessage.textContent());

});
//test.only - run only this test
// test.only('Dropdown page', async ({ page }) => {
//     await page.goto('https://the-internet.herokuapp.com/dropdown');
//     const dropdown = page.locator('#dropdown');

//     //Select option 1
//     await dropdown.selectOption('1');
//     await expect(dropdown).toHaveValue('1');

//     //Select option 1
//     await dropdown.selectOption('2');
//     await expect(dropdown).toHaveValue('2');
// });

//test.skip - skip this test
// test.fixme('Checkboxes page', async ({ page }) => {
//     await page.goto('https://the-internet.herokuapp.com/checkboxes');
//     const checkboxes = page.locator("input[type='checkbox']");

//     // Check first checkbox
//     await checkboxes.nth(0).check();
//     await expect(checkboxes.nth(0)).toBeChecked();

//     // Uncheck second checkbox
//     await checkboxes.nth(1).uncheck();
//     await expect(checkboxes.nth(1)).not.toBeChecked();
// });

// //test.skip - skip this test
// test.skip('Multiple Windows', async ({ page, context }) => {
//     await page.goto('https://the-internet.herokuapp.com/windows');

//     const [newPage] = await Promise.all([
//         context.waitForEvent('page'),
//          page.locator('a', { hasText: 'Click Here' }).click()
//     ]);

//     await newPage.waitForLoadState();
//     await expect(newPage.locator('h3')).toHaveText('New Window');
//     console.log('New Page:', await newPage.locator('h3').textContent());
// });

//npx playwright test --headed
//npx playwright test --project=chromium
//npx playwright test --workers=2

