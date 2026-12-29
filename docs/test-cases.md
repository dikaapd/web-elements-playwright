# Test Cases

Status per 29 Des 2026:
- **Lulus**: dijalankan otomatis dan lulus.
- **Dicek manual**: langkahnya sudah dicoba manual di browser, tes otomatisnya belum dijalankan (lihat README, bagian "Catatan lingkungan").
- **Gagal (bug)**: gagal karena bug yang tercatat di `bug-reports.md`.

## The Internet

| ID | Halaman | Skenario | Langkah singkat | Hasil yang diharapkan | Tipe | Status |
|---|---|---|---|---|---|---|
| TI-01 | /login | Login valid lalu logout | Isi `tomsmith` / `SuperSecretPassword!`, klik Login, klik Logout | Masuk ke /secure dengan pesan sukses, lalu kembali ke /login dengan pesan logout | Positif | Lulus |
| TI-02 | /login | Username salah | Isi username asal + password benar, klik Login | Tetap di /login, pesan "Your username is invalid!" | Negatif | Lulus |
| TI-03 | /login | Password salah | Isi `tomsmith` + password salah, klik Login | Pesan "Your password is invalid!" | Negatif | Lulus |
| TI-04 | /secure | Akses tanpa login | Buka /secure langsung | Dialihkan ke /login dengan pesan "You must login..." | Negatif | Lulus |
| TI-05 | /basic_auth | Basic auth benar | Buka halaman dengan admin/admin | Teks "Congratulations!" tampil | Positif | Lulus |
| TI-06 | /basic_auth | Basic auth salah | Buka halaman dengan password salah | Server menjawab HTTP 401 | Negatif | Lulus |
| TI-07 | /checkboxes | Centang dan lepas | Centang kotak 1, lepas kotak 2 | Status centang berbalik | Positif | Lulus |
| TI-08 | /dropdown | Pilih opsi | Pilih "Option 2" | Nilai dropdown = 2 | Positif | Lulus |
| TI-09 | /javascript_alerts | Alert | Klik JS Alert, tekan OK | Pesan alert benar, hasil "You successfully clicked an alert" | Positif | Lulus |
| TI-10 | /javascript_alerts | Confirm OK | Klik JS Confirm, tekan OK | "You clicked: Ok" | Positif | Lulus |
| TI-11 | /javascript_alerts | Confirm Cancel | Klik JS Confirm, tekan Cancel | "You clicked: Cancel" | Negatif | Lulus |
| TI-12 | /javascript_alerts | Prompt diisi | Klik JS Prompt, ketik "Halo QA", OK | "You entered: Halo QA" | Positif | Lulus |
| TI-13 | /javascript_alerts | Prompt dibatalkan | Klik JS Prompt, tekan Cancel | "You entered: null" | Negatif | Lulus |
| TI-14 | /nested_frames | Baca isi nested frame | Masuk ke frame atas (kiri, tengah, kanan) dan bawah | Teks LEFT, MIDDLE, RIGHT, BOTTOM | Positif | Lulus |
| TI-15 | /drag_and_drop | Tukar kotak | Drag kotak A ke kotak B | Isi kotak bertukar (A jadi B) | Positif | Lulus |
| TI-16 | /dynamic_loading/1 | Elemen tersembunyi muncul | Klik Start, tunggu | "Hello World!" tampil | Positif | Lulus |
| TI-17 | /dynamic_loading/2 | Elemen baru dibuat | Klik Start, tunggu | Elemen "Hello World!" dibuat dan tampil | Positif | Lulus |
| TI-18 | /dynamic_controls | Hapus dan tambah checkbox | Klik Remove, lalu Add | "It's gone!" lalu "It's back!" | Positif | Lulus |
| TI-19 | /dynamic_controls | Aktifkan input | Klik Enable, ketik teks | Input aktif dan berisi teks | Positif | Lulus |
| TI-20 | /windows | Tab baru | Klik "Click Here" | Tab baru berjudul "New Window", tab lama tetap | Positif | Lulus |
| TI-21 | /upload | Upload file | Pilih `sample-upload.txt`, klik Upload | "File Uploaded!" dan nama file tampil | Positif | Lulus |
| TI-22 | /tables | Urutkan Last Name | Klik judul kolom Last Name | Baris urut A-Z | Positif | Lulus |
| TI-23 | /tables | Urutkan Due menurun | Klik judul Due dua kali | Baris urut dari tagihan terbesar ($100) | Positif | Lulus |
| TI-24 | /hovers | Caption saat hover | Arahkan kursor ke tiap gambar | Caption "name: userN" tampil | Positif | Lulus |
| TI-25 | /broken_images | Semua gambar termuat | Buka halaman, cek setiap gambar | Ketiga gambar termuat | Positif | Gagal (BUG-01) |

## DemoQA

| ID | Halaman | Skenario | Langkah singkat | Hasil yang diharapkan | Tipe | Status |
|---|---|---|---|---|---|---|
| DQ-01 | /text-box | Kirim data valid | Isi nama, email, alamat, klik Submit | Data tampil di kotak output | Positif | Dicek manual |
| DQ-02 | /text-box | Email tidak valid | Isi email "bukan-email", klik Submit | Kolom email ditandai merah, output tidak muncul | Negatif | Dicek manual |
| DQ-03 | /radio-button | Pilih Impressive | Klik "Impressive" | "You have selected Impressive" | Positif | Dicek manual |
| DQ-04 | /radio-button | Opsi No | Cek radio "No" | Radio dalam keadaan disabled | Negatif | Dicek manual |
| DQ-05 | /webtables | Tambah baris | Klik Add, isi form Registration, Submit | Baris baru muncul dengan data yang sama | Positif | Dicek manual |
| DQ-06 | /webtables | Cari data | Ketik "Cantrell" di kolom cari | Hanya baris Alden Cantrell tampil | Positif | Belum dicek |
| DQ-07 | /webtables | Edit gaji | Klik Edit di baris Kierra, ubah gaji ke 5000 | Kolom Salary berubah jadi 5000 | Positif | Belum dicek |
| DQ-08 | /webtables | Hapus baris | Klik Delete di baris Cierra | Baris Cierra hilang | Positif | Belum dicek |
| DQ-09 | /buttons | Double click | Double click tombol | "You have done a double click" | Positif | Dicek manual |
| DQ-10 | /buttons | Right click | Klik kanan tombol | "You have done a right click" | Positif | Dicek manual |
| DQ-11 | /buttons | Klik biasa | Klik tombol "Click Me" | "You have done a dynamic click" | Positif | Dicek manual |
| DQ-12 | /alerts | Alert tertunda | Klik tombol kedua, tunggu 5 detik | Alert muncul | Positif | Belum dicek |
| DQ-13 | /alerts | Confirm Cancel | Klik tombol confirm, tekan Cancel | "You selected Cancel" | Negatif | Dicek manual |
| DQ-14 | /alerts | Prompt diisi | Klik tombol prompt, isi nama | "You entered Tuan QA" | Positif | Belum dicek |
| DQ-15 | /frames | Baca isi iframe | Buka halaman, baca judul di iframe pertama | "This is a sample page" | Positif | Dicek manual |
| DQ-16 | /droppable | Drag and drop | Drag "Drag Me" ke "Drop Here" | Teks berubah jadi "Dropped!" | Positif | Dicek manual |
