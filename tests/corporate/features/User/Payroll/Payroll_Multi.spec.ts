import { test, expect } from '@playwright/test';
import { corporateLogin } from '../../../helpers/corporate-login';
import { corporateLogout } from '../../../helpers/corporate-logout';
import { generateChallengeCode } from '../../../helpers/generator';

test.describe('Payroll Multi Auth', () => {

  const payrollGroup = `${Math.floor(Math.random() * 100000)}`;
  const USER = { MAKER: 2, APPROVER: 3, RELEASER: 4 };


  test.describe('Payroll Positive Case', () => {

test('Maker - Create Group Payroll', async ({ page, request }) => {
     await corporateLogin(page, USER.MAKER);
     await page.getByRole('button', { name: 'Pembayaran Gaji' }).click();
     await page.getByRole('button', { name: 'Sesama Mata Uang' }).click();
     await page.getByRole('tab', { name: 'Grup Pembayaran Gaji' }).click();
     await page.getByRole('button', { name: 'Buat List Pembayaran Gaji' }).click();
     await page.locator('#rc_select_0').click();
     await page.locator('.ant-select-item-option-content').nth(0).click(); // first
     await page.getByRole('textbox', { name: 'Nomor Rekening' }).click();
     await page.getByRole('textbox', { name: 'Nomor Rekening' }).fill('1401 3000 1982 7');
     await page.getByRole('textbox', { name: '100.000' }).click();
     await page.getByRole('textbox', { name: '100.000' }).fill('10000');
     await page.getByRole('textbox', { name: 'Berita' }).click();
     await page.getByRole('textbox', { name: 'Berita' }).fill('test');
     await page.getByRole('button', { name: 'Rekening Baru' }).click();
     await page.getByRole('textbox', { name: 'Nama Grup' }).click();
     await page.getByRole('textbox', { name: 'Nama Grup' }).fill(payrollGroup);
     await page.getByRole('button', { name: 'Simpan' }).click();
     await expect(page.getByRole('main')).toContainText(payrollGroup, { timeout: 30000 });
      await corporateLogout(page);
    });

     test('Maker - Create Transaction', async ({ page, request }) => {
      await corporateLogin(page, USER.MAKER);
      await page.getByRole('button', { name: 'Pembayaran Gaji' }).click();
      await page.getByRole('button', { name: 'Sesama Mata Uang' }).click();await page.getByRole('button', { name: 'Lakukan Transaksi' }).first().click();
      await page.getByRole('button', { name: 'Selanjutnya' }).click();
      await expect(page.getByRole('main')).toContainText('Konfirmasi');
      await expect(page.getByRole('main')).toContainText('Pembayaran Gaji');
      await page.getByRole('button', { name: 'Selanjutnya' }).click();
      await generateChallengeCode(page, request);
      await page.getByRole('button', { name: 'Lihat Detail' }).click();
      await expect(page.getByRole('main')).toContainText('Transaksi Sedang Menunggu Persetujuan');
      await expect(page.getByRole('main')).toContainText('Resi Transaksi');
      await page.getByRole('button', { name: 'Tutup' }).click();
      await corporateLogout(page);
    });

     test('Approver - Approve Transaction', async ({ page, request }) => {
      await corporateLogin(page, USER.APPROVER);
      await page.getByRole('button', { name: 'Daftar Tugas' }).click();
      await page.getByRole('button', { name: 'Pembayaran Gaji Sesama Mata' }).click();
      await page.getByRole('button', { name: 'Lihat Detail' }).first().click();
      await expect(page.getByRole('main')).toContainText('Pembayaran Gaji');
      await expect(page.getByRole('main')).toContainText('Konfirmasi');
      await page.getByRole('button', { name: 'Setuju' }).click();
      await generateChallengeCode(page, request);
      await page.getByRole('button', { name: 'Lihat Detail' }).click();
      await expect(page.getByRole('main')).toContainText('Transaksi Sedang Menunggu Persetujuan');
      await page.getByRole('button', { name: 'Tutup' }).click();
      await expect(page.getByRole('main')).toContainText('Disetujui');
      await corporateLogout(page);
    });

     test('Releaser - Release Transaction', async ({ page, request }) => {
      await corporateLogin(page, USER.RELEASER);
      await page.getByRole('button', { name: 'Daftar Tugas' }).click();
      await page.getByRole('button', { name: 'Pembayaran Gaji Sesama Mata' }).click();
      await page.getByRole('button', { name: 'Lihat Detail' }).first().click();
      await expect(page.getByRole('main')).toContainText('Pembayaran Gaji');
      await expect(page.getByRole('main')).toContainText('Konfirmasi');
      await page.getByRole('button', { name: 'Setuju' }).click();
      await generateChallengeCode(page, request);
      await page.getByRole('button', { name: 'Lihat Detail' }).click();
      await expect(page.getByRole('main')).toContainText('Transaksi Anda Berhasil');
      await page.getByRole('button', { name: 'Tutup' }).click();
      await expect(page.getByRole('main')).toContainText('Disetujui');
      await corporateLogout(page);
    });

    test('Maker - Delete Group Payroll', async ({ page, request }) => {
      await corporateLogin(page, USER.MAKER);
      await page.getByRole('button', { name: 'Pembayaran Gaji' }).click();
      await page.getByRole('button', { name: 'Sesama Mata Uang' }).click();
      await page.getByRole('tab', { name: 'Grup Pembayaran Gaji' }).click();
      await page.locator('.MuiButtonBase-root.MuiButton-root.MuiButton-text.MuiButton-textPrimary.MuiButton-sizeMedium.MuiButton-textSizeMedium.MuiButton-colorPrimary.MuiButton-disableElevation.a-button.text.sm').first().click();
      await page.getByRole('button', { name: 'Yakin' }).click();
      await corporateLogout(page);
    });

  })

  console.log('✅ Suite Payroll Multi Auth End');
});