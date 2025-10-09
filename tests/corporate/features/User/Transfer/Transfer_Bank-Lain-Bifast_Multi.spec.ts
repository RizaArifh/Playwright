import { test, expect } from '@playwright/test';
import { corporateLogin } from '../../../helpers/corporate-login';
import { corporateLogout } from '../../../helpers/corporate-logout';
import { generateChallengeCode } from '../../../helpers/generator';

test.describe.skip('Transfer Bank Lain - Bifast', () => {

    const USER = { MAKER: 2, APPROVER: 3, RELEASER: 4 };

  test.describe('BiFast Positive Case', () => {

    test('Maker - Create Transaction', async ({ page, request }) => {
      test.setTimeout(120000);
      await corporateLogin(page, USER.MAKER);
      console.log('Klik tombol Transfer');
      await page.getByRole('button', { name: 'Transfer' }).click();
      await page.getByRole('button', { name: 'Bank Lain' }).click();
      // await page.getByText('Tab Bisnis Perorangan 5460').first().click();
      // await page.getByText('Tabungan BTN Batara - Tanpa Bunga6201 5901 8889 9Rp').click();
      await page.getByText('Tab Bisnis Perorangan 1401 8800 3603 0Rp').click();
      await page.locator('div').filter({ hasText: /^Pilih Tipe Transfer$/ }).nth(1).click();
      await page.locator('div').filter({ hasText: /^BI-FASTLimit transaksi Rp 1 - Rp 250\.000\.000, limit harian Rp 250\.000\.000$/ }).first().click();
      await page.getByRole('textbox', { name: '100.000' }).click();
      await page.getByRole('textbox', { name: '100.000' }).fill('1.0000');
      await page.locator('div').filter({ hasText: /^Pilih Bank Tujuan$/ }).nth(1).click();
      await page.getByRole('searchbox', { name: 'Pencarian' }).fill('danamo');
      await page.getByText('BANK DANAMON INDONESIA').click();
      await page.getByRole('textbox', { name: 'Masukkan Rekening Tujuan' }).click();
      await page.getByRole('textbox', { name: 'Masukkan Rekening Tujuan' }).fill('003600634160');
      await page.getByRole('button', { name: 'Tambah Rekening' }).click();
      await page.locator('div').filter({ hasText: /^Pilih Tujuan Transaksi$/ }).nth(1).click();
      await page.locator('div').filter({ hasText: /^Pemindahan Kekayaan$/ }).nth(2).click();
      await page.locator('.MuiInputBase-root.MuiOutlinedInput-root.MuiInputBase-colorPrimary.MuiInputBase-formControl.MuiInputBase-multiline').click();
      await page.getByRole('textbox', { name: 'Opsional' }).fill('test');
      await page.getByRole('button', { name: 'Selanjutnya' }).click();
      await page.getByText('Konfirmasi').click();
      await page.getByRole('main').getByText('Bank Lain').click();
      await page.getByRole('button', { name: 'Selanjutnya' }).click();
      await generateChallengeCode(page, request);
      await page.getByText('Transaksi Sedang Menunggu Persetujuan').click();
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
      test.setTimeout(120000);
      await corporateLogin(page, USER.RELEASER);
      await page.getByRole('button', { name: 'Daftar Tugas' }).click();
      await page.getByRole('button', { name: 'Transfer', exact: true }).click();
      await page.getByRole('button', { name: 'Lihat Detail' }).first().click();
      await expect(page.getByRole('main')).toContainText('Konfirmasi');
      await page.getByRole('button', { name: 'Setuju' }).click();
      await generateChallengeCode(page, request);
      await page.getByText('Transaksi Anda Berhasil').click();
      await page.getByText('Resi Transaksi').click();
      await page.getByRole('button', { name: 'Tutup' }).click();
      await corporateLogout(page);
    });

  })

  console.log('✅ Suite Transfer Bifast End');
});