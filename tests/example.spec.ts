import { test, expect, type Page } from '@playwright/test';
import { SidebarPage } from './pages/sidebar.page.spec.ts';
import { loginWithRetry } from './utils/auth.ts';

test.setTimeout(120000);

test('Alur Penuh: Login, Transfer, dan Otorisasi Checker', async ({ page }) => {
  
  try {
    // LANGKAH 1: Lakukan login dengan memanggil fungsi helper.
    // Jika gagal, akan langsung loncat ke blok 'catch'.
    console.log(' Memulai proses login...');
    await loginWithRetry(page);
    console.log('✅ Proses login berhasil.');

    // LANGKAH 2: Jika login berhasil, lanjutkan alur tes utama
    const sidebar = new SidebarPage(page);
    
    await expect(sidebar.beranda).toBeVisible();
    console.log('✅ Dashboard berhasil diverifikasi.');
    
    console.log('➡️ Navigasi ke halaman Virtual Account...');
    await sidebar.gotoTransferVirtualAccount();
    
    console.log('⏳ Menunggu halaman Transfer VA dan data rekening dimuat...');
    await page.waitForResponse(response => 
        response.url().includes('api/myaccountservice/getcorporatesof') && response.status() === 200,
        { timeout: 15000 }
    );
    console.log('✅ API untuk rekening sumber dana berhasil merespons.');

    console.log("➡️ Memilih 'Rekening Sumber Dana'...");
    const rekeningSumber = page.locator('div.draggable-card', { hasText: '1951011505' });
    await expect(rekeningSumber).toBeVisible({ timeout: 10000 });
    await rekeningSumber.click();
    console.log('✅ Rekening berhasil dipilih.');

    await page.getByRole('textbox', { name: 'Masukkan Nomor Virtual Account' }).click();
    await page.getByRole('textbox', { name: 'Masukkan Nomor Virtual Account' }).fill('0022925247392874823');
    await page.locator('div').filter({ hasText: 'Rekening Sumber DanaR/K' }).nth(2).click();

    console.log('➡️ Mengklik "Selanjutnya" (1)...');
    await page.getByRole('button', { name: 'Selanjutnya' }).click();

    console.log('➡️ Mengklik "Selanjutnya" (2)...');
    await page.getByRole('button', { name: 'Selanjutnya' }).click();

    console.log('⏳ Menunggu halaman konfirmasi...');
    const labelTransaksiId = page.getByText('Transaksi ID', { exact: true });
    await expect(labelTransaksiId).toBeVisible({ timeout: 10000 });
    const nilaiTransaksiId = labelTransaksiId.locator('xpath=./following-sibling::*').first();
    const transaksiId = await nilaiTransaksiId.textContent();
    console.log(`✅ Transaksi ID berhasil didapatkan: ${transaksiId}`);
    
    const labelNoReferensi = page.getByText('No. Referensi', { exact: true });
    await expect(labelNoReferensi).toBeVisible();
    const nilaiNoReferensi = labelNoReferensi.locator('xpath=./following-sibling::*').first();
    const nomorReferensi = (await nilaiNoReferensi.textContent())?.trim();

    if (!nomorReferensi) {
      throw new Error('❌ Gagal mendapatkan No. Referensi dari halaman konfirmasi.');
    }
    console.log(`✅ No. Referensi berhasil didapatkan: ${nomorReferensi}`);

    console.log('➡️ Navigasi ke Otorisasi Checker...');
    await sidebar.gotoOtorisasiChecker();

    console.log('⏳ Menunggu halaman Otorisasi Checker...');
    const mainContent = page.getByRole('main');
    await expect(mainContent.getByText('Tampilkan :')).toBeVisible({ timeout: 10000 });
    
    console.log('➡️ Mengklik tab Virtual Account...');
    await mainContent.getByText('Virtual Account').click();
    
    console.log(`🔍 Mencari transaksi dengan No. Ref: ${nomorReferensi}...`);
    const targetRow = page.locator('tr.ant-table-row', { hasText: nomorReferensi });
    await expect(targetRow).toBeVisible();

    console.log('➡️ Mengklik "Lihat Detail"...');
    await targetRow.getByRole('link', { name: 'Lihat Detail' }).click();

    console.log('⏳ Memverifikasi halaman detail...');
    await expect(page.getByRole('heading', { name: 'Detail Otorisasi Transaksi' })).toBeVisible();

    console.log('➡️ Logging out...');
    await sidebar.doLogout();
    
    console.log('🎉 Alur kerja penuh selesai dengan sukses!');

  } catch (error) {
    // Logika catch disederhanakan: hanya melaporkan error dan menghentikan tes
    console.error('❌ Tes gagal karena terjadi error:');
    
    if (error instanceof Error) {
        console.error(error.message);
    } else {
        console.error('Error yang tidak diketahui:', error);
    }
    
    // Lempar kembali error agar tes tetap ditandai GAGAL
    throw error; 
  }
});