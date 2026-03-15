import {test, expect} from '@playwright/test';

test('Intercept api request', async ({page}) => {
    await page.route('**/api/users**', route => {
        console.log('Intercepted api:', route.request().url());
        route.continue();
    });
    await page.goto('https://reqres.in/');
});

test('Mock api response', async ({page}) =>{
    await page.route('**/api/users/2', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                data: {
                    id: 2,
                    email: 'email@gmail.com',
                    first_name: 'John',
                    last_name: 'Doe'
                }
            })
        });
    });
    await page.goto('https://reqres.in/api/users/2');
});

test('verify request paramater', async ({page}) => {
    await page.goto('https://reqres.in/api/users?page=2');

    await page.route('**/api/users**', route =>{
        const url = route.request().url();
        expect(url).toContain('page=2');
        route.continue();
    });

});

test('verify request header', async ({page}) =>{
    await page.goto('https://reqres.in/api/users');
    await page.route('**/api/users**', route => {
        const headers = route.request().headers();
        expect(headers).toHaveProperty('accept');
        route.continue();
    });
});

test('modified response', async ({page}) =>{
    await page.route('**/api/users/2', async route =>{
        const response = await route.fetch();
        const body = await response.json();
        body.data.first_name = "ModifiedName";
        await route.fulfill({
            response,
            body: JSON.stringify(body)
        });
    });
    await page.request.get('https://reqres.in/api/users/2');
});

test('block request', async ({page}) =>{
    await page.route('**/*.{png,jpg,jpeg}', route => route.abort());
    await page.goto('https://reqres.in/');
});