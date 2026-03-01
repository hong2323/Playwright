import {test, expect} from '@playwright/test';

test('Event Listeners', async ({ page }) => {
    let consoleMessage = '';
    let networkRequestUrl = '';
    let pageErrorMessage = false;

    // Listen for console messages
    page.on('console', msg => {
        consoleMessage = msg.text();
    });
    // Listen for network requests
    page.on('request', request => {
        networkRequestUrl = request.url();
    });
    // Listen for page errors
    page.on('pageerror', () => {
        pageErrorMessage = true;
    
    });
    await page.goto('https://example.com');
    // Trigger events
    await page.evaluate(() => {
        console.log('Hello Event Test');
    });

    //Capturing and verify events
    expect(consoleMessage).toBe('Hello Event Test');
    expect(networkRequestUrl).toContain('example.com');
    expect(pageErrorMessage).toBeFalsy();

});