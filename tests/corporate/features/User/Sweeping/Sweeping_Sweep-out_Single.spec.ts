import { test, expect } from '@playwright/test';
import { corporateLogin } from '../../../helpers/corporate-login';
import { corporateLogout } from '../../../helpers/corporate-logout';
import { generateChallengeCode } from '../../../helpers/generator';

test.describe('Sweep Out', () => {

  test.describe('Sweep Out Positive Case', () => {

      const USER = { SINGLE: 1 };

    test('Maker - Create Sweep out', async ({ page, request }) => {
      await corporateLogin(page, USER.SINGLE);
      await page.getByRole('button', { name: 'Account Sweeping' }).click();
      await page.getByRole('button', { name: 'Sweep Out' }).click();
      await page.locator('label').filter({ hasText: 'Nominal' }).click();
      await page.getByRole('button', { name: 'Pilih Rekening' }).click();
      await page.getByRole('button', { name: 'Simpan' }).click();
      await page.locator('span').filter({ hasText: '301300008900Giro Per Pdd -' }).click();
      await page.getByRole('textbox', { name: 'Nominal' }).click();
      await page.getByRole('textbox', { name: 'Nominal' }).fill('10000');
      await page.getByRole('button', { name: 'Selanjutnya' }).click();
      await expect(page.getByRole('main')).toContainText('Konfirmasi');
      await expect(page.getByRole('main')).toContainText('Sweep Out');
      await page.getByRole('button', { name: 'Selanjutnya' }).click();
      await generateChallengeCode(page, request);
      await expect(page.getByRole('main')).toContainText('Resi Transaksi');
      await expect(page.getByRole('main')).toContainText('Transaksi Anda Berhasil');
      await expect(page.getByRole('main')).toContainText('Sweep Out');
      await page.getByRole('button', { name: 'Tutup' }).click();
      await corporateLogout(page);
    });

  })

  console.log('✅ Suite Sweep Out End');
});