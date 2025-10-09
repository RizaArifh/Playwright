import { test, expect } from '@playwright/test';
import { corporateLogin } from '../../../helpers/corporate-login';
import { corporateLogout } from '../../../helpers/corporate-logout';
import { generateChallengeCode } from '../../../helpers/generator';

test.describe('Transfer Pidah Dana', () => {

    const USER = { MAKER: 2, APPROVER: 3, RELEASER: 4 };

  test.describe('Pinda Dana Positive Case', () => {

    test('Maker - Create Transaction', async ({ page, request }) => {
      await corporateLogin(page, USER.MAKER);
      console.log('Klik tombol Transfer');
      await page.getByRole('button', { name: 'Transfer' }).click();
      await page.getByRole('button', { name: 'Pindah Dana' }).click();
      // await page.getByText('Tab Bisnis Perorangan 5460 1880 0002 98').first().click();
      // await page.getByText('Tabungan BTN Batara - Tanpa Bunga6201 5901 8889 9Rp').click();
      await page.getByText('Tab Bisnis Perorangan 1401 8800 3600 6Rp').first().click();
      await page.getByText('Tab Bisnis Perorangan 1401 8800 3601 4Rp').nth(1).click();
      await page.getByRole('textbox', { name: '100.000' }).click();
      await page.getByRole('textbox', { name: '100.000' }).fill('1');
      await page.locator('.MuiInputBase-root.MuiOutlinedInput-root.MuiInputBase-colorPrimary.MuiInputBase-formControl.MuiInputBase-multiline').click();
      await page.getByRole('textbox', { name: 'Opsional' }).fill('test automation');
      await page.getByRole('button', { name: 'Selanjutnya' }).click();
      await expect(page.getByRole('main')).toContainText('Konfirmasi');
      await expect(page.getByRole('main')).toContainText('Pindah Dana');
      await page.getByRole('button', { name: 'Selanjutnya' }).click();

      await generateChallengeCode(page, request);

      await expect(page.getByRole('main')).toContainText('Transaksi Sedang Menunggu Persetujuan');
      await expect(page.getByRole('main')).toContainText('Resi Transaksi');
      await page.getByRole('button', { name: 'Tutup' }).click();
      await corporateLogout(page);
    });

     test('Approver - Approve Transaction', async ({ page, request }) => {
      await corporateLogin(page, USER.APPROVER);
      await page.getByRole('button', { name: 'Daftar Tugas' }).click();
      await page.getByRole('button', { name: 'Transfer', exact: true }).click();
      await page.getByRole('button', { name: 'Lihat Detail' }).first().click();
      await expect(page.getByRole('main')).toContainText('Konfirmasi');
      await page.getByRole('button', { name: 'Setuju' }).click();
      await generateChallengeCode(page, request);
      
      await expect(page.getByRole('main')).toContainText('Resi Transaksi');
      await expect(page.getByRole('main')).toContainText('Transaksi Sedang Menunggu Persetujuan');
      await page.getByRole('button', { name: 'Tutup' }).click();
      await corporateLogout(page);
    });

     test('Relaser - Execute Transaction', async ({ page, request }) => {
      await corporateLogin(page, USER.RELEASER);
      await page.getByRole('button', { name: 'Daftar Tugas' }).click();
      await page.getByRole('button', { name: 'Transfer', exact: true }).click();
      await page.getByRole('button', { name: 'Lihat Detail' }).first().click();
      await expect(page.getByRole('main')).toContainText('Konfirmasi');
      await page.getByRole('button', { name: 'Setuju' }).click();
      await generateChallengeCode(page, request);
      
      await expect(page.getByRole('main')).toContainText('Transaksi Anda Berhasil');
      await expect(page.getByRole('main')).toContainText('Resi Transaksi');
      await page.getByRole('button', { name: 'Tutup' }).click();
      await corporateLogout(page);
    });

  })

  console.log('✅ Suite Transfer Pidah dana End');
});