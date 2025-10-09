import { test, expect } from '@playwright/test';
import { corporateLogin } from '../../../helpers/corporate-login';
import { corporateLogout } from '../../../helpers/corporate-logout';
import { generateChallengeCode } from '../../../helpers/generator';
import jsQR from 'jsqr';
import { PNG } from 'pngjs';

test.describe('Transfer Pidah Dana', () => {

  const USER = { SINGLE: 1 };
test('Transfer Pindah Dana - Single Auth', async ({ page, request }) => {
  await corporateLogin(page, USER.SINGLE);
  await page.getByRole('button', { name: 'Transfer' }).click();
  await page.getByRole('button', { name: 'Pindah Dana' }).click();
    //account for prod
  // await page.getByText('Tabungan orang kaya5460 1880').click();
  // await page.getByText('IRSALINA SANTI KHASA0006 2015 9018').click();
    //account for uat
  await page.getByText('Tabungan BTN Batara1401 5001').first().click();
  await page.getByText('Tabungan BTN Siap1401 5400 1995 4Rp').click();
  await page.getByRole('textbox', { name: '100.000' }).click();
  await page.getByRole('textbox', { name: '100.000' }).fill('10000');
  await page.locator('.MuiInputBase-root.MuiOutlinedInput-root.MuiInputBase-colorPrimary.MuiInputBase-formControl.MuiInputBase-multiline').click();
  await page.getByRole('textbox', { name: 'Opsional' }).fill('test');

  await page.getByRole('button', { name: 'Selanjutnya' }).click();
  await expect(page.getByRole('main')).toContainText('Konfirmasi');
  await page.getByRole('button', { name: 'Selanjutnya' }).click();

  await generateChallengeCode(page, request);

  await expect(page.getByRole('main')).toContainText('Resi Transaksi');
  await page.getByRole('button', { name: 'Tutup' }).click();

});

  test.afterEach(async ({ page }) => {
    await corporateLogout(page);
  });

  console.log('✅ Suite Transfer End');
});