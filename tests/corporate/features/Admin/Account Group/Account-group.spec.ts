import { test, expect } from '@playwright/test';
import { corporateLogin } from '../../../helpers/corporate-login';
import { corporateLogout } from '../../../helpers/corporate-logout';

test.describe('Account Group Test', () => {

  // const groupNameReject = `Automation ${Math.floor(Math.random() * 100000)}`;
  // const groupNameApprove = `Automation ${Math.floor(Math.random() * 100000)}`;

  let groupNameApprove: string; // declare variable
  let groupNameReject: string; // declare variable

  test.beforeAll(async () => {
    // generate name once for this whole describe
    groupNameApprove = `Auto ${Math.floor(Math.random() * 100000)}`;
    groupNameReject = `Auto ${Math.floor(Math.random() * 100000)}`;
    console.log('Generated group name:', groupNameApprove);
  });

  const ADMIN = { MAKER: 5, APPROVER: 6 };

  test.describe('Create Reject Account Group', () => {

    test('Admin Maker - Create Account Group', async ({ page }) => {
      await corporateLogin(page, ADMIN.MAKER );
      await page.getByRole('button', { name: 'Pengaturan Rekening' }).click();
      await page.getByRole('button', { name: 'Pengelompokan Rekening' }).click();
      await page.getByRole('button', { name: 'Tambah Kelompok Baru' }).click();
      await page.getByRole('textbox', { name: 'Masukkan Nama Kelompok' }).fill(groupNameReject);
      await page.getByRole('button', { name: 'Tambah Rekening Baru' }).click();
      await page.getByRole('checkbox', { name: 'Pilih Semua Rekening' }).check();
      await page.getByRole('button', { name: 'Simpan' }).click();
      await page.locator('#custom-button-3').nth(1).click();
      await page.getByRole('menuitem', { name: 'Utama' }).click();
      await page.getByRole('button', { name: 'Simpan' }).click();
      await page.getByRole('button', { name: 'OK' }).click();
      await corporateLogout(page);
    });

    test('Admin Approver - Reject Task Account Group', async ({ page }) => {
      await corporateLogin(page, ADMIN.APPROVER);
      await page.getByRole('button', { name: 'Daftar Tugas' }).click();
      await page.getByRole('button', { name: 'Pengaturan Rekening' }).click();
      await page.waitForSelector(`text=${groupNameReject}`);
      const card = page.locator('div.MuiCardContent-root', { hasText: groupNameReject });
      await card.getByRole('button', { name: 'Lihat Detail' }).click();
      await page.getByRole('button', { name: 'Tolak' }).click();
      await expect(page.getByRole('dialog')).toContainText('Apakah anda yakin ingin menolak kelompok ini ?');
      await page.getByRole('button', { name: 'Ya' }).click();
      await expect(page.getByRole('dialog')).toContainText('Kelompok Berhasil Ditolak');
      await page.getByRole('button', { name: 'OK' }).click();
      await expect(page.getByLabel('Pengelompokan')).toContainText('Ditolak');
      await corporateLogout(page);
    });

  });

  test.describe('Create Approve Account Group', () => {

    test('Admin Maker - Create Account Group', async ({ page }) => {
      await corporateLogin(page, ADMIN.MAKER);
      await page.getByRole('button', { name: 'Pengaturan Rekening' }).click();
      await page.getByRole('button', { name: 'Pengelompokan Rekening' }).click();
      await page.getByRole('button', { name: 'Tambah Kelompok Baru' }).click();
      await page.getByRole('textbox', { name: 'Masukkan Nama Kelompok' }).fill(groupNameApprove);
      await page.getByRole('button', { name: 'Tambah Rekening Baru' }).click();
      await page.getByRole('checkbox', { name: 'Pilih Semua Rekening' }).check();
      await page.getByRole('button', { name: 'Simpan' }).click();
      await page.locator('#custom-button-3').nth(1).click();
      await page.getByRole('menuitem', { name: 'Utama' }).click();
      await page.getByRole('button', { name: 'Simpan' }).click();
      await page.getByRole('button', { name: 'OK' }).click();
      await corporateLogout(page);
    });

    test('Admin Approver - Approve Task Account Group', async ({ page }) => {
      await corporateLogin(page, ADMIN.APPROVER);
      await page.getByRole('button', { name: 'Daftar Tugas' }).click();
      await page.getByRole('button', { name: 'Pengaturan Rekening' }).click();
      await page.waitForSelector(`text=${groupNameApprove}`);
      const card = page.locator('div.MuiCardContent-root', { hasText: groupNameApprove });
      await card.getByRole('button', { name: 'Lihat Detail' }).click();
      await page.getByRole('button', { name: 'Setuju', exact: true }).click();
      await expect(page.getByRole('dialog')).toContainText('Kelompok Berhasil Disetujui');
      await page.getByRole('button', { name: 'OK' }).click();
      await expect(page.getByLabel('Pengelompokan')).toContainText('Disetujui');
      await corporateLogout(page);
    });

  });

  test.describe('Edit Approve Account Group', () => {

    test('Admin Maker - Edit Account Group', async ({ page }) => {
      await corporateLogin(page, ADMIN.MAKER);
      await page.getByRole('button', { name: 'Pengaturan Rekening' }).click();
      await page.getByRole('button', { name: 'Pengelompokan Rekening' }).click();
      await page.getByRole('button', { name: groupNameApprove }).click();
      await page.locator('#customized-button').nth(3).click();
      await page.getByRole('menuitem', { name: 'Edit' }).click();
      await page.getByRole('textbox', { name: 'Masukkan Nama Kelompok' }).click();
      await page.getByRole('textbox', { name: 'Masukkan Nama Kelompok' }).fill(`${groupNameApprove} edit`);
      await page.locator('#custom-button-3').first().click();
      await page.getByRole('menuitem', { name: 'Hapus' }).click();
      await page.getByRole('button', { name: 'Ya' }).click();
      await page.getByRole('button', { name: 'Simpan' }).click();
      await expect(page.getByRole('dialog')).toContainText('Perubahan Kelompok Rekening Menunggu Persetujuan');
      await page.getByRole('button', { name: 'OK' }).click();
      await corporateLogout(page);
    });

    test('Admin Approver - Approve Task Edit Account Group', async ({ page }) => {
      await corporateLogin(page, ADMIN.APPROVER);
      await page.getByRole('button', { name: 'Daftar Tugas' }).click();
      await page.getByRole('button', { name: 'Pengaturan Rekening' }).click();
      await page.waitForSelector(`text=${groupNameApprove} edit`);
        const card = page.locator('div.MuiCardContent-root', { hasText: `${groupNameApprove} edit` });
        await card.getByRole('button', { name: 'Lihat Detail' }).click();
      await page.getByRole('button', { name: 'Setuju', exact: true }).click();
      await expect(page.getByRole('dialog')).toContainText('Kelompok Berhasil Disetujui');
      await page.getByRole('button', { name: 'OK' }).click();
      await expect(page.getByLabel('Pengelompokan')).toContainText('Disetujui');
      await corporateLogout(page);
    });

  });

  test.describe('Delete Account Group', () => {

    test('Admin Maker - Delete Account Group', async ({ page }) => {
      await corporateLogin(page, ADMIN.MAKER);
      await page.getByRole('button', { name: 'Pengaturan Rekening' }).click();
      await page.getByRole('button', { name: 'Pengelompokan Rekening' }).click();
      await page.getByRole('button', { name: `${groupNameApprove} edit` }).click();
      await page.locator('#customized-button').nth(3).click();
      await page.getByRole('menuitem', { name: 'Hapus' }).click();
      await expect(page.getByRole('dialog')).toContainText('Apakah Anda Yakin Ingin Menghapus Kelompok Ini ?');
      await page.getByRole('button', { name: 'Ya' }).click();
      await expect(page.getByRole('dialog')).toContainText('Hapus Kelompok Rekening Menunggu Persetujuan');
      await page.getByRole('button', { name: 'OK' }).click();
      await corporateLogout(page);
    });

    test('Admin Approver - Approve Task Delete Account Group', async ({ page }) => {
      await corporateLogin(page, ADMIN.APPROVER);
      await page.getByRole('button', { name: 'Daftar Tugas' }).click();
      await page.getByRole('button', { name: 'Pengaturan Rekening' }).click();
      await page.waitForSelector(`text=${groupNameApprove} edit`);
        const card = page.locator('div.MuiCardContent-root', { hasText: `${groupNameApprove} edit` }).first();;
        await card.getByRole('button', { name: 'Lihat Detail' }).click();
      await page.getByRole('button', { name: 'Setuju', exact: true }).click();
      await expect(page.getByRole('dialog')).toContainText('Kelompok Berhasil Disetujui');
      await page.getByRole('button', { name: 'OK' }).click();
      await expect(page.getByLabel('Pengelompokan')).toContainText('Disetujui');
      await corporateLogout(page);
    });

  });

});
