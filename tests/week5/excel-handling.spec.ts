
import {test, expect} from '@playwright/test';
import { getSheetData, writeExcel } from './utils/excelUtils';


test('Excel Handling Test', async ({page}) => {
    const data: any = getSheetData('tests/test-data/loginData.xlsx', 'Sheet1');
    for (const row of data) {
        await page.goto('https://the-internet.herokuapp.com/login');
        await page.fill('#username', row.username);
        await page.fill('#password', row.password);
        await page.click('button[type="submit"]');

        const successMsg = await page.locator('#flash').isVisible();

    }
});
test('write test result', async ({page}) =>{
    const result = [
        {testName: 'Login Test', status: 'Passed'},
        {testName: 'Upload Test', status: 'Passed'},
    ];
    writeExcel('test-results/results.xlsx', 'Results', result);

});