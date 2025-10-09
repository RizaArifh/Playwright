import { test, expect } from '@playwright/test';
import { corporateLogin } from '../../helpers/corporate-login';
import { corporateLogout } from '../../helpers/corporate-logout';
import { randomAlphabet } from '../../helpers/generator';

test.describe.skip('Edit Profile Name', () => {

  console.log('✅ Suite Profile Start');
  test.beforeEach(async ({ page }) => {
  await corporateLogin(page, 1);
  }); 

  const randomName = `Test Edit ${randomAlphabet(6)}`;

  test('Should show profile', async ({ page }) => {
  await page.getByRole('button', { name: 'Profil' }).click();
  await page.getByRole('main').getByRole('button').click();
  await page.getByRole('textbox', { name: 'Nama Pengguna' }).click();
  await page.getByRole('textbox', { name: 'Nama Pengguna' }).fill('');
  await page.getByRole('textbox', { name: 'Nama Pengguna' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Nama Pengguna' }).fill('Test ');
  await page.getByRole('textbox', { name: 'Nama Pengguna' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Nama Pengguna' }).fill(randomName);
  await page.getByRole('button', { name: 'Simpan' }).click();
  await expect(page.getByRole('dialog')).toContainText('Ubah Profil BerhasilProfil anda sudah berhasil diubah, silahkan kembali ke halaman profil untuk melihat perubahan');
  await page.getByRole('button', { name: 'OK' }).click();
});

 test.afterEach(async ({ page }) => {
    await corporateLogout(page);
  });

  console.log('✅ Suite Profile End');

});