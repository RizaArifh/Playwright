import { test, expect } from '@playwright/test';
import { corporateLogin } from '../../../helpers/corporate-login';
import { corporateLogout } from '../../../helpers/corporate-logout';
import { generateChallengeCode } from '../../../helpers/generator';

test.describe('Sweep Out', () => {

  test.describe('Sweep Out Positive Case', () => {

      const USER = { MAKER: 2, APPROVER: 3, RELEASER: 4 };

    test('Maker - Create Sweep out', async ({ page, request }) => {
      await corporateLogin(page, USER.MAKER);
      await page.getByRole('button', { name: 'Account Sweeping' }).click();
      await page.getByRole('button', { name: 'Sweep Out' }).click();
      await page.locator('label').filter({ hasText: 'Nominal' }).click();
      await page.getByRole('button', { name: 'Pilih Rekening' }).click();
      await page.getByRole('button', { name: 'Simpan' }).click();
      await page.getByRole('checkbox', { name: '1401880036014 Tab Bisnis Perorangan' }).check();
      await page.getByRole('textbox', { name: 'Nominal' }).click();
      await page.getByRole('textbox', { name: 'Nominal' }).fill('10000');
      await page.getByRole('button', { name: 'Selanjutnya' }).click();
      await expect(page.getByRole('main')).toContainText('Konfirmasi');
      await expect(page.getByRole('main')).toContainText('Sweep Out');
      await page.getByRole('button', { name: 'Selanjutnya' }).click();
      await generateChallengeCode(page, request);
      await expect(page.getByRole('main')).toContainText('Resi Transaksi');
      await expect(page.getByRole('main')).toContainText('Transaksi Sedang Menunggu Persetujuan');
      await expect(page.getByRole('main')).toContainText('Sweep Out');
      await page.getByRole('button', { name: 'Tutup' }).click();
      await corporateLogout(page);
    });

     test('Approver - Approve Sweep Out', async ({ page, request }) => {
      await corporateLogin(page, USER.APPROVER);
      await page.getByRole('button', { name: 'Daftar Tugas' }).click();
      await page.getByRole('button', { name: 'Account Sweeping', exact: true }).click();
      await page.getByRole('tab', { name: 'Sweep Out' }).click();
      await page.getByRole('button', { name: 'Lihat Detail' }).first().click();
      await expect(page.getByRole('main')).toContainText('Konfirmasi');
      await page.getByRole('button', { name: 'Setuju' }).click();
      await generateChallengeCode(page, request);
      await expect(page.getByRole('main')).toContainText('Resi Transaksi');
      await expect(page.getByRole('main')).toContainText('Transaksi Sedang Menunggu Persetujuan');
      await page.getByRole('button', { name: 'Tutup' }).click();
      await corporateLogout(page);
    });

     test('Relaser - Execute Sweep Out', async ({ page, request }) => {
      await corporateLogin(page, USER.RELEASER);
      await page.getByRole('button', { name: 'Daftar Tugas' }).click();
      await page.getByRole('button', { name: 'Account Sweeping', exact: true }).click();
      await page.getByRole('tab', { name: 'Sweep Out' }).click();
      await page.getByRole('button', { name: 'Lihat Detail' }).first().click();
      await expect(page.getByRole('main')).toContainText('Konfirmasi');
      await page.getByRole('button', { name: 'Setuju' }).click();
      await generateChallengeCode(page, request);
      await expect(page.getByRole('main')).toContainText('Resi Transaksi');
      await expect(page.getByRole('main')).toContainText('Transaksi Anda Berhasil');
      await page.getByRole('button', { name: 'Tutup' }).click();
      await corporateLogout(page);
    });

  })

  console.log('✅ Suite Sweep Out End');
});