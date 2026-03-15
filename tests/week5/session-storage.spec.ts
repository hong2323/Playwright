import {test, expect} from '@playwright/test';

test('session storage', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com');
    //set token
    await page.evaluate(() => {
        sessionStorage.setItem('user', 'hong');
    });
    const value = await page.evaluate(() => 
    sessionStorage.getItem('user'));
    expect(value).toBe('hong');

});
test('get token', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com');
    await page.evaluate(() => {
        sessionStorage.setItem('token', '123456');
    });
    const token = await page.evaluate(() => {
        return sessionStorage.getItem('token');
    });
    expect(token).toBe('123456');
})

test('clear token', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com');
    await page.evaluate(() => {
        sessionStorage.setItem('cart', 'item1');
    });
    await page.evaluate(() => {
        sessionStorage.clear();
    });
    const value = await page.evaluate(() => {
        return sessionStorage.getItem('cart');
    });
    expect(value).toBeNull();
});

test('verify storage state', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com');
    await page.evaluate(() =>{
        sessionStorage.setItem('role', 'QA');
    });
    const storageLength = await page.evaluate(() =>{
        return sessionStorage.length;
    });
    expect(storageLength).toBeGreaterThan(0);

})