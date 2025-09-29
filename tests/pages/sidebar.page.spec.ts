import { type Page, type Locator } from '@playwright/test';

export class SidebarPage {
    readonly page: Page;

    // --- === 1. LOCATOR DEFINITIONS === ---

    // --- Menu Tunggal ---
    readonly beranda: Locator;
    readonly statusTransaksiTerjadwal: Locator;
    readonly statusOtorisasi: Locator;
    readonly kotakPesan: Locator;
    readonly daftarFavorit: Locator;
    readonly informasiKurs: Locator;
    readonly notifikasi: Locator;
    readonly pengaturan: Locator;
    readonly keluar: Locator;

    // --- Menu dengan Submenu ---
    readonly akunSaya: {
        parent: Locator;
        tabungan: Locator;
        giro: Locator;
        depositoBerjangka: Locator;
        pinjaman: Locator;
        mutasiRekening: Locator;
        informasiIBB: Locator;
    };

    readonly transfer: {
        parent: Locator;
        antarRekening: Locator;
        antarBank: Locator;
        virtualAccount: Locator;
        daftarPenerimaTransfer: Locator;
    };
    
    readonly liquidityManagement: {
        parent: Locator;
        sweepIn: Locator;
        sweepOut: Locator;
        sweepBalance: Locator;
        laporanSweep: Locator;
    };
    
    readonly pembayaran: {
        parent: Locator;
        pdam: Locator;
        pln: Locator;
        hpPascabayar: Locator;
        tiketKereta: Locator;
        tvInternet: Locator;
        bpjs: Locator;
        tiketPesawat: Locator;
        kartuKredit: Locator;
        samsat: Locator;
        pajak: Locator;
    };

    readonly pembelian: {
        parent: Locator;
        pulsa: Locator;
        plnPrabayar: Locator;
        topUpEmoney: Locator;
    };

    readonly penggajian: {
        parent: Locator;
        transferPenggajian: Locator;
        laporanPenggajian: Locator;
    };

    readonly otorisasi: {
        parent: Locator;
        otorisasiChecker: Locator;
        otorisasiReleaser: Locator;
    };

    constructor(page: Page) {
        this.page = page;
        
        // --- PERBAIKAN FINAL: Menggabungkan pencarian struktur, teks, DAN posisi ---
        const menuItemLocator = page.locator('div:has(svg)');

        // Inisialisasi Menu Tunggal
        this.beranda = menuItemLocator.filter({ hasText: /^(Beranda|Dashboard)$/ }).first();
        this.statusTransaksiTerjadwal = menuItemLocator.filter({ hasText: /^(Status Transaksi Terjadwal|Scheduled Transaction Status)$/ }).first();
        this.statusOtorisasi = menuItemLocator.filter({ hasText: /^(Status Otorisasi|Authorization Status)$/ }).first();
        this.kotakPesan = menuItemLocator.filter({ hasText: /^(Kotak Pesan|Message Box)$/ }).first();
        this.daftarFavorit = menuItemLocator.filter({ hasText: /^(Daftar Favorit|Favorites List)$/ }).first();
        this.informasiKurs = menuItemLocator.filter({ hasText: /^(Informasi Kurs|Kurs Information)$/ }).first();
        this.notifikasi = menuItemLocator.filter({ hasText: /^(Notifikasi|Notification)$/ }).first();
        this.pengaturan = menuItemLocator.filter({ hasText: /^(Pengaturan|Setting)$/ }).first();
        this.keluar = menuItemLocator.filter({ hasText: /^(Keluar|Logout)$/ }).first();

        // Inisialisasi Menu dengan Submenu
        this.akunSaya = {
            parent: menuItemLocator.filter({ hasText: /^(Akun Saya|My Account)$/ }).first(),
            tabungan: page.getByText(/^(Tabungan|Saving)$/).nth(1),
            giro: page.getByText('Giro'),
            depositoBerjangka: page.getByText(/^(Deposito Berjangka|Time Deposito)$/),
            pinjaman: page.getByText('Pinjaman'),
            mutasiRekening: page.getByText(/^(Mutasi Rekening|Mutasi)$/),
            informasiIBB: page.getByText(/^(Informasi IBB|IBB Information)$/)
        };
        
        this.transfer = {
            parent: menuItemLocator.filter({ hasText: /^Transfer$/ }).first(),
            antarRekening: page.getByText(/^(Antar Rekening|Victoria Transfer)$/),
            antarBank: page.getByText(/^(Antar Bank|Domestic Bank Transfer)$/),
            virtualAccount: page.getByText('Virtual Account'),
            daftarPenerimaTransfer: page.getByText(/^(Daftar Penerima Transfer|Transfer Destination List)$/)
        };

        this.liquidityManagement = {
            parent: menuItemLocator.filter({ hasText: /^Liquidity Management$/ }).first(),
            sweepIn: page.getByText('Sweep In'),
            sweepOut: page.getByText('Sweep Out'),
            sweepBalance: page.getByText('Sweep Balance'),
            laporanSweep: page.getByText(/^(Laporan Sweep|Sweep Report)$/)
        };
        
        this.pembayaran = {
            parent: menuItemLocator.filter({ hasText: /^(Pembayaran|Payment)$/ }).first(),
            pdam: page.getByText('PDAM'),
            pln: page.getByText('PLN').nth(0),
            hpPascabayar: page.getByText(/^(HP Pascabayar|Phone Billpayment)$/),
            tiketKereta: page.getByText(/^(Tiket Kereta|Rail Ticket)$/),
            tvInternet: page.getByText(/^(TV\/Internet|TV & Internet)$/),
            bpjs: page.getByText('BPJS'),
            tiketPesawat: page.getByText(/^(Tiket Pesawat|Plane Ticket)$/),
            kartuKredit: page.getByText(/^(Kartu Kredit|Credit Card)$/),
            samsat: page.getByText('Samsat'),
            pajak: page.getByText(/^(Pajak|Tax)$/)
        };
        
        this.pembelian = {
            parent: menuItemLocator.filter({ hasText: /^(Pembelian|Purchase)$/ }).first(),
            pulsa: page.getByText('Pulsa'),
            plnPrabayar: page.getByText(/^(PLN Prabayar|Prepaid PLN)$/),
            topUpEmoney: page.getByText(/^(Top up e-money|top up e-money)$/i)
        };

        this.penggajian = {
            parent: menuItemLocator.filter({ hasText: /^(Penggajian|Payroll)$/ }).first(),
            transferPenggajian: page.getByText(/^(Transfer Penggajian|Payroll Transfer)$/),
            laporanPenggajian: page.getByText(/^(Laporan Penggajian|Payroll Report)$/)
        };
        
        this.otorisasi = {
            parent: menuItemLocator.filter({ hasText: /^(Otorisasi|Authorization)$/ }).first(),
            otorisasiChecker: page.getByText(/^(Otorisasi Checker|Checker Authorization)$/),
            otorisasiReleaser: page.getByText(/^(Otorisasi Releaser|Releaser Authorization)$/)
        };
    

    }

    // --- === 2. METODE AKSI (REUSABLE ACTIONS) === ---

    // --- Navigasi Menu Tunggal ---
    async gotoBeranda() { await this.beranda.click(); }
    async gotoStatusTransaksiTerjadwal() { await this.statusTransaksiTerjadwal.click(); }
    async gotoStatusOtorisasi() { await this.statusOtorisasi.click(); }
    async gotoKotakPesan() { await this.kotakPesan.click(); }
    async gotoDaftarFavorit() { await this.daftarFavorit.click(); }
    async gotoInformasiKurs() { await this.informasiKurs.click(); }
    async gotoNotifikasi() { await this.notifikasi.click(); }
    async gotoPengaturan() { await this.pengaturan.click(); }
    
    // --- Navigasi Submenu Akun Saya ---
    async gotoAkunSayaTabungan() { await this.akunSaya.parent.click(); await this.akunSaya.tabungan.click(); }
    async gotoAkunSayaGiro() { await this.akunSaya.parent.click(); await this.akunSaya.giro.click(); }
    async gotoAkunSayaDepositoBerjangka() { await this.akunSaya.parent.click(); await this.akunSaya.depositoBerjangka.click(); }
    async gotoAkunSayaPinjaman() { await this.akunSaya.parent.click(); await this.akunSaya.pinjaman.click(); }
    async gotoAkunSayaMutasiRekening() { await this.akunSaya.parent.click(); await this.akunSaya.mutasiRekening.click(); }
    async gotoAkunSayaInformasiIBB() { await this.akunSaya.parent.click(); await this.akunSaya.informasiIBB.click(); }

    // --- Navigasi Submenu Transfer ---
    async gotoTransferAntarRekening() { await this.transfer.parent.click(); await this.transfer.antarRekening.click(); }
    async gotoTransferAntarBank() { await this.transfer.parent.click(); await this.transfer.antarBank.click(); }
    async gotoTransferVirtualAccount() { await this.transfer.parent.click(); await this.transfer.virtualAccount.click(); }
    async gotoTransferDaftarPenerima() { await this.transfer.parent.click(); await this.transfer.daftarPenerimaTransfer.click(); }

    // --- Navigasi Submenu Liquidity Management ---
    async gotoLiquidityManagementSweepIn() { await this.liquidityManagement.parent.click(); await this.liquidityManagement.sweepIn.click(); }
    async gotoLiquidityManagementSweepOut() { await this.liquidityManagement.parent.click(); await this.liquidityManagement.sweepOut.click(); }
    async gotoLiquidityManagementSweepBalance() { await this.liquidityManagement.parent.click(); await this.liquidityManagement.sweepBalance.click(); }
    async gotoLiquidityManagementLaporanSweep() { await this.liquidityManagement.parent.click(); await this.liquidityManagement.laporanSweep.click(); }

    // --- Navigasi Submenu Pembayaran ---
    async gotoPembayaranPDAM() { await this.pembayaran.parent.click(); await this.pembayaran.pdam.click(); }
    async gotoPembayaranPLN() { await this.pembayaran.parent.click(); await this.pembayaran.pln.click(); }
    async gotoPembayaranHpPascabayar() { await this.pembayaran.parent.click(); await this.pembayaran.hpPascabayar.click(); }
    async gotoPembayaranTiketKereta() { await this.pembayaran.parent.click(); await this.pembayaran.tiketKereta.click(); }
    async gotoPembayaranTvInternet() { await this.pembayaran.parent.click(); await this.pembayaran.tvInternet.click(); }
    async gotoPembayaranBPJS() { await this.pembayaran.parent.click(); await this.pembayaran.bpjs.click(); }
    async gotoPembayaranTiketPesawat() { await this.pembayaran.parent.click(); await this.pembayaran.tiketPesawat.click(); }
    async gotoPembayaranKartuKredit() { await this.pembayaran.parent.click(); await this.pembayaran.kartuKredit.click(); }
    async gotoPembayaranSamsat() { await this.pembayaran.parent.click(); await this.pembayaran.samsat.click(); }
    async gotoPembayaranPajak() { await this.pembayaran.parent.click(); await this.pembayaran.pajak.click(); }

    // --- Navigasi Submenu Pembelian ---
    async gotoPembelianPulsa() { await this.pembelian.parent.click(); await this.pembelian.pulsa.click(); }
    async gotoPembelianPlnPrabayar() { await this.pembelian.parent.click(); await this.pembelian.plnPrabayar.click(); }
    async gotoPembelianTopUpEmoney() { await this.pembelian.parent.click(); await this.pembelian.topUpEmoney.click(); }

    // --- Navigasi Submenu Penggajian ---
    async gotoPenggajianTransfer() { await this.penggajian.parent.click(); await this.penggajian.transferPenggajian.click(); }
    async gotoPenggajianLaporan() { await this.penggajian.parent.click(); await this.penggajian.laporanPenggajian.click(); }

    // --- Navigasi Submenu Otorisasi ---
    async gotoOtorisasiChecker() { await this.otorisasi.parent.click(); await this.otorisasi.otorisasiChecker.click(); }
    async gotoOtorisasiReleaser() { await this.otorisasi.parent.click(); await this.otorisasi.otorisasiReleaser.click(); }

    // --- Aksi Logout ---
    async doLogout() {
        await this.keluar.click();
        await this.page.getByRole('button', { name: 'Yakin' }).click();
    }
}