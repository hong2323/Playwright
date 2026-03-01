import {test, expect} from '@playwright/test';

test('Dialog handling', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Handle alert dialog
    page.once('dialog', dialog => dialog.accept());
    await page.locator('button', {hasText: 'Click for JS Alert'}).click();
    const alertMessage = page.locator('#result');
    await expect (alertMessage).toHaveText('You successfully clicked an alert');

    // Handle confirm dialog
    page.once('dialog', dialog => dialog.accept());
    await page.locator('button', { hasText: 'Click for JS Confirm' }).click();
    const confirmMessage = page.locator('#result');
    await expect (confirmMessage).toHaveText('You clicked: Ok');

    page.once('dialog', dialog => dialog.dismiss());
    await page.locator('button', { hasText: 'Click for JS Confirm' }).click();
    await expect (confirmMessage).toHaveText('You clicked: Cancel');

    // Handle prompt dialog
    page.once('dialog', dialog => dialog.accept('aa'));
    await page.locator('button', { hasText: 'Click for JS Prompt'}).click();
    const promptMessage = page.locator('#result');
    await expect(promptMessage).toHaveText('You entered: aa');

    page.once('dialog', dialog => dialog.dismiss());
    await page.locator('button', { hasText: 'Click for JS Prompt'}).click();
    await expect(promptMessage).toHaveText('You entered: null');
   
});