
import {test, expect} from '@playwright/test';

test('Upload file', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/upload');
    await page.setInputFiles('#file-upload', 'tests/week5/test-file.txt');
    await page.click('#file-submit');
    
    await expect(page.locator('#uploaded-files')).toHaveText('test-file.txt');

});