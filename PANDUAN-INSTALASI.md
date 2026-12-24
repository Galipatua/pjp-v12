# Panduan Pemasangan v10 — PJP Manager (Apps Script API + GitHub Pages)

Versi **v10** menambahkan: materi yang bisa diedit (nama, urutan, tampil/sembunyi, jam per kolom),
**Al-Qur'an sebagai materi pertama**, poster 1–3 kartu, dan tombol **Unduh Cadangan**.

Ada dua bagian: **Backend** (Google Apps Script, menyimpan data & mengirim WA) dan
**Frontend** (situs di GitHub Pages). Backend dan frontend **harus sama-sama versi terbaru**.

---

## PILIH JALUR ANDA

| Keadaan Anda | Kerjakan |
|---|---|
| **Sudah pernah memasang** (situs sudah jalan di GitHub Pages) | Loncat ke **BAGIAN 1 — Perbarui ke v10** |
| **Belum pernah memasang sama sekali** | Kerjakan **BAGIAN 2 (Backend)** lalu **BAGIAN 3 (Frontend)** |

---

## BAGIAN 1 — Perbarui ke v10 (untuk yang sudah pernah memasang)

### 1.1 Cadangkan dulu (2 menit, sangat disarankan)
1. Buka Google Sheets **"PJP Pengajian - Database"** → menu **File → Buat salinan** → **Buat salinan**.
2. Selesai. Kalau ada yang salah, salinan ini adalah cadangan data Anda.

### 1.2 Cek apakah Backend perlu diperbarui
1. Buka https://script.google.com → proyek PJP Anda → buka file **`Kode.gs`**.
2. Tekan **Ctrl+F**, ketik `materiList_`.
   - **Ketemu** → backend sudah v10, **lewati ke 1.4**.
   - **Tidak ketemu** → lanjut ke 1.3.

### 1.3 Perbarui Backend
1. Di `Kode.gs`: **Ctrl+A** (pilih semua) → **hapus** → tempel seluruh isi **`Kode.gs`** yang baru → klik **Simpan** (ikon disket).
2. **Deploy → Kelola deployment** → klik **ikon pensil** → di bagian **Versi** pilih **Versi baru** → **Deploy**.
3. URL `/exec` **tidak berubah**, jadi `config.js` tidak perlu diubah.

### 1.4 Perbarui Frontend (hanya 2 file yang berubah)

| File | Diganti? |
|---|---|
| `index.html` | **Ya** |
| `js/app.js` | **Ya** |
| `js/config.js` | **JANGAN ditimpa** (berisi alamat backend Anda) |
| `js/api.js`, `css/style.css` | Tidak berubah |

1. Ekstrak `pjp-pengajian.zip` ke folder sementara (misalnya di Desktop).
2. Salin **`index.html`** dari hasil ekstrak → tempel ke **folder kerja Anda** (folder yang berisi `index.html`, `css`, `js`) → pilih **Replace / Ganti file**.
3. Salin **`js\app.js`** dari hasil ekstrak → tempel ke folder **`js`** di folder kerja Anda → **Replace / Ganti file**.
4. Buka **PowerShell di folder kerja Anda** (buka folder di File Explorer → klik **address bar** → ketik `powershell` → Enter), lalu jalankan satu per satu:
   ```powershell
   git add .
   git commit -m "Update v10 materi"
   git push
   ```
5. Tunggu 1–2 menit, buka situs Anda, tekan **Ctrl+Shift+R**.
6. **Cek:** di layar "memuat" muncul tulisan kecil **"Versi tampilan: PJP-v10 (materi dapat diedit)"**.
   Kalau tulisannya masih v9 → file belum terganti atau cache belum bersih (lihat tabel masalah di bawah).

Lanjut ke **BAGIAN 4 — Cek hasil v10 & atur materi**.

---

## BAGIAN 2 — Backend (pasang baru)

1. Buka https://script.google.com → **Proyek baru**.
2. Buka file `Kode.gs` di proyek, **hapus isi lama**, lalu tempel seluruh isi **`Kode.gs`**.
3. Klik ikon roda gigi **Setelan proyek** → centang **Tampilkan file manifes "appsscript.json" di editor**.
   Kembali ke **Editor**, buka `appsscript.json`, ganti seluruh isinya dengan isi **`appsscript.json`**.
4. Pilih fungsi **`setup`** di menu atas → klik **Jalankan** → izinkan akses bila diminta.
   Ini membuat Spreadsheet dan folder Drive otomatis.
5. **Buat kata sandi admin:** Setelan proyek → bagian **Properti skrip** → **Tambahkan properti skrip**
   - Properti: `ADMIN_KEY`
   - Nilai: kata sandi pilihan Anda (disarankan minimal 8 karakter)
   - Klik **Simpan properti skrip**
6. **Deploy:** tombol **Deploy** → **Deployment baru** → ikon roda gigi → **Aplikasi web**
   - Jalankan sebagai: **Saya**
   - Siapa yang memiliki akses: **Siapa saja**
   - Klik **Deploy**, lalu **salin URL yang berakhiran `/exec`**
7. **Tes backend:** tempel URL `/exec` itu di tab baru browser. Harus tampil teks seperti:
   `{"success":true,"data":{"app":"PJP Manager API","siap":true,...}}`
   - `"siap":true` → kata sandi admin sudah terbaca.
   - `"siap":false` → ulangi langkah 5.
   - Muncul halaman login Google → akses belum "Siapa saja" (ulangi langkah 6).

> Keamanan: siapa pun yang tahu URL `/exec` bisa memanggilnya, tetapi **semua data dan fitur kirim WA
> hanya bisa dipakai bila menyertakan kata sandi admin**. Jangan bagikan kata sandi itu.

---

## BAGIAN 3 — Frontend (pasang baru)

### 3.1 Isi alamat backend
1. Ekstrak `pjp-pengajian.zip`. Folder hasil ekstraksi (misalnya `pjp-pengajian`) **adalah folder kerja Anda**.
   Di dalamnya langsung terlihat `index.html`, `css`, `js` (bukan folder lain lagi).
2. Buka `js\config.js` dengan Notepad. Ganti `XXXX` dengan URL `/exec` dari langkah 2.6:
   ```js
   const GAS_URL = 'https://script.google.com/macros/s/ISI_DI_SINI/exec';
   ```
   Simpan.

### 3.2 Install Git & akun GitHub (sekali saja)
1. Install Git: https://git-scm.com/download/win (pengaturan bawaan).
2. Buat akun di https://github.com (username Anda jadi bagian alamat situs: `username.github.io`).
3. Di PowerShell, jalankan dua perintah ini (ganti dengan nama & email Anda):
   ```powershell
   git config --global user.name "Nama Anda"
   git config --global user.email "email@akun-github-anda.com"
   ```

### 3.3 Buat repository
Di github.com: tombol **+** → **New repository** → nama misalnya `pjp-pengajian` → pilih **Public**
→ **jangan centang** README / .gitignore / license → **Create repository**. Biarkan halamannya terbuka.

### 3.4 Kirim file (PENTING: lewat terminal, bukan "Upload files")
Upload lewat web GitHub meratakan folder sehingga CSS/JS 404. Gunakan terminal.

1. Buka folder hasil ekstraksi di File Explorer (folder yang berisi `index.html`).
   Klik **address bar**, ketik `powershell`, tekan Enter.
2. **Cek dulu** bahwa Anda di folder yang benar:
   ```powershell
   dir
   ```
   Harus terlihat `index.html`, `css`, `js`, `README.md`. Kalau yang terlihat justru folder lain
   (satu level terlalu tinggi), masuk dulu ke folder yang berisi `index.html`. **Jangan lanjut sebelum benar.**
3. Jalankan satu per satu:
   ```powershell
   git init
   git add .
   git commit -m "Upload pertama"
   git branch -M main
   git remote add origin https://github.com/USERNAME/pjp-pengajian.git
   git push -u origin main
   ```
   (Ganti `USERNAME` dan nama repo.) Ada **titik** di akhir `git add .`.
4. Saat diminta **Password**, tempel **Personal Access Token** (bukan password akun):
   - https://github.com/settings/tokens → **Generate new token (classic)** → centang **repo** → Generate → salin `ghp_...`
   - Saat menempel token, layar terlihat kosong. Itu normal. Tekan Enter.
   - Alternatif tanpa token: aplikasi **GitHub Desktop** (login lewat browser → Add Local Repository → Publish).

### 3.5 Aktifkan GitHub Pages
Di repo: **Settings** → **Pages** → Source **Deploy from a branch** → Branch **main** · **/ (root)** → **Save**.
Tunggu 1–2 menit. Alamat situs: `https://USERNAME.github.io/pjp-pengajian/`

---

## BAGIAN 4 — Cek hasil v10 & atur materi

### 4.1 Yang harus terlihat setelah masuk
1. Layar **Masuk Admin** → masukkan kata sandi `ADMIN_KEY` → jadwal tampil.
2. Kepala tabel jadwal berurutan:
   **1. Al Qur'an (18:30-19.00)** · **2. Hadist K. Khotbah (19.15 - 19:45)** · **3. Nasehat (19.45 - 20:15)**
3. Nama pengajar di setiap baris **tidak berubah**, hanya kolomnya yang tertukar posisi.
4. Jam mengikuti **kolom**: materi di kolom 1 memakai jam kolom 1.

### 4.2 Mengubah nama, urutan, jam, dan jumlah materi
Buka tab **Aset Poster & Pengaturan** → cari bagian **Materi Pengajian (maksimal 3)**.

| Yang ingin diubah | Caranya |
|---|---|
| Urutan | Klik tombol panah **naik/turun** di samping materi |
| Nama materi | Ketik di kotak nama |
| Menyembunyikan materi | Hilangkan centang **Tampil** (jadi **Sembunyi**). Minimal 1 materi harus tampil |
| Jam | Isi **Jam kolom 1 / 2 / 3** (jam melekat ke kolom, bukan ke materi) |

Yang perlu diketahui:
- Perubahan **tersimpan otomatis** (muncul "Tersimpan ✓" kecil di kiri bawah) dan berlaku untuk **semua jadwal**, termasuk bulan yang sudah lewat.
- Bobot pengajar, ikon, dan judul materi **ikut materinya**, jadi tidak ikut tertukar.
- Materi yang disembunyikan **tidak muncul** di jadwal, poster, dan rekap, dan pengajarnya **tidak dikirimi WA**. Datanya tetap tersimpan, jadi bisa ditampilkan lagi kapan saja.
- **Jam Total Pengajian** di poster dihitung otomatis dari jam kolom pertama sampai kolom terakhir.
- Poster otomatis menyesuaikan 1, 2, atau 3 kartu.
- Pesan WA otomatis memakai nama dan jam materi yang baru.

### 4.3 Unduh Cadangan
Tab **Aset Poster & Pengaturan** → paling bawah → tombol **Unduh Cadangan**. File `cadangan-pjp-TANGGAL.json`
tersimpan di folder Downloads. Simpan sebagai arsip. (Saat ini fungsinya untuk simpanan; fitur "pulihkan dari file"
belum ada. Untuk pemulihan, andalkan salinan Spreadsheet.)

---

## BAGIAN 5 — Pemakaian harian

1. Buka alamat situs → masukkan kata sandi (diingat di browser itu). Tombol **Keluar** (tab Pengaturan, bawah) menghapusnya.
2. Kirim WA otomatis jam 05.00: tab **Aset Poster & Pengaturan** → isi token Fonnte → **Aktifkan Kirim Otomatis 05.00**.
   Trigger ini tetap berjalan di Apps Script walau situs ditutup.
3. Acara khusus: tombol **Acara Khusus** di atas jadwal, atau **Ubah** di baris pertemuan.
4. Token Fonnte dan API key Gemini tersimpan di server (Script Properties), bukan di file situs.

### Memperbarui situs di lain waktu
Edit file, lalu dari folder kerja:
```powershell
git add .
git commit -m "Pembaruan"
git push
```
Tunggu 1–2 menit, buka situs, tekan **Ctrl+Shift+R**.

### Memperbarui backend di lain waktu
Tempel `Kode.gs` baru, lalu **Deploy → Kelola deployment → ikon pensil → Versi: Versi baru → Deploy**.
URL `/exec` tidak berubah.

---

## Bila ada masalah

| Yang terlihat | Penyebab | Solusi |
|---|---|---|
| Tulisan versi masih **v9** | `index.html` belum terganti / belum ter-push / cache | Pastikan `index.html` dan `js\app.js` baru ada di folder kerja, jalankan `git add .`, `git commit`, `git push`, tunggu 2 menit, **Ctrl+Shift+R** |
| Kolom masih **Hadist dulu**, bukan Al-Qur'an | `app.js` belum v10 | Ganti `js\app.js` dengan yang baru, push lagi |
| Jam di pesan WA tidak sama dengan jadwal | Backend dan frontend beda versi | Perbarui **keduanya** (Bagian 1.3 dan 1.4) |
| Tombol **Unduh Cadangan** / bagian **Materi Pengajian** tidak ada | `index.html` belum v10 | Ganti `index.html`, push lagi |
| `git push` ditolak / "rejected" | Folder kerja bukan folder yang dulu di-`git init` | Pakai folder kerja yang sama dengan pemasangan pertama |
| "URL backend belum diisi" | `js/config.js` masih `XXXX` (tertimpa) | Isi lagi `GAS_URL`, push lagi |
| "Jawaban server bukan JSON" | Akses deployment bukan "Siapa saja", atau URL bukan `/exec` | Ulangi pengaturan Deploy, pakai URL `/exec` |
| "Tidak bisa terhubung ke server" | Internet putus / URL salah | Cek koneksi dan `GAS_URL` |
| Selalu diminta kata sandi | Kata sandi salah / `ADMIN_KEY` belum disimpan | Cek properti `ADMIN_KEY`, atau buka URL `/exec` dan lihat `"siap"` |
| "Kata sandi admin belum diatur" | Properti `ADMIN_KEY` tidak ada | Tambahkan properti `ADMIN_KEY` di Setelan proyek |
| Halaman tanpa warna / CSS-JS 404 | Folder salah di-push / file rata di root | Pastikan repo punya folder `css/` dan `js/`, `index.html` di root |
| 404 di alamat GitHub Pages | `index.html` tidak di root repo, atau Pages belum aktif | Cek langkah 3.5 dan isi repo di github.com |
| `Password authentication is not supported` | GitHub butuh token | Buat token (langkah 3.4 nomor 4) |
| `LF will be replaced by CRLF` | Peringatan biasa | Abaikan |
