import {test, expect} from '@playwright/test';
import fs, { read } from 'fs';
import path from 'path';

test('Download file', async ({page}) =>{
    await page.goto('https://the-internet.herokuapp.com/download');
    const download = page.waitForEvent('download');
    await page.click('text=some-file.txt');
    const downloadFile = await download;

    const filePath = path.join('downloads', downloadFile.suggestedFilename());
    await downloadFile.saveAs(filePath);

    expect(fs.existsSync(filePath)).toBeTruthy();
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    expect(fileContent.length).toBeGreaterThan(0);
    
});