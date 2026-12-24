# Panduan Pembaruan v10 → v11 (Paket 1)

**Yang baru di v11**
1. Teks "Digeser dari …" dan "Ganti Bapak/Ust …" dihapus dari jadwal.
2. Tab baru **Rekap**: pilih "Dari bulan … Sampai bulan …", ada tabel per pengajar dan per bulan, kolom **Acara**, tombol **Cetak** dan **Unduh CSV**.
3. **Tombol power WA** di kanan atas (hijau = menyala, merah = mati) dan **jam kirim** yang bisa Anda atur di Pengaturan.
4. Tampilan lebih sederhana: teks penjelasan dikurangi, kartun AI dan kotak API key Gemini dihapus, foto pengajar disimpan **apa adanya**.
5. Tampilan di HP sama dengan di PC (halaman mengecil muat layar, bisa dicubit untuk memperbesar).

> Backend (`Kode.gs`) dan frontend (`index.html`, `js/app.js`) **harus sama-sama diperbarui**.

---

## LANGKAH 1 — Cadangkan dulu (2 menit)
1. Buka Google Sheets **"PJP Pengajian - Database"**.
2. Menu **File → Buat salinan** → **Buat salinan**.

## LANGKAH 2 — Perbarui Backend (Apps Script)
1. Buka https://script.google.com → proyek PJP Anda → file **`Kode.gs`**.
2. Tekan **Ctrl+A** (pilih semua) → **Delete** → tempel seluruh isi **`Kode.gs`** yang baru → klik **Simpan** (ikon disket).
3. Tekan **Ctrl+F**, ketik `tickReminders`. **Harus ketemu.** Kalau tidak ketemu, tempelannya belum benar.
4. **Deploy → Kelola deployment** → klik **ikon pensil** → di **Versi** pilih **Versi baru** → **Deploy**.
5. `appsscript.json` **tidak berubah**. URL `/exec` **tidak berubah**.

## LANGKAH 3 — Perbarui Frontend (GitHub)
Hanya **2 file** yang diganti:

| File | Diganti? |
|---|---|
| `index.html` | **Ya** |
| `js/app.js` | **Ya** |
| `js/config.js` | **JANGAN ditimpa** (berisi alamat backend Anda) |
| `js/api.js`, `css/style.css` | Tidak berubah |

1. Salin **`index.html`** yang baru ke folder kerja Anda (folder yang berisi `index.html`, `css`, `js`) → pilih **Replace / Ganti file**.
2. Salin **`app.js`** yang baru ke folder **`js`** di folder kerja Anda → **Replace / Ganti file**.
3. Buka PowerShell di folder kerja (buka folder di File Explorer → klik **address bar** → ketik `powershell` → Enter). Tempel satu per satu:
   ```powershell
   git add .
   ```
   ```powershell
   git commit -m "Update v11 paket 1"
   ```
   ```powershell
   git push
   ```
4. Tunggu 1–2 menit, buka situs, tekan **Ctrl+Shift+R**.
5. **Cek:** layar "memuat" menampilkan tulisan kecil **"Versi tampilan: PJP-v11 (paket 1)"**.

## LANGKAH 4 — Atur WA otomatis (PENTING, sekali saja)
1. Buka situs, masuk dengan kata sandi. Di kanan atas ada tombol **WA** (abu-abu sebentar, lalu merah atau hijau).
2. Buka tab **Aset Poster & Pengaturan** → bagian **Pengiriman WhatsApp Otomatis (Fonnte)**.
3. Isi **Jam kirim pengajar** dan **Jam kirim grup acara** → klik **Simpan Jam Kirim**.
4. Nyalakan: klik tombol **WA** di kanan atas **dua kali**. Klik pertama berubah menjadi "Klik lagi: NYALAKAN", klik kedua menyalakannya. Tombol menjadi **hijau "WA Nyala"**.
   - Kalau muncul catatan kuning "Masih memakai jadwal lama": klik tombol WA dua kali sampai **merah (mati)**, lalu dua kali lagi sampai **hijau**. Dengan begitu jam baru dipakai.
5. Uji: isi nomor Anda di **Kirim Pesan Tes** → klik tombolnya.

**Cara kerja jam kirim**
- Aplikasi memeriksa **tiap menit**. Pesan keluar **dalam menit yang Anda pilih** (biasanya 0–60 detik sesudahnya).
- Jika terlambat lebih dari **30 menit** dari jam kirim (misalnya karena baru dinyalakan), pesan **dilewati** dan dicatat di **Riwayat Pengiriman**.
- Saat tombol **merah (mati)**: tidak ada pesan otomatis. Tombol **Kirim ke Grup** dan **Kirim Pesan Tes** tetap bisa dipakai.
- Acara yang disimpan **sesudah** jam kirim grup pada hari acara langsung terkirim. Jika disimpan **sebelum** jam kirim, pesan menunggu jam kirim.

## LANGKAH 5 — Memakai Rekap
1. Klik tab **Rekap**.
2. Pilih **Dari** (bulan dan tahun) dan **Sampai** (bulan dan tahun) → klik **Tampilkan**. Satu tahun = Januari sampai Desember.
3. Ada dua tabel: **Total per pengajar** (per materi, kolom **Acara**, dan total) dan **Tugas per bulan**.
4. **Cetak** membuka jendela baru untuk dicetak. Kalau tidak terbuka, izinkan pop-up untuk situs ini.
5. **Unduh CSV** menghasilkan file yang bisa dibuka di Excel atau Google Sheets (pemisah titik-koma).

Catatan rekap:
- Pemateri **acara khusus** dihitung di kolom **Acara** bila namanya ada di database pengajar (sapaan seperti Bapak/Ust/Cak/Mas diabaikan). Tamu di luar database tidak dihitung.
- Materi yang **disembunyikan** tidak dihitung.
- Rekap bulanan di bawah jadwal tetap ada, supaya ikut tercetak bersama jadwal.

---

## Bila ada masalah

| Yang terlihat | Penyebab | Solusi |
|---|---|---|
| Tulisan versi masih **v10** | File belum terganti / belum ter-push / cache | Pastikan 2 file baru ada di folder kerja, jalankan 3 perintah `git`, tunggu 2 menit, **Ctrl+Shift+R** |
| Tombol WA **abu-abu** terus | Backend belum diperbarui | Ulangi Langkah 2 (cek `tickReminders` ketemu, lalu **Versi baru**) |
| Tombol WA **merah** padahal sebelumnya jalan | Trigger baru belum dibuat | Klik tombol WA dua kali sampai hijau |
| Pesan tidak terkirim pada jam yang dipilih | Tombol masih merah, atau jam kirim belum disimpan | Cek tombol hijau dan klik **Simpan Jam Kirim** |
| Di Riwayat tertulis **DILEWATI** "Lewat batas 30 menit" | Dinyalakan setelah jam kirim lewat | Normal. Pesan hari itu bisa dikirim lewat **Jalankan Pengiriman Hari Ini Sekarang** |
| Rekap menulis "Belum ada jadwal untuk: …" | Bulan itu belum dibuat | Buka bulan itu di tab Jadwal sekali, lalu Tampilkan lagi |
| Tombol **Cetak** Rekap tidak membuka apa-apa | Pop-up diblokir | Izinkan pop-up untuk situs ini |
| "URL backend belum diisi" | `js/config.js` tertimpa | Isi lagi `GAS_URL`, lalu push |
| Halaman tanpa warna / CSS-JS 404 | Folder salah di-push | Pastikan repo punya `css/`, `js/`, dan `index.html` di root |
