// import { test, expect } from '@playwright/test';
// import { corporateLogin } from './helpers/corporate-login';
// import { corporateLogout } from './helpers/corporate-logout';


// test.describe('Dashboard Suite', () => {

//   console.log('✅ Suite Dashboard Start');
//   test.beforeEach(async ({ page }) => {
//   await corporateLogin(page);
//   });

// test('Transfer', async ({ page }) => {
//       await page.evaluate(() => {
//     document.body.style.zoom = "85%"; // 150% zoom
//     });
//   await page.getByRole('button', { name: 'Transfer' }).click();
//   await page.getByRole('button', { name: 'Pindah Dana' }).click();
//   await page.locator('div').filter({ hasText: /^Edit$/ }).first().click();
//   await page.getByText('Edit Nama alias').nth(1).click();
//   await page.getByRole('textbox', { name: '100.000' }).click();
//   await page.getByRole('textbox', { name: '100.000' }).fill('10.0000');
//   await page.locator('.MuiInputBase-root.MuiOutlinedInput-root.MuiInputBase-colorPrimary.MuiInputBase-formControl.MuiInputBase-multiline').click();
//   await page.getByRole('textbox', { name: 'Opsional' }).fill('test berita');
//   await page.getByRole('button', { name: 'Selanjutnya' }).click();
//   await expect(page.getByRole('main')).toContainText('Konfirmasi');
//   await page.getByRole('main').getByText('Pindah Dana').click();
//   await page.getByRole('button', { name: 'Selanjutnya' }).click();
//   await page.getByRole('textbox', { name: 'Please enter verification' }).fill('1');
//   await page.getByRole('textbox', { name: 'Digit 2' }).fill('2');
//   await page.getByRole('textbox', { name: 'Digit 3' }).fill('3');
//   await page.getByRole('textbox', { name: 'Digit 4' }).fill('4');
//   await page.getByRole('textbox', { name: 'Digit 5' }).fill('5');
//   await page.getByRole('textbox', { name: 'Digit 6' }).fill('6');
//   await page.getByText('Resi Transaksi').click();
//   await page.getByRole('button', { name: 'Tutup' }).click();
//   await page.getByRole('main').getByText('Ringkasan').click();

  
// });

 
//   test.afterEach(async ({ page }) => {
//     await corporateLogout(page);
//   });



//   console.log('✅ Suite Dashboard End');
// });