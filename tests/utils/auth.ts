// tests/utils/auth.ts

// PERBAIKAN: Impor 'expect' dan 'Page' secara eksplisit dari @playwright/test
import { type Page, expect } from '@playwright/test';
import { credentials } from '../credentials';

// Fungsi untuk membuka halaman login dengan retry
async function goToLoginPage(page: Page) {
  for (let i = 0; i < 5; i++) {
    try {
      // Menggunakan 'networkidle' untuk menunggu semua request awal selesai.
      await page.goto('https://ibb-uat.victoriabank.co.id/app/login', {
        waitUntil: 'networkidle',
        timeout: 20000,
      });
      
      // 'expect' sekarang dikenali karena sudah diimpor. Garis merah akan hilang.
      await expect(page.getByPlaceholder('Masukkan ID Perusahaan')).toBeVisible({ timeout: 10000 });
      
      console.log('✅ Halaman login berhasil dimuat dan siap digunakan');
      return;
    } catch (error) {
      console.log(`⚠️ Halaman login gagal dimuat (percobaan ${i + 1}), mencoba ulang...`);
      if (i < 4) { 
        await page.reload({ waitUntil: 'networkidle' });
      }
    }
  }
  throw new Error('❌ Halaman login gagal dimuat setelah beberapa kali percobaan');
}

/**
 * Mencoba login dengan beberapa kredensial secara berurutan.
 * Akan melempar error jika semua kredensial gagal.
 * @param page Objek Page dari Playwright
 */
export async function loginWithRetry(page: Page) {
  await goToLoginPage(page);

  const credsList = [credentials.cred1, credentials.cred2, credentials.cred3];

  for (const cred of credsList) {
    console.log(`🔑 Mencoba login dengan ${cred.companyId}/${cred.userId}`);
    await goToLoginPage(page);
    await page.getByPlaceholder('Masukkan ID Perusahaan').fill(cred.companyId);
    await page.getByPlaceholder('Masukkan ID Pengguna').fill(cred.userId);
    await page.getByPlaceholder('Masukkan Kata Sandi').fill(cred.password);
    await page.getByRole('button', { name: 'Masuk' }).click();

    try {
      await page.waitForURL('**/dashboard', { timeout: 8000 });
      console.log(`✅ Login berhasil dengan ${cred.companyId} ${cred.userId}`);
      return;
    } catch {
      console.log(`❌ Login gagal untuk ${cred.companyId} ${cred.userId}`);
      const okButton = page.getByRole('button', { name: 'OK' });
      if (await okButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await okButton.click();
      }
    }
  }

  throw new Error('Semua percobaan login dengan kredensial yang tersedia GAGAL.');
}