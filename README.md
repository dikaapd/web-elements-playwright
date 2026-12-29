# Web Elements Automation: The Internet & DemoQA (Playwright)

Proyek portofolio QA untuk menguji elemen web yang sering menyulitkan otomasi: alert, iframe, nested frame, drag and drop, elemen yang muncul terlambat, tab baru, upload file, tabel, hover dan basic auth.

Situs yang diuji:
- **The Internet** (Sauce Labs): https://the-internet.herokuapp.com
- **DemoQA** (ToolsQA): https://demoqa.com

![Playwright](https://img.shields.io/badge/Playwright-1.66-2EAD33) ![JavaScript](https://img.shields.io/badge/JavaScript-Node%2022-F7DF1E)

## Kenapa Playwright

- **Auto-wait:** Playwright menunggu elemen siap sebelum diklik, dan `expect()` mengulang pengecekan sampai timeout. Tidak perlu `sleep` manual untuk halaman seperti Dynamic Loading.
- **Alert, iframe dan tab baru** ditangani langsung lewat API (`page.on('dialog')`, `frameLocator`, `context.waitForEvent('page')`), tanpa harus "pindah" konteks seperti di Selenium.
- **Laporan dan trace bawaan:** saat tes gagal, ada screenshot dan trace yang bisa diputar ulang langkah demi langkah.
- Proyek SauceDemo saya sebelumnya memakai Selenium + Mocha, jadi proyek ini menunjukkan alat kedua.

## Struktur

```
.
├── playwright.config.js        # 2 project: the-internet dan demoqa
├── fixtures/demoqa.js          # memblokir iklan DemoQA sebelum setiap tes
├── tests/
│   ├── the-internet/           # 25 tes (TI-01 s.d. TI-25)
│   └── demoqa/                 # 16 tes (DQ-01 s.d. DQ-16)
├── test-data/sample-upload.txt # file untuk tes upload
├── docs/
│   ├── test-cases.md           # daftar test case manual + status
│   └── bug-reports.md          # bug yang ditemukan
└── .github/workflows/playwright.yml  # CI di GitHub Actions
```

## Cara menjalankan

```bash
npm ci
npx playwright install chromium
npm test                    # semua tes
npm run test:the-internet   # hanya The Internet
npm run test:demoqa         # hanya DemoQA
npm run report              # buka laporan HTML
```

The Internet juga bisa dijalankan dari salinan lokal (open source, https://github.com/saucelabs/the-internet):

```bash
THE_INTERNET_URL=http://localhost:5000 npm run test:the-internet
```

## Apa yang diuji dan kenapa sulit

### The Internet

| Tes | Elemen | Kenapa sulit untuk otomasi | Cara di proyek ini |
|---|---|---|---|
| TI-01 s.d. TI-04 | Form login | Hasil login hanya terlihat dari redirect dan pesan flash | Cek URL dan isi pesan `#flash` |
| TI-05, TI-06 | Basic auth | Popup login bawaan browser bukan bagian dari halaman, jadi tidak bisa diklik | Kredensial dikirim lewat `httpCredentials`; kasus salah dicek dari status HTTP 401 |
| TI-07, TI-08 | Checkbox, dropdown | Mudah, jadi pemanasan | `check()`, `selectOption()` |
| TI-09 s.d. TI-13 | Alert, confirm, prompt | Dialog JavaScript memblokir halaman sampai dijawab | Pasang handler `page.once('dialog')` sebelum klik |
| TI-14 | Nested frames | Isi frame adalah dokumen terpisah, locator biasa tidak bisa menjangkaunya | `frameLocator` bertingkat |
| TI-15 | Drag and drop HTML5 | Drag HTML5 memakai event khusus (`dragstart`, `drop`), bukan sekadar gerakan mouse | `dragTo()` |
| TI-16 s.d. TI-19 | Elemen dinamis | Elemen muncul atau aktif setelah 3 sampai 5 detik | Auto-wait dari `expect()`, tanpa `sleep` |
| TI-20 | Tab baru | Tab baru adalah objek `page` lain | Tunggu event `page` bersamaan dengan klik |
| TI-21 | Upload file | Dialog pilih file milik OS tidak bisa diklik | `setInputFiles()` langsung ke `<input type="file">` |
| TI-22, TI-23 | Tabel yang bisa diurutkan | Harus membandingkan urutan data, bukan hanya satu sel | Ambil semua isi kolom, bandingkan dengan versi yang diurutkan |
| TI-24 | Hover | Caption hanya muncul saat kursor di atas gambar | `hover()` lalu cek terlihat |
| TI-25 | Gambar rusak | Gambar rusak tetap ada di DOM, jadi "ada" belum tentu "tampil" | Cek `naturalWidth` setiap gambar. Ditandai `test.fail()` karena BUG-01 |

### DemoQA

| Tes | Elemen | Catatan |
|---|---|---|
| DQ-01, DQ-02 | Text Box | Kasus positif dan email tidak valid |
| DQ-03, DQ-04 | Radio button | Opsi "No" sengaja disabled |
| DQ-05 s.d. DQ-08 | Web Tables | Tambah, cari, edit, hapus. Baris dicari lewat email yang unik |
| DQ-09 s.d. DQ-11 | Buttons | Double click, right click, dan jebakan nama tombol yang mirip (`exact: true`) |
| DQ-12 s.d. DQ-14 | Alerts | Alert yang muncul setelah 5 detik, confirm, prompt |
| DQ-15 | Frames | Membaca judul di dalam iframe |
| DQ-16 | Droppable | Drag and drop jQuery UI, dibatasi ke tab "Simple" karena tiap tab punya kotak "Drop Here" sendiri |

DemoQA memuat iklan pihak ketiga yang kadang menutupi tombol. `fixtures/demoqa.js` memblokir domain iklan supaya hasil tes tidak bergantung pada iklan.

## Hasil (29 Des 2026)

Dijalankan di GitHub Actions terhadap situs live:

- **The Internet:** 25 dari 25 tes berjalan sesuai harapan: 24 lulus, dan TI-25 gagal seperti yang diharapkan karena BUG-01. Saat dibuat, suite ini juga dijalankan 5 kali berturut-turut (125 run) dan semuanya stabil.
- **DemoQA:** 16 dari 16 tes lulus.

### Pelajaran dari DQ-16 (drag and drop DemoQA)

Di percobaan pertama, DQ-16 lulus saat dicoba manual tapi gagal di CI. Penyebabnya:

1. Kotak "Drag Me" baru bisa di-drag setelah jQuery UI selesai dipasang di halaman. Tandanya, elemen mendapat class `ui-draggable` dan `ui-droppable`.
2. Tes membuka halaman lalu langsung men-drag. Di CI yang cepat, saat itu class tersebut belum ada. Mouse bergerak, tapi belum ada kode yang mendengarkan, jadi kotak tidak pindah dan teks "Dropped!" tidak muncul.
3. Mencoba gerakan mouse yang lebih pelan tidak membantu, karena masalahnya waktu, bukan cara men-drag.

Penyebab ini ditemukan dengan mencetak HTML kotak sebelum dan sesudah drag di CI: sebelum drag, class `ui-draggable` belum ada. Perbaikannya, tes menunggu kedua class itu muncul sebelum men-drag. Ini bukan bug situs, tapi contoh tes yang bergantung pada waktu (race condition).

## Bug yang ditemukan

| ID | Judul | Severity |
|---|---|---|
| BUG-01 | Dua dari tiga gambar di halaman Broken Images gagal dimuat (HTTP 404) | Medium |
| BUG-02 | Format teks output Text Box DemoQA tidak konsisten | Low |
| BUG-03 | Salah ketik "Propogation" dan "Dragabble" di DemoQA | Low |

Detail lengkap ada di `docs/bug-reports.md`.

## Catatan lingkungan

Saat proyek ini dibuat, mesin pengembangannya tidak bisa membuka kedua situs. The Internet dikembangkan dengan source code resminya di lokal (`THE_INTERNET_URL=http://localhost:5000`). Hasil akhir di atas berasal dari GitHub Actions, yang menjalankan tes terhadap situs live.
