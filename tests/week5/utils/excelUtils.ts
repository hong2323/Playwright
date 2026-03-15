import * as XLSX from 'xlsx';
import fs from 'fs';

//Read excel file
export function readExcel(filePatch: string) {
    const workbook = XLSX.readFile(filePatch);
    return workbook;
}
//get the data
export function getSheetData(filePatch: string, sheetName: string) {
    const workbook = XLSX.readFile(filePatch);
    const sheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(sheet);
}
//Write data to excel
export function writeExcel(filePatch: string, sheetName: string, data: any[] ) {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    XLSX.writeFile(workbook, filePatch);
}
//update data
export function updateExcel(filePatch: string, sheetName: string, data: any[]){
    const workbook = XLSX.readFile(filePatch);
    const worksheet = XLSX.utils.json_to_sheet(data);
    workbook.Sheets[sheetName] = worksheet;
    XLSX.writeFile(workbook, filePatch);
}

