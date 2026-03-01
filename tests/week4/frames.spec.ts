import {test, expect} from '@playwright/test';

test('Frames handling', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/iframe');

    //verify content outside the frame
    const header = page.locator('h3');
    await expect(header).toHaveText('An iFrame containing the TinyMCE WYSIWYG Editor');
    
    //vrify content inside the frame
    const frame = page.frameLocator('#mce_0_ifr');
    await frame.locator('#tinymce').fill('frame handling');
    await expect(frame.locator('#tinymce')).toHaveText('frame handling');

});
