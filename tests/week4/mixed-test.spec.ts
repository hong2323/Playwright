import {test, expect} from '@playwright/test';

test('Mixed Test', async ({ page, request }) => {
    const apiResponse = await request.get('https://jsonplaceholder.typicode.com/users/1');
    expect(apiResponse.status()).toBe(200);
    const apiData = await apiResponse.json();
    const userName = apiData.username;
    const userEmail = apiData.email;

    //Go to a page and fill form with API data
    await page.goto('https://the-internet.herokuapp.com/login', { waitUntil: 'domcontentloaded' });
    await page.fill('#username', userName);
    await page.fill('#password', userEmail);
    await page.click('button[type="submit"]');

    //Verify login error message
    const errorMessage = page.locator('#flash');
    await expect(errorMessage).toContainText('Your username is invalid!');
});

test('test', async ({page}) => {
     
})