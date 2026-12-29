# Bug Reports

Semua temuan di bawah berasal dari situs latihan publik. BUG-01 memang sengaja dibuat oleh pemilik situs untuk latihan, tapi tetap ditulis dengan format bug report yang lengkap.

---

## BUG-01: Dua dari tiga gambar di halaman Broken Images gagal dimuat

| | |
|---|---|
| **Situs / halaman** | The Internet, `/broken_images` |
| **Severity** | Medium (konten tidak tampil, fungsi lain tidak terganggu) |
| **Priority** | Medium |
| **Lingkungan** | Chromium 158, headless, Linux. Juga terlihat di situs live (29 Des 2026) |
| **Ditemukan oleh** | Tes otomatis TI-25 |

**Langkah reproduksi**
1. Buka `https://the-internet.herokuapp.com/broken_images`.
2. Lihat ketiga gambar di halaman.

**Hasil yang diharapkan:** ketiga gambar tampil.

**Hasil aktual:** hanya gambar ketiga yang tampil. Dua gambar pertama kosong. Tes mencatat `jumlah gambar rusak: 2`.

**Penyebab:** atribut `src` gambar pertama dan kedua mengarah ke `asdf.jpg` dan `hjkl.jpg`. File itu tidak ada di server, jadi server menjawab **HTTP 404** (terlihat di log server). Browser gagal memuat gambar, sehingga `naturalWidth` gambar bernilai 0.

**Bukti:** log server `GET /asdf.jpg HTTP/1.1 404`, dan pesan gagal tes TI-25.

---

## BUG-02: Format teks output Text Box tidak konsisten

| | |
|---|---|
| **Situs / halaman** | DemoQA, `/text-box` |
| **Severity** | Low (kosmetik) |
| **Priority** | Low |
| **Lingkungan** | Browser Chromium, 29 Des 2026 |
| **Ditemukan oleh** | Pengecekan manual |

**Langkah reproduksi**
1. Buka `https://demoqa.com/text-box`.
2. Isi Full Name, Email dan Current Address, lalu klik Submit.

**Hasil yang diharapkan:** semua baris output memakai format yang sama, misalnya `Name: ...`, `Email: ...`, `Current Address: ...`.

**Hasil aktual:** `Name:Budi Santoso` dan `Email:budi@example.com` tanpa spasi setelah titik dua, tetapi `Current Address :Jl. Contoh 1` dengan spasi sebelum titik dua.

**Dugaan penyebab (belum dicek di kode situs):** teks label di kode aplikasi ditulis berbeda untuk setiap baris, bukan dari satu template yang sama.

---

## BUG-03: Salah ketik pada nama tab dan menu

| | |
|---|---|
| **Situs / halaman** | DemoQA, `/droppable` dan menu samping bagian Interactions |
| **Severity** | Low (kosmetik) |
| **Priority** | Low |
| **Ditemukan oleh** | Pengecekan manual |

**Hasil aktual:** tab tertulis "Prevent Propogation" (seharusnya "Prevent Propagation") dan menu tertulis "Dragabble" (seharusnya "Draggable").

**Dampak:** tidak mengganggu fungsi, tapi menurunkan kesan kualitas. Catatan untuk tim otomasi: locator yang memakai teks ini harus ditulis sesuai ejaan yang salah, dan akan rusak kalau ejaannya diperbaiki.
