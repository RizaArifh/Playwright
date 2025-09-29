import { test, expect } from '@playwright/test';

// Menambah timeout khusus untuk tes ini jika diperlukan, karena UAT bisa lambat
test.setTimeout(60000); // Timeout 60 detik

test('test', async ({ page }) => {
  console.log('🚀 Membuka halaman Portal Login...');
  await page.goto('http://portal-uat.victoriabank.co.id/portal/');

  console.log('👤 Mengisi username...');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('superadminpower');

  console.log('🔑 Mengisi password...');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Pass123!!');

  console.log('👁️ Mengklik ikon mata pada input password (opsional)...');
  await page.locator('.ant-input-suffix').click();

  console.log('✅ Mengklik tombol Login...');
  await page.getByRole('button', { name: 'Login' }).click();

  // --- BAGIAN YANG DIPERBAIKI ---
  console.log('⏳ Memverifikasi hasil login...');

  // 1. Definisikan locator untuk kondisi SUKSES dan GAGAL
  //    PENTING: Sesuaikan locator ini berdasarkan apa yang Anda lihat di Trace Viewer!
  const successLocator = page.getByText('Monitor'); // Elemen yang PASTI ada jika login sukses
  const failureLocator = page.getByText('Username atau password salah'); // Ganti dengan pesan error yang sebenarnya

  // 2. Tunggu hingga SALAH SATU dari dua locator di atas muncul
  await expect(successLocator.or(failureLocator)).toBeVisible();

  // 3. Periksa apakah yang muncul adalah pesan GAGAL
  if (await failureLocator.isVisible()) {
    // Jika ya, hentikan tes dan berikan pesan error yang jelas
    const errorMessage = await failureLocator.textContent();
    throw new Error(`Login GAGAL dengan pesan: "${errorMessage}"`);
  }
  
  // Jika kode berlanjut, berarti yang muncul adalah locator SUKSES
  console.log('✅ Login berhasil, menu Monitor terlihat.');
  
  // --- Lanjutkan alur tes dengan keyakinan ---
  console.log('🖥️ Menavigasi ke menu Monitor...');
  await successLocator.click(); // Kita gunakan successLocator yang sudah ditemukan

  console.log('👥 Mengklik submenu Sesi Login Nasabah...');
  await page.getByText('Sesi Login Nasabah').click();

  console.log('☑️ Memilih sesi pertama untuk dihapus...');
  await page.getByLabel('', { exact: true }).first().check();

  console.log('🗑️ Mengklik tombol Hapus...');
  await page.getByRole('button', { name: 'Hapus', exact: true }).click();

  console.log('👍 Mengkonfirmasi penghapusan dengan mengklik "Ya, Saya Yakin"...');
  await page.getByRole('button', { name: 'Ya, Saya Yakin' }).click();

  console.log('🆗 Menutup dialog sukses dengan mengklik "OK"...');
  await page.getByRole('button', { name: 'OK' }).click();

  console.log('👤 Mengklik menu profil pengguna (PU)...');
  await page.getByText('PU', { exact: true }).click();

  console.log('🚪 Melakukan logout...');
  await page.getByText('Keluar').click();

  console.log('🎉 Tes selesai dengan sukses!');
});