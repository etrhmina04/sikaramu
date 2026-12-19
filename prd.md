# PRD: SIKARAMU (Sistem Informasi Kanker Rawat Jalan Muhammadiyah)

Dokumen ini disusun menggunakan standar **ZettBOT v4.1 (by Zettbos)** dan terbagi menjadi dua zona terintegrasi:
- **ZONA ATAS:** Spesifikasi Kebutuhan Produk (*Blueprint* Awal)
- **ZONA BAWAH:** Master Context & Logika Sistem Terkini (*Living Context* — Single Source of Truth)

---

# ==============================================================================
# ZONA ATAS: SPESIFIKASI KEBUTUHAN PRODUK (BLUEPRINT AWAL)
# ==============================================================================

## 1. Nama Projek & Problem Statement
- **Nama Aplikasi:** **SIKARAMU** (Sistem Informasi Kanker Rawat Jalan Muhammadiyah).
- **Problem Statement:**
  Pelayanan pasien kanker rawat jalan membutuhkan koordinasi ketat antara Admin Pendaftaran, Perawat, Dokter Onkologi, Apoteker Kemoterapi/Farmasi, dan Pasien itu sendiri. Pencatatan manual atau terpisah sering menyebabkan:
  1. Pasien lupa jadwal kontrol atau siklus kemoterapi berikutnya.
  2. Dokter dan Perawat kesulitan melacak tren efek samping obat/kemoterapi pasien antar kunjungan secara terstandar (**CTCAE v5.0**).
  3. Pasien dan keluarga harus bolak-balik menanyakan status antrean poli dan status racikan obat di farmasi.
  4. Rekapitulasi laporan bulanan rawat jalan memakan waktu lama.
- **Tujuan Solusi:** Menghadirkan satu web app terpadu berbasis **Google Apps Script + Google Sheets** yang responsif di HP dan PC, aman dengan pembatasan akses per peran, mendukung pemantauan efek samping terstandar **CTCAE v5.0**, status E-Resep real-time, pengingat WhatsApp, serta export laporan PDF/Excel.

---

## 2. Peran Pengguna (5 Peran) & Matriks Hak Akses
Sistem menggunakan login akun tervalidasi di backend (`code.gs` / `auth.gs`). Seluruh filter hak akses dilakukan di sisi server agar data pasien tidak bocor ke browser pengguna lain.

| Peran | Hak Akses & Tanggung Jawab Utama |
| :--- | :--- |
| **Admin** | Kelola akun pengguna (Dokter, Perawat, Apoteker, Pasien), kelola data master pasien, daftarkan kunjungan/antrean poli, atur & kelola jadwal kontrol/kemoterapi, kirim pengingat WhatsApp ke pasien, lihat dashboard ringkasan & export laporan PDF/Excel. |
| **Pasien** | Hanya melihat data miliknya sendiri: status antrean poli saat ini, status penyiapan obat/resep (`Antre` → `Racik` → `Siap Diambil`), jadwal kontrol/kemoterapi berikutnya, riwayat kunjungan ringkas, serta **lapor keluhan efek samping mandiri** (dengan panduan bahasa awam yang dipetakan ke **CTCAE v5.0**). |
| **Perawat** | Melihat daftar antrean poli hari ini, input skrining awal (TD, Nadi, Suhu, RR, Berat Badan, Tinggi Badan, kalkulasi IMT & BSA otomatis), melakukan asesmen/verifikasi efek samping pasien menurut standar **CTCAE v5.0** (Grade 1–5), dan melihat riwayat efek samping pasien. |
| **Dokter** | Melihat antrean poli beserta hasil skrining Perawat & tren grafik/riwayat skor **CTCAE v5.0**, input catatan medis (Diagnosis Kanker, Stadium, Siklus Kemoterapi, Rencana Terapi), membuat **E-Resep** langsung ke Apoteker, serta menentukan tanggal jadwal kontrol/kemoterapi berikutnya. |
| **Apoteker** | Menerima antrean **E-Resep** dari Dokter secara terurut, melakukan verifikasi obat/regimen, memperbarui status penyiapan (`Antre` → `Racik` → `Siap Diambil` → `Diserahkan`), dan menambahkan catatan edukasi penggunaan obat untuk pasien. |

---

## 3. Arsitektur & Lingkungan Kerja
- **Platform:** Google Apps Script (Web App) + Google Sheets (Database) + Tailwind/Vanilla CSS & JS Modern.
- **Keputusan Arsitektur (Modular GAS):**
  Karena aplikasi mencakup 5 peran dengan logika klinis CTCAE v5.0 dan E-Resep, digunakan arsitektur **Modular Google Apps Script** agar kode bersih, mudah dirawat, dan terhindar dari batasan file tunggal yang terlalu gemuk:
  1. `code.gs` — Entry point `doGet()`, router API backend, penguncian `LockService`, pencarian/filter/pagination backend, dan validasi sesi peran.
  2. `setup.gs` — *Safe Migration* (pembuatan & sinkronisasi 9 tab Google Sheets secara idempoten tanpa menghapus data eksisting).
  3. `auth.gs` — Autentikasi login, hashing SHA-256 + salt, manajemen token sesi via `CacheService`, dan guard otorisasi per peran.
  4. `index.html` — Kerangka utama antarmuka (shell SPA responsif, Safe Preview Mode, pemanggil `<?!= include(...) ?>`).
  5. `css.html` — Desain sistem **Anti-AI Clean & Medis Profesional** (latar putih bersih, aksen Emerald/Teal Muhammadiyah `#059669` / `#0F766E`, Slate `#0F172A`, grid 2–3 kolom, tabel *fluid typography*, mobile-first).
  6. `js.html` — Logika frontend, *Client-Side In-Memory Caching*, *Optimistic UI*, *Lazy Loading*, ikon SVG inline, tombol anti-deadlock, modal/toast kustom, serta generator cetak/export PDF & Excel (CSV/XLSX client-side dari data backend terotorisasi).
- **Target Perangkat:** Responsif penuh untuk **Mobile (HP)** dan **Desktop (PC/Laptop)**.
- **Batasan Teknis & Mitigasi (Reality Check):**
  1. *Keamanan Data Pasien di GAS:* Server (`code.gs`) **wajib** memeriksa token sesi dan hanya mengembalikan baris milik pasien tersebut saat role = `Pasien`. Dilarang mengirim seluruh isi sheet ke client.
  2. *Performa Google Sheets:* Menggunakan `getDisplayValues()`, caching memori di sisi klien untuk perpindahan tab 0 detik, serta pagination (`limit`/`offset`) dan filter murni di backend.
  3. *Pengingat WhatsApp:* Menggunakan tautan terstruktur `https://wa.me/62...` yang sudah terisi template pesan pengingat otomatis (tanpa memerlukan biaya API WhatsApp Business berbayar di versi awal).

---

## 4. Alur Kerja Aplikasi (User Flow End-to-End)

### A. Alur Pelayanan Harian di Poli Kanker
1. **Login:** Pengguna masuk sesuai akun (`Username`/`No. RM` + `Password`). Sistem memverifikasi hash di `auth.gs` dan mengarahkan langsung ke beranda sesuai peran.
2. **Pendaftaran & Antrean (Admin):** Admin memilih pasien (atau tambah pasien baru → No. RM / ID otomatis), lalu mendaftarkan kunjungan hari ini. Status awal: `Menunggu Skrining`.
3. **Skrining & Asesmen CTCAE (Perawat):**
   - Perawat membuka antrean `Menunggu Skrining`, memeriksa pasien, lalu mengisi tanda vital (TD, Nadi, Suhu, RR, BB, TB) dan memeriksa laporan efek samping mandiri dari pasien (jika ada) atau input baru berdasarkan **CTCAE v5.0**.
   - Status kunjungan otomatis berubah menjadi `Menunggu Dokter`.
4. **Pemeriksaan, Catatan Medis & E-Resep (Dokter):**
   - Dokter melihat hasil skrining Perawat + riwayat skor CTCAE v5.0 pasien.
   - Dokter mengisi Diagnosis, Stadium, Siklus Terapi, dan Rencana Tindakan.
   - Jika butuh obat/regimen kemoterapi, Dokter membuat **E-Resep** (otomatis masuk antrean Apoteker dengan status `Antre`) dan menjadwalkan **Tanggal Kontrol/Kemoterapi Berikutnya**.
   - Status kunjungan berubah menjadi `Menunggu Obat` (atau `Selesai` jika tanpa resep).
5. **Penyiapan Obat (Apoteker):**
   - Apoteker memproses E-Resep dari `Antre` → `Racik` → `Siap Diambil` → `Diserahkan`, plus catatan aturan pakai/efek samping yang perlu diwaspadai.
   - Setelah diserahkan, status kunjungan menjadi `Selesai`.
6. **Pantauan Pasien & Lapor Efek Samping Mandiri:**
   - Dari HP, Pasien melihat: posisi antrean poli, status resep obat (`Antre` / `Racik` / `Siap Diambil`), dan tanggal kontrol berikutnya.
   - Di rumah, jika mengalami keluhan (misal mual, muntah, demam, lemas, sariawan, kebas), Pasien mengisi form **Lapor Efek Samping** dengan pilihan gejala berbahasa awam yang otomatis dipetakan ke **CTCAE v5.0 Grade 1–4**. Jika terpilih Grade 3/4, muncul peringatan merah agar segera menghubungi layanan gawat darurat / poli RS Muhammadiyah.
7. **Pengingat & Pelaporan (Admin):**
   - Admin memantau daftar jadwal kontrol H-1 / H-3 dan klik tombol **Kirim Pengingat WA** untuk membuka WhatsApp dengan teks pesan otomatis.
   - Admin dapat mengekspor rekap kunjungan dan rekap efek samping CTCAE v5.0 ke **PDF (Cetak Rapi)** atau **Excel (CSV/Spreadsheet Export)**.

---

## 5. Desain Basis Data (Google Sheets — Tanpa Karakter Underscore `_`)

Seluruh tab sheet wajib bernama **PascalCase** tanpa karakter `_`. Pengambilan data di backend wajib menggunakan **konstanta indeks kolom (`COL`)**, bukan pencocokan teks header.

### Sheet 1: `Users`
Menyimpan akun login seluruh peran.
| Indeks | Nama Kolom | Tipe Data | Contoh Isi Data |
| :--- | :--- | :--- | :--- |
| 0 (`COL.ID`) | IDUser | String | `USR-202612-001` |
| 1 (`COL.USERNAME`) | Username | String | `dr.ahmad` / `RM-0001` |
| 2 (`COL.PASSWORD_HASH`) | PasswordHash | String | `sha256:9f86d0...` |
| 3 (`COL.NAMA`) | NamaLengkap | String | `dr. Ahmad Fauzi, Sp.PD-KHOM` |
| 4 (`COL.ROLE`) | Peran | Enum String | `Admin` / `Pasien` / `Dokter` / `Perawat` / `Apoteker` |
| 5 (`COL.ID_PAS_REF`) | IDPasienTerkait | String | `PSN-202612-001` (kosong jika staf) |
| 6 (`COL.STATUS`) | StatusAktif | Enum String | `Aktif` / `Nonaktif` |
| 7 (`COL.CREATED_AT`) | DibuatPada | Datetime String | `2026-12-02 08:00:00` |

### Sheet 2: `DataPasien`
Master data demografi pasien kanker rawat jalan.
| Indeks | Nama Kolom | Tipe Data | Contoh Isi Data |
| :--- | :--- | :--- | :--- |
| 0 | IDPasien | String | `PSN-202612-001` |
| 1 | NoRM | String | `RM-2026-0001` |
| 2 | NIK | String | `3374011205750001` |
| 3 | NamaPasien | String | `Siti Aminah` |
| 4 | TanggalLahir | Date String | `1975-05-12` |
| 5 | JenisKelamin | Enum String | `Perempuan` / `Laki-laki` |
| 6 | NoWhatsApp | String | `081234567890` |
| 7 | Alamat | String | `Jl. Ahmad Dahlan No. 12, Yogyakarta` |
| 8 | JenisKankerUtama | String | `Kanker Payudara (Ca Mammae)` |
| 9 | StadiumAwal | String | `Stadium IIB` |
| 10 | AlergiObat | String | `Tidak Ada` |
| 11 | DibuatPada | Datetime String | `2026-12-02 08:15:00` |

### Sheet 3: `KunjunganPoli`
Mencatat setiap kedatangan & status antrean rawat jalan harian.
| Indeks | Nama Kolom | Tipe Data | Contoh Isi Data |
| :--- | :--- | :--- | :--- |
| 0 | IDKunjungan | String | `KNJ-20261202-001` |
| 1 | NoAntrean | String | `A-001` |
| 2 | TanggalKunjungan | Date String | `2026-12-02` |
| 3 | IDPasien | String | `PSN-202612-001` |
| 4 | NamaPasien | String | `Siti Aminah` |
| 5 | DokterTujuan | String | `dr. Ahmad Fauzi, Sp.PD-KHOM` |
| 6 | JenisLayanan | Enum String | `Kontrol Rutin` / `Kemoterapi` / `Konsultasi Baru` |
| 7 | StatusAlur | Enum String | `Menunggu Skrining` / `Menunggu Dokter` / `Menunggu Obat` / `Selesai` / `Batal` |
| 8 | KeluhanUtama | String | `Kontrol siklus ke-3 dan agak mual` |
| 9 | DibuatOleh | String | `Admin Pendaftaran` |
| 10 | WaktuDaftar | Datetime String | `2026-12-02 08:20:00` |

### Sheet 4: `SkriningPerawat`
Hasil pemeriksaan tanda vital & antropometri per kunjungan.
| Indeks | Nama Kolom | Tipe Data | Contoh Isi Data |
| :--- | :--- | :--- | :--- |
| 0 | IDSkrining | String | `SKR-20261202-001` |
| 1 | IDKunjungan | String | `KNJ-20261202-001` |
| 2 | IDPasien | String | `PSN-202612-001` |
| 3 | TekananDarah | String | `120/80` |
| 4 | Nadi | Number | `82` |
| 5 | Suhu | Number | `36.7` |
| 6 | PernapasanRR | Number | `18` |
| 7 | BeratBadanKg | Number | `56` |
| 8 | TinggiBadanCm | Number | `158` |
| 9 | BSAM2 | Number | `1.56` |
| 10 | CatatanPerawat | String | `Pasien stabil, nafsu makan agak turun` |
| 11 | NamaPerawat | String | `Ns. Dewi Lestari, S.Kep` |
| 12 | WaktuSkrining | Datetime String | `2026-12-02 08:35:00` |

### Sheet 5: `CatatanDokter`
Rekam medis dokter onkologi per kunjungan.
| Indeks | Nama Kolom | Tipe Data | Contoh Isi Data |
| :--- | :--- | :--- | :--- |
| 0 | IDCatatan | String | `MED-20261202-001` |
| 1 | IDKunjungan | String | `KNJ-20261202-001` |
| 2 | IDPasien | String | `PSN-202612-001` |
| 3 | Diagnosis | String | `Ca Mammae Sinistra` |
| 4 | Stadium | String | `Stadium IIB` |
| 5 | SiklusTerapi | String | `Kemoterapi Siklus 3 (AC Regimen)` |
| 6 | InstruksiMedis | String | `Lanjut kemo siklus 3, tambah anti mual` |
| 7 | NamaDokter | String | `dr. Ahmad Fauzi, Sp.PD-KHOM` |
| 8 | WaktuPeriksa | Datetime String | `2026-12-02 09:10:00` |

### Sheet 6: `EfekSampingCTCAE`
Log pemantauan efek samping pasien terstandar **CTCAE v5.0** (input dari Pasien maupun verifikasi Perawat/Dokter).
| Indeks | Nama Kolom | Tipe Data | Contoh Isi Data |
| :--- | :--- | :--- | :--- |
| 0 | IDEfekSamping | String | `AE-202612-001` |
| 1 | IDPasien | String | `PSN-202612-001` |
| 2 | IDKunjungan | String | `KNJ-20261202-001` (atau `MANDIRI`) |
| 3 | TanggalLapor | Datetime String | `2026-12-02 08:38:00` |
| 4 | KategoriGejala | String | `Nausea (Mual)` |
| 5 | GradeCTCAE | Number (1-5) | `2` |
| 6 | DeskripsiKlinis | String | `Asupan oral berkurang tanpa penurunan BB bermakna` |
| 7 | KeluhanPasien | String | `Mual sejak kemarin sore, makan hanya setengah porsi` |
| 8 | StatusVerifikasi | Enum String | `Belum Diverifikasi` / `Terverifikasi Perawat` / `Ditindaklanjuti Dokter` |
| 9 | Pelapor | String | `Pasien: Siti Aminah` / `Perawat: Ns. Dewi` |
| 10 | TindakLanjut | String | `Diberikan Ondansetron 8mg sesuai resep` |

### Sheet 7: `ResepObat`
E-Resep dari Dokter dan status pemrosesan oleh Apoteker.
| Indeks | Nama Kolom | Tipe Data | Contoh Isi Data |
| :--- | :--- | :--- | :--- |
| 0 | IDResep | String | `RSP-202612-001` |
| 1 | IDKunjungan | String | `KNJ-20261202-001` |
| 2 | IDPasien | String | `PSN-202612-001` |
| 3 | NamaPasien | String | `Siti Aminah` |
| 4 | NamaDokter | String | `dr. Ahmad Fauzi, Sp.PD-KHOM` |
| 5 | DaftarObatJSON | JSON String | `[{"nama":"Ondansetron 8mg","dosis":"2x1 tab","jumlah":"10 tab","catatan":"Bila mual"}]` |
| 6 | StatusResep | Enum String | `Antre` / `Racik` / `Siap Diambil` / `Diserahkan` |
| 7 | CatatanApoteker | String | `Diminum 30 menit sebelum makan` |
| 8 | NamaApoteker | String | `apt. Rina Kartika, S.Farm` |
| 9 | WaktuResep | Datetime String | `2026-12-02 09:12:00` |
| 10 | WaktuUpdateStatus | Datetime String | `2026-12-02 09:35:00` |

### Sheet 8: `JadwalKontrol`
Jadwal kontrol & kemoterapi berikutnya + pelacakan pengingat WhatsApp.
| Indeks | Nama Kolom | Tipe Data | Contoh Isi Data |
| :--- | :--- | :--- | :--- |
| 0 | IDJadwal | String | `JDW-202612-001` |
| 1 | IDPasien | String | `PSN-202612-001` |
| 2 | NamaPasien | String | `Siti Aminah` |
| 3 | TanggalJadwal | Date String | `2026-12-23` |
| 4 | JamEstimasi | String | `09:00` |
| 5 | JenisAgenda | Enum String | `Kontrol Poli` / `Kemoterapi` / `Cek Lab` |
| 6 | DokterPJ | String | `dr. Ahmad Fauzi, Sp.PD-KHOM` |
| 7 | StatusJadwal | Enum String | `Terjadwal` / `Hadir` / `Dijadwal Ulang` / `Terlewat` |
| 8 | StatusPengingatWA | Enum String | `Belum Dikirim` / `Sudah Dikirim` |
| 9 | Catatan | String | `Bawa hasil lab darah lengkap H-1` |

### Sheet 9: `MasterCTCAE`
Referensi standar item efek samping **CTCAE v5.0** yang paling relevan untuk kanker rawat jalan beserta padanan bahasa awam untuk Pasien (Grade 1–5).
| Indeks | Nama Kolom | Tipe Data | Contoh Isi Data |
| :--- | :--- | :--- | :--- |
| 0 | KodeCTCAE | String | `CTCAE-NAU` |
| 1 | NamaIstilah | String | `Nausea (Mual)` |
| 2 | SistemOrgan | String | `Gastrointestinal` |
| 3 | Grade1Teks | String | `Ringan: Nafsu makan berkurang tapi kebiasaan makan tidak berubah` |
| 4 | Grade2Teks | String | `Sedang: Asupan makan/minum berkurang, belum turun BB drastis` |
| 5 | Grade3Teks | String | `Berat: Tidak cukup asupan kalori/cairan, perlu infus atau rawat` |
| 6 | Grade4Teks | String | `Darurat: Mengancam jiwa, butuh penanganan IGD segera` |
| 7 | Grade5Teks | String | `Kematian terkait efek samping` |

---

## 6. Aturan Validasi, Logika Khusus & Penanganan Batasan Teknis
1. **Penomoran Kode Unik Otomatis & Sekuensial:**
   - Seluruh ID (`PSN-YYYYMM-XXX`, `KNJ-YYYYMMDD-XXX`, `SKR-YYYYMMDD-XXX`, `MED-YYYYMMDD-XXX`, `AE-YYYYMM-XXX`, `RSP-YYYYMM-XXX`, `JDW-YYYYMM-XXX`) dihasilkan otomatis di backend menggunakan pemindaian `MAX + 1` pada periode aktif (bukan `rowCount + 1`) dan dilindungi `LockService.getScriptLock()`.
2. **Rumus Kalkulasi Otomatis (Skrining Perawat):**
   - **BSA (Body Surface Area - Rumus Mosteller):** `Math.sqrt((TinggiCm * BeratKg) / 3600)` dibulatkan 2 desimal (penting untuk referensi dosis kemoterapi onkologi).
   - **IMT (Indeks Massa Tubuh):** `BeratKg / ((TinggiCm / 100) ^ 2)`.
3. **Aturan Keselamatan CTCAE v5.0 (Clinical Safety Escalation):**
   - Jika `GradeCTCAE >= 3` (Grade 3 Berat atau Grade 4 Mengancam Jiwa):
     * Di sisi pasien, muncul **banner peringatan darurat merah** bertuliskan anjuran segera ke IGD / hubungi nomor poli RS Muhammadiyah.
     * Di dashboard Perawat dan Dokter, laporan tersebut otomatis muncul di urutan prioritas teratas dengan badge merah **URGENT (Grade ≥ 3)**.
   - Pasien hanya diizinkan memilih **Grade 1–4** saat lapor mandiri (Grade 5 hanya tercatat oleh tenaga medis/dokter).
4. **Integritas Alur Status Kunjungan & Resep:**
   - Dokter tidak dapat membuat E-Resep tanpa memilih kunjungan aktif pasien; Apoteker wajib mengikuti urutan status yang valid (`Antre` → `Racik` → `Siap Diambil` → `Diserahkan`).
5. **Keamanan & Sanitasi:**
   - Sanitasi semua teks input untuk mencegah CSV/Spreadsheet formula injection (awalan `=`, `+`, `-`, `@`).
   - Waktu dicatat dengan `Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss')` dan dibaca dengan `getDisplayValues()`.
   - Pengecekan input wajib (`required`), validasi nomor WhatsApp (normalisasi `08...` menjadi `628...` untuk link `wa.me`), serta tombol *submit* dengan `event.preventDefault()` dan `.withFailureHandler()`.

---

## 7. Rencana Antarmuka (UI/UX Anti-AI & Mobile-Friendly)
- **Identitas Visual:** Latar bersih `#F8FAFC` / `#FFFFFF`, aksen utama **Emerald/Teal Muhammadiyah** (`#059669` & `#0F766E`), teks utama **Slate** (`#0F172A`), badge semantik CTCAE (Grade 1 Hijau/Abu, Grade 2 Kuning/Amber, Grade 3 Oranye/Merah, Grade 4 Merah Pekat).
- **Ikonografi:** 100% ikon vektor SVG inline minimalis & tajam (tanpa emoji berlebihan).
- **Navigasi Pintar:** Navbar responsif dengan menu utama sesuai peran aktif + tombol "Lainnya" (overflow/drawer) pada layar HP agar tidak penuh sesak.
- **Tata Letak Komponen per Peran:**
  1. **Halaman Login:** Kartu bersih dengan logo medis Muhammadiyah SVG, input username/No. RM & password, serta modal/toast info akun demo awal (opsional saat setup baru).
  2. **Dashboard Metrik (Grid 2–3 Kolom):** Kartu statistik ringkas (misal: Pasien Terdaftar Hari Ini, Menunggu Skrining, Resep Antre/Racik, Alert CTCAE Grade ≥ 3).
  3. **Halaman Admin:** Manajemen Pendaftaran & Antrean, Master Pasien (search & pagination backend), Jadwal Kontrol + tombol **Pengingat WA**, serta Panel Laporan (filter rentang tanggal + tombol **Export Excel** & **Cetak/Export PDF**).
  4. **Halaman Perawat:** Daftar Antrean Skrining, Form Modal Skrining Tanda Vital (auto-hitung BSA & IMT), Tab Verifikasi & Input **CTCAE v5.0** lengkap dengan deskripsi Grade 1–5.
  5. **Halaman Dokter:** Daftar Antrean Dokter (menampilkan badge merah jika ada CTCAE Grade ≥ 3), Panel Riwayat Klinis & Grafik/Tabel Tren Efek Samping CTCAE v5.0, Form Catatan Medis + Pembuat **E-Resep Multi-Obat** + Input Jadwal Kontrol Berikutnya.
  6. **Halaman Apoteker:** Antrean E-Resep dengan filter status (`Antre`, `Racik`, `Siap Diambil`, `Diserahkan`), Modal Detail Resep & Update Status + Catatan Edukasi Obat.
  7. **Halaman Pasien (Mobile-First):** Kartu status antrean & status obat real-time (progress step), Kartu Jadwal Kontrol Berikutnya, Form Lapor Efek Samping Mandiri berbasis CTCAE v5.0 yang mudah dipahami awam, dan Riwayat Kunjungan Pribadi.

---

## 8. Kriteria Pengujian (Acceptance Checklist)
1. **Setup Awal (`setup.gs`):** Menjalankan fungsi `setupDatabase()` berhasil membuat seluruh 9 tab Google Sheets tanpa underscore (`_`), mengisi header yang benar, mengisi `MasterCTCAE` v5.0 & akun awal, dan aman bila dijalankan ulang (*Safe Migration* tidak menghapus data yang sudah ada).
2. **Keamanan Peran:** Login sebagai `Pasien` hanya menampilkan data milik pasien tersebut (uji coba ganti parameter ID di browser tetap ditolak oleh backend `code.gs`).
3. **Alur End-to-End Poli:** Admin daftar pasien → Perawat isi skrining + CTCAE → Dokter isi catatan medis + E-Resep + jadwal kontrol → Apoteker ubah status resep hingga `Diserahkan` → Pasien melihat pembaruan status secara akurat.
4. **Alert CTCAE v5.0:** Input efek samping Grade 3/4 memunculkan peringatan merah darurat pada Pasien serta menandai pasien sebagai **URGENT** di dashboard Perawat & Dokter.
5. **Pengingat WA & Export:** Tombol WA membuka link `wa.me` dengan format nomor `62...` dan isi pesan jadwal; tombol Export PDF dan Excel menghasilkan berkas laporan yang terbaca rapi.
6. **Responsivitas & Ketahanan UI:** Tampilan nyaman di layar HP (375px) maupun Desktop (1280px+); perpindahan menu menggunakan cache memori (instan) dan tombol kembali aktif normal bila terjadi error jaringan.

---

# ==============================================================================
# ZONA BAWAH: MASTER CONTEXT & LOGIKA SISTEM TERKINI (LIVING CONTEXT)
# ==============================================================================

### Status Arsitektur & Lingkungan Aktif
- **Status Projek:** Terimplementasi v1.1 (**SIKARAMU** — Redesign UI Teal/Mint + Manajemen Fitur Admin + Edukasi Digital 8 Video YouTube + Telekonsultasi Chat/WA + Pendaftaran Manual & Lupa Sandi + Katalog 20 Obat Kemoterapi BPJS/Fornas).
- **Lingkungan Target:** Google Apps Script (Web App Modular: `code.gs`, `setup.gs`, `auth.gs`, `index.html`, `css.html`, `js.html`) + Google Sheets.
- **Target Perangkat:** Responsif Mobile & Desktop (Sidebar Kiri di Desktop, Topbar + Drawer di Mobile).
- **Standar Desain:** Doctor Dashboard Teal/Mint (`#2FA4A4` / `#E8F6F6` / `#F7F9FB`), Grafik Batang SVG riil, Search Pill, 4 Quick Tiles, Panel Jadwal Kanan.

### Skema Kolom Database Terkini (20 Tab Tanpa Underscore)
1. `Users` (20 kolom: IDUser, Username, PasswordHash, NamaLengkap, Peran, IDPasienTerkait, StatusAktif, DibuatPada, NoWhatsApp, FiturNonaktifJSON, PermintaanResetJSON, SpesialisasiJadwal, FotoURL, NomorSTRSIP, PendidikanGelar, BiodataSingkat, Email, Alamat, NomorPegawai, JenisKelamin)
2. `DataPasien` (13 kolom: IDPasien, NoRM, NIK, NamaPasien, TanggalLahir, JenisKelamin, NoWhatsApp, Alamat, JenisKankerUtama, StadiumAwal, AlergiObat, DibuatPada, NoPendamping)
3. `KunjunganPoli` (11 kolom: IDKunjungan, NoAntrean, TanggalKunjungan, IDPasien, NamaPasien, DokterTujuan, JenisLayanan, StatusAlur, KeluhanUtama, DibuatOleh, WaktuDaftar)
4. `SkriningPerawat` (14 kolom: IDSkrining, IDKunjungan, IDPasien, TekananDarah, Nadi, Suhu, PernapasanRR, BeratBadanKg, TinggiBadanCm, BSAM2, CatatanPerawat, NamaPerawat, WaktuSkrining, KonteksJadwal)
5. `CatatanDokter` (9 kolom: IDCatatan, IDKunjungan, IDPasien, Diagnosis, Stadium, SiklusTerapi, InstruksiMedis, NamaDokter, WaktuPeriksa)
6. `EfekSampingCTCAE` (12 kolom: IDEfekSamping, IDPasien, IDKunjungan, TanggalLapor, KategoriGejala, GradeCTCAE, DeskripsiKlinis, KeluhanPasien, StatusVerifikasi, Pelapor, TindakLanjut, SiklusKemo)
7. `ResepObat` (11 kolom: IDResep, IDKunjungan, IDPasien, NamaPasien, NamaDokter, DaftarObatJSON, StatusResep, CatatanApoteker, NamaApoteker, WaktuResep, WaktuUpdateStatus)
8. `JadwalKontrol` (10 kolom: IDJadwal, IDPasien, NamaPasien, TanggalJadwal, JamEstimasi, JenisAgenda, DokterPJ, StatusJadwal, StatusPengingatWA, Catatan)
9. `MasterCTCAE` (8 kolom: KodeCTCAE, NamaIstilah, SistemOrgan, Grade1Teks, Grade2Teks, Grade3Teks, Grade4Teks, Grade5Teks)
10. `PengaturanFitur` (9 kolom: KodeFitur, NamaFitur, Deskripsi, AktifPasien, AktifDokter, AktifPerawat, AktifApoteker, DiubahOleh, WaktuUpdate)
11. `EdukasiDigital` (9 kolom: IDEdukasi, KategoriCTCAE, JudulMateri, PenangananCepat, TandaBahayaIGD, YoutubeURL, StatusTampil, DibuatOleh, WaktuUpdate)
12. `PesanKonsultasi` (11 kolom: IDPesan, IDPasien, NamaPasien, TargetPeran, PengirimID, PengirimNama, PengirimPeran, IsiPesan, LampiranGejala, WaktuKirim, StatusBaca)
13. `MasterObatBPJS` (9 kolom: KodeObat, NamaObatGenerik, SediaanKekuatan, StatusKlaimBPJS, RestriksiFornas, RestriksiApotekOnline, StatusAktif, DiubahOleh, WaktuUpdate)
14. `PengaturanKontakWA` (8 kolom: KodeKontak, NamaKebutuhan, DeskripsiSingkat, NomorWA, TemplatePesan, StatusAktif, DiubahOleh, WaktuUpdate)
15. `ProfilRumahSakit` (14 kolom: KodeProfil, NamaRumahSakit, UnitLayanan, DeskripsiRS, DeskripsiAplikasi, AlamatRS, JamOperasional, KeunggulanJSON, DiubahOleh, WaktuUpdate, BannerRSURL, HotlineIGD, HeroJudul, HeroSubjudul)
16. `ArtikelKanker` (11 kolom: IDArtikel, Kategori, Judul, Ringkasan, IsiLengkap, GambarURL, NomorKontak, TanggalTerbit, StatusTampil, DibuatOleh, WaktuUpdate)
17. `ObatAktifPasien` (8 kolom: IDObatAktif, IDPasien, NamaObatDosis, StatusBPJS, FrekuensiRute, IndikasiKlinis, Kategori, WaktuUpdate)
18. `CatatanDRP` (9 kolom: IDDRP, IDPasien, TanggalTemuan, JenisDRP, ObatTerkait, TemuanKlinis, RekomendasiApoteker, StatusDRP, NamaApoteker)
19. `EvaluasiFinansial` (11 kolom: IDEvaluasiFin, IDPasien, TanggalEvaluasi, SkorCOST, TingkatBeban, ParameterKendalaJSON, CatatanKualitatif, StatusRujukan, JalurRujukan, CatatanRujukan, DiubahOleh)
20. `LogIntervensiFarmasi` (11 kolom: IDIntervensi, WaktuTanggal, IDPasien, NamaPasien, JenisIntervensi, DomainPemicu, RingkasanIntervensi, LuaranKlinis, TanggalReEvaluasi, StatusIntervensi, Pelaksana)

### Logika Bisnis & Formula Hitung Berlaku
- **Otorisasi, Kontrol Fitur & Import Akun Massal (CSV):** Semua endpoint memvalidasi token sesi (`validateSession_`) serta izin fitur (`assertFeatureAllowed_`) dari matriks `PengaturanFitur` dikurangi `Users.FiturNonaktifJSON`. Peran `Pasien` terkunci pada `IDPasienTerkait`. Admin dapat mengimpor akun secara massal (hingga 250 baris per batch) via CSV (`;` atau `,`) di menu `User & Hak Akses` melalui endpoint `importUsersBulk` di `auth.gs`: password di-hash langsung dengan `SHA-256 + SIKARAMU_AUTH_SALT`, akun `Pasien` otomatis dibuatkan profil tertaut di `DataPasien` (`PSN-YYYYMM-XXX` & `RM-YYYY-XXXX`), penulisan memakai 1x batch `setValues()` + `LockService` + `SpreadsheetApp.flush()`, serta idempoten (username terdaftar otomatis dilewati).
- **Logo SIKARAMU, Beranda Publik Minimalis & CMS Admin:** Logo kustom SVG memadukan 12 sinar matahari Muhammadiyah dengan Pita Kesadaran Kanker pada Navbar `position: fixed; top: 0` (selalu di atas), Login Split-Panel Putih–Mint super bersih & minim teks, dan Sidebar. Halaman depan (`#publicLandingView`) menampilkan Hero ringkas + ilustrasi vektor Poli Onkologi (atau `BannerRSURL`), kalkulator BMI & BSA cepat, galeri foto/ilustrasi **Dokter, Perawat & Apoteker** (`Users.FotoURL` + upload terkompresi/Google Drive), kartu **Berita & Artikel Kanker** (`ArtikelKanker`) dengan modal `Baca Artikel`, video edukasi (`EdukasiDigital`), footer 4 kolom (`#sec-rs`), serta tombol WA mengambang (tanpa blok teks WA panjang berbaris). Di dalam panel Admin, pengelolaan konten dipisahkan menjadi menu Sidebar & Quick Tile khusus di urutan teratas: `Konten Beranda & Gambar` (teks hero/RS, banner beranda, foto & jadwal staf, nomor WA resmi RS), `Berita & Artikel Kanker`, dan `User & Hak Akses`, dilengkapi auto-provisioning sheet `ensureCmsSheetReady_` serta fitur upload foto langsung dari perangkat dengan kompresi `<canvas>` JPEG (`<= 38000` karakter) atau URL/Drive dengan pratinjau instan.
- **Kalkulasi BSA (Mosteller) & Riwayat Vital Kemo:** `sqrt((TinggiCm * BeratKg) / 3600)` dan **IMT:** `BeratKg / ((TinggiCm/100)^2)`. `SkriningPerawat` menyimpan kolom `KonteksJadwal` agar Perawat, Dokter, dan Admin dapat menginput dan memantau riwayat data vital per jadwal kemoterapi dari menu `Jadwal & WA` maupun `Data Pasien` (`Detail Klinis`).
- **Standar CTCAE v5.0, Pantauan Warna & Grafik Antar Siklus Kemo:** Skala 1–5 dipetakan ke 3 kategori warna (**Hijau / Oranye / Merah**) dan dicatat dengan atribut `SiklusKemo` (ditentukan manual atau diinferensikan otomatis dari `CatatanDokter`/`SkriningPerawat`). Endpoint `getPatientCTCAECycleChart` menyajikan grafik SVG tren Grade CTCAE antar siklus (`Siklus 1`, `Siklus 2`, dst.) beserta rincian per siklus untuk **Dokter, Perawat, dan Apoteker** (tersedia di menu `Efek Samping CTCAE`, `E-Resep Farmasi`, `Data Pasien`, dan modal `Detail Klinis`).
- **Kapasitas Menu per Peran:** Dokter (Antrean Poli + Periksa/E-Resep, CTCAE + Grafik Siklus & Pantauan Warna, Resep & Obat BPJS, Chat Medis, Data Pasien, Edit Profil & Biodata Mandiri `myProfile`), Perawat (Antrean Skrining + BSA/IMT, CTCAE Verifikasi + Grafik Siklus, Edukasi Digital, Jadwal & WA + Input Vital Kemo, Chat Keperawatan, Data Pasien + Riwayat Vital, Edit Profil & Biodata Mandiri `myProfile`), Apoteker (Dashboard, **Panel Intervensi Adaptif RISPRO**, **Rekonsiliasi Polifarmasi (`> 5` obat) & Identifikasi DRP**, **Evaluasi Beban Finansial / *Financial Toxicity* + Rujukan Cepat PKRS/PAP/BPJS**, **Log Aktivitas & Pelaporan Intervensi + Cetak/CSV**, Antrean E-Resep, CTCAE + Grafik Siklus, Katalog Obat BPJS, Chat Farmasi, Data Pasien/Alergi, Edit Profil & Biodata Mandiri `myProfile`), Admin (Kontrol penuh + Laporan PDF/Excel + Manajemen User, Fitur, Kontak WA, Artikel Kanker, Profil RS Beranda Publik, pantauan 4 modul Farmasi & Edit Profil Mandiri).
- **Kontak WhatsApp Resmi RS & Format Pesan Otomatis:** `PengaturanKontakWA` menyimpan kontak resmi rumah sakit per kebutuhan pasien beserta template pesan otomatis berbasis placeholder `{NAMA}`, `{NORM}`, dan `{KEBUTUHAN}` yang dapat dikelola Admin.
- **Tampilan Pasien Ramah Lansia (Minim Pop-Up):** Beranda Pasien menampilkan 4 tombol aksi besar berkontras tinggi serta strip tombol pill WhatsApp cepat 1-baris ringkas (`.wa-pill-strip` / `.wa-quick-pill`, tanpa blok teks deskripsi panjang); pelaporan CTCAE Pasien menggunakan alur inline 2 langkah berbasis pilihan tombol besar tanpa pop-up (disertai tombol darurat WA IGD bila memilih kondisi Merah), dan tiap subhalaman dilengkapi tombol besar `← Kembali ke Beranda`. Hal yang sama diterapkan pada bar WhatsApp Cepat di halaman Telekonsultasi Chat Pasien.
- **Edukasi & Telekonsultasi:** `EdukasiDigital` mendukung URL YouTube (`watch?v=`, `shorts/`, `youtu.be/`) yang dapat diubah Admin; `PesanKonsultasi` menghubungkan Pasien ↔ Perawat/Dokter/Apoteker + pantauan Admin (polling 12 detik) + `wa.me` (termasuk WA Pendamping). Tenaga kesehatan & Admin dapat langsung mencari nama/No. RM pasien dari `DataPasien` pada panel Telekonsultasi maupun klik tombol `Chat` di `Data Pasien` untuk memulai pengiriman pemberitahuan penting, serta seluruh peran mendukung fitur **Balas Pesan (*Reply* ala WhatsApp)** dengan bilah pratinjau, kotak kutipan, dan lompat-sorot ke pesan asli tanpa mengubah skema database.
- **Ketentuan Obat Kemoterapi BPJS:** `MasterObatBPJS` menyimpan 20 obat kemoterapi beserta Restriksi Fornas & Apotek Online yang otomatis tampil pada modal E-Resep Dokter dan antrean Apoteker.
- **Penomoran Sekuensial, Caching & Sinkronisasi Otomatis Semua Akun:** `MAX + 1` per periode dengan `LockService.getScriptLock()`, `SpreadsheetApp.flush()`, `getDisplayValues()` + index-based `COL`, in-memory caching + Optimistic UI + pagination backend, serta mekanisme *silent background auto-sync* (`startAutoSync` / `runAutoSyncTick` setiap 20 detik + `visibilitychange` & `window.focus` + *stale-while-revalidate* tiap pindah menu via `switchTab`) yang hanya me-render ulang DOM bila data berubah (`JSON.stringify`) dan menjeda overwrite saat modal/input aktif (`isUserBusyInUi()`) sehingga semua peran selalu mendapat data terbaru tanpa perlu klik segarkan manual.

### Log Pembaruan Resmi
- `v1.0 (Implementasi Awal)`: Seluruh kode modular `setup.gs`, `auth.gs`, `code.gs`, `index.html`, `css.html`, dan `js.html` selesai dibangun sesuai blueprint awal.
- `v1.1 (Revisi 6 Poin Terpadu)`: Redesign tampilan *Doctor Dashboard Teal/Mint*, Manajemen Fitur Admin, Edukasi Digital 8 video YouTube, Telekonsultasi Chat + WA, Pendaftaran manual + Lupa Kata Sandi, dan Katalog 20 Obat Kemoterapi BPJS/Fornas.
- `v1.2 (Kapasitas Peran & Pantauan Warna Dokter)`: Penyelarasan menu & dashboard sesuai kapasitas Dokter, Perawat, dan Apoteker (plus tombol 1-klik `resetDefaultFeatureMatrix` untuk Admin) serta fitur Pantauan Kondisi Keparahan Pasien **Hijau / Oranye / Merah** untuk Dokter.
- `v1.3 (Vital Kemo, Kontak WA Resmi RS & UI Ramah Lansia)`: Input dan riwayat vital per jadwal kemoterapi (`SkriningPerawat.KonteksJadwal`), pengaturan kontak WhatsApp resmi RS & format pesan otomatis (`PengaturanKontakWA`) oleh Admin, serta redesain tampilan Pasien ramah lansia minim pop-up (lapor keluhan inline 2 langkah berbasis pilihan klik, tombol navigasi besar, kartu WA 1-klik, dan toggle `Lihat` password login).
- `v1.4 (Grafik CTCAE per Siklus Kemo & Beranda Publik + Login Split-Panel)`: Penambahan kolom `EfekSampingCTCAE.SiklusKemo` dan grafik SVG pemantauan efek samping antar siklus kemoterapi untuk Dokter, Perawat, dan Apoteker; serta halaman Beranda Publik sebelum login (`ProfilRumahSakit`, layanan SIKARAMU, daftar aktif Dokter/Perawat/Apoteker, dan WA resmi RS) dengan overlay Autentikasi Split-Panel yang muncul saat tombol **Masuk** diklik.
- `v1.5 (Redesain Beranda Minimalis Putih–Mint, Foto Tim Medis & Logo Muhammadiyah–Kanker)`: Redesain tampilan Beranda & Login Split-Panel Putih–Mint ala portal RS referensi (lengkap dengan kalkulator BMI/BSA, kartu foto `Users.FotoURL` + konverter Google Drive untuk Dokter/Perawat/Apoteker, kartu video edukasi, footer mint 4 kolom, serta tombol WA mengambang) dan pembuatan Logo SVG kustom Matahari Muhammadiyah + Pita Kesadaran Kanker.
- `v1.6 (Navbar Fixed Atas, Ilustrasi Visual, Artikel Kanker CMS Admin & Login Clean Minim Teks)`: Perbaikan navbar `position: fixed; top: 0` agar selalu di atas, pengurangan kepadatan teks disertai ilustrasi SVG editorial (Poli Onkologi, potret Dokter/Perawat/Apoteker, dan thumbnail artikel), penambahan modul `ArtikelKanker` + modal `Baca Artikel` dan sub-tab CMS Admin (`Akun & Akses Fitur`, `Konten Beranda, Gambar & WA RS`, `Berita & Artikel Kanker`), serta penyederhanaan Login Split-Panel Putih–Mint agar ultra-clean.
- `v1.7 (Simplifikasi Blok WhatsApp, Menu CMS Khusus Admin & Upload Foto Perangkat)`: Penghapusan blok 5 kartu teks WA panjang dari Beranda Publik dan penyederhanaan menjadi tombol pill WhatsApp ringkas 1-baris pada Beranda & Telekonsultasi Pasien; pemindahan pengelolaan konten beranda ke menu teratas Sidebar & Dashboard Admin (`Konten Beranda & Gambar`, `Berita & Artikel Kanker`, `User & Hak Akses`); penambahan auto-provisioning sheet `ensureCmsSheetReady_` di `code.gs` & auto-ekstensi kolom profil di `auth.gs`; serta dukungan pilih/upload gambar dari perangkat dengan kompresi `<canvas>` JPEG (`<= 38000` karakter) plus pratinjau langsung pada form banner RS, foto staf, dan artikel kanker.
- `v1.8 (Sinkronisasi Otomatis Real-Time Semua Akun)`: Semua akun yang login (Pasien, Dokter, Perawat, Apoteker, Admin) kini otomatis menyinkronkan data tanpa harus menekan tombol segarkan melalui polling latar senyap setiap 20 detik (`startAutoSync` / `runAutoSyncTick` + `runGasBg`), sinkronisasi otomatis saat kembali membuka tab browser/fokus layar (`visibilitychange` & `focus`), serta *stale-while-revalidate* setiap berpindah menu (`switchTab`). Dilengkapi penjaga `isUserBusyInUi()` agar tidak menimpa form/pop-up/laporan yang sedang diisi, perbandingan payload agar tampilan tidak berkedip, dan indikator status `Sinkron Otomatis (HH:MM)` di sidebar.
- `v1.9 (4 Modul Apoteker Fase II RISPRO & Edit Profil/Biodata Mandiri Staf)`: Penambahan 4 tab database tanpa underscore (`ObatAktifPasien`, `CatatanDRP`, `EvaluasiFinansial`, `LogIntervensiFarmasi`) plus auto-provisioning `ensurePharmacistSheets_` untuk akun Apoteker (+ pantauan Admin): **Panel Intervensi Adaptif Apoteker** (deteksi pemicu CTCAE/DRP/Finansial + aksi cepat), **Rekonsiliasi Polifarmasi (`> 5` obat aktif) & DRP** (termasuk sinkron E-Resep), **Evaluasi Beban Finansial (COST Scale + Rujukan Cepat PKRS/PAP/BPJS)**, dan **Log Aktivitas & Pelaporan Intervensi** (4 KPI domain + ekspor CSV/Cetak). Sekaligus perluasan tab `Users` (`NomorSTRSIP`, `PendidikanGelar`, `BiodataSingkat`) dan endpoint `getOwnProfile` / `updateOwnProfile` agar **Dokter, Perawat, dan Apoteker** dapat mengedit profil, biodata, jadwal, dan upload foto langsung dari menu **`Profil & Biodata Saya`** di akun masing-masing.
- `v1.10 (Penyederhanaan UI Minimalis 4 Modul Apoteker)`: Penyelarasan seluruh tampilan 4 modul Apoteker (`Intervensi Adaptif`, `Polifarmasi & DRP`, `Beban Finansial`, `Log & Pelaporan`) ke tema Teal/Mint SIKARAMU yang bersih, menghapus warna-warni kontras berlebih serta memangkas teks & tombol agar ramah dan mudah digunakan oleh apoteker yang kurang terbiasa dengan teknologi.
- `v1.11 (Sidebar Buka/Tutup Mode Ikon & Notifikasi Otomatis Web + Email + WA Gateway)`: Penambahan tombol toggle `#sidebarToggleBtn` pada Sidebar Desktop (`.sidebar.collapsed` lebar `68px` hanya ikon SVG + tooltip); serta sistem notifikasi otomatis dua arah (`Pasien` <-> `Dokter`, `Perawat`, `Apoteker`, `Admin`) lewat lonceng `#notifBellBtn` + toast otomatis + notifikasi browser saat auto-sync 20 detik, terintegrasi dengan pengiriman **Email otomatis** (`MailApp.sendEmail` menggunakan kolom `Users.Email`) dan dukungan **Webhook WhatsApp Gateway** opsional (`WA_API_URL` & `WA_API_TOKEN` di `ScriptProperties`).
- `v1.12 (Animasi Loading Logo Matahari SIKARAMU Minimalis)`: Penggantian teks memuat awal di `#landingDynamicRoot` ([index.html](file:///Applications/Antigravity%20IDE.app/Contents/project/index.html)) dan `renderLoadingView` ([js.html](file:///Applications/Antigravity%20IDE.app/Contents/project/js.html)) menjadi animasi logo SIKARAMU minimalis berukuran proporsional (`92px` / `84px`) dengan 12 sinar matahari berputar halus (`@keyframes sikaramuSunSpin` di [css.html](file:///Applications/Antigravity%20IDE.app/Contents/project/css.html)).
- `v1.13 (Auto-Hapus Notifikasi Dibaca & Animasi Loading Ciri Khas SIKARAMU)`: Notifikasi yang sudah dibuka di modal otomatis ditandai terbaca (`SIKARAMU_DISMISSED_NOTIFS` di `localStorage`) dan langsung membersihkan angka badge lonceng agar pesan tidak menumpuk; serta penyempurnaan animasi loading menjadi ciri khas SIKARAMU dengan halo aura hijau-emas berdenyut halus, 12 sinar matahari berputar, wordmark `SIKARAMU`, dan bilah progres gradasi hijau-emas.
- `v1.14 (Tombol Logout 1-Tap HP, Scroll Sidebar Mobile & Katalog Obat Kemo Ringkas + Resepkan Dokter)`: Penambahan `overflow-y: auto` pada `.sidebar` mobile + tombol `Log Out` 1-tap di `.mobile-topbar` ([index.html](file:///Applications/Antigravity%20IDE.app/Contents/project/index.html), [css.html](file:///Applications/Antigravity%20IDE.app/Contents/project/css.html)); penyederhanaan katalog `Obat Kemoterapi BPJS` (`renderBPJSDrugsView`) dengan pop-up `Detail` aturan Fornas/Apotek Online; serta tombol `+ Resepkan` khusus Dokter (`quickPrescribeBPJSDrug` di [code.gs](file:///Applications/Antigravity%20IDE.app/Contents/project/code.gs)) yang langsung mengirim E-Resep ke Apoteker dan notifikasi ke Perawat.
- `v1.15 (Import Akun Login Massal via CSV — Khusus Admin)`: Penambahan endpoint `importUsersBulk` di `auth.gs` (validasi peran Admin, `LockService`, batch `setValues()` ke `Users` 17 kolom dan auto-provisioning profil tertaut di `DataPasien` untuk peran `Pasien`, hashing `SHA-256 + salt`, serta idempoten melewati username eksisting) dan tombol + modal **Import CSV Massal** (`openBulkImportUsersModal`, parser CSV otomatis `;`/`,`, pratinjau validasi, dan unduh template CSV) pada menu `User & Hak Akses` di `js.html` & `css.html`.
- `v1.16 (Penghapusan Tab "Semua" pada Seksi Tim Medis Beranda Publik)`: Menghapus tab filter `Semua` pada seksi `Dokter, Perawat & Apoteker` di Beranda Publik (`js.html`) dan menetapkan tab bawaan ke `Dokter` (pilihan tab: `Dokter`, `Perawat`, `Apoteker`) agar halaman beranda tetap ringkas dan tidak terlalu panjang di-scroll.
- `v1.17 (Pembaruan Profil Mandiri 5 Peran — Pasien vs Tenaga Kesehatan & Admin)`: Perluasan *Safe Migration* tab `Users` menjadi 20 kolom (`Alamat`, `NomorPegawai`, `JenisKelamin`) dan `DataPasien` menjadi 13 kolom (`NoPendamping`) di `setup.gs`, `code.gs`, dan `auth.gs` (dengan auto-ekstensi kolom `ensureUsersProfileCols_` & `ensurePasienProfileCols_`). Membuka akses menu **`Profil & Data Diri Saya`** bagi `Pasien` (di Sidebar + Beranda Pasien) dengan form khusus **Jenis Penyakit Kanker** (pilihan standar + ketik manual), **Jenis Kelamin**, **No. RM Pasien** (validasi anti-duplikat), **No. Pendamping**, dan **Alamat Rumah** yang otomatis sinkron ke tab `Users` & `DataPasien` serta tampil pada menu Data Pasien Nakes/Admin; sementara profil `Dokter`, `Perawat`, `Apoteker`, dan `Admin` diperkaya field **Alamat**, **No. Telepon/WA**, **Nomor Pegawai**, dan **Jenis Kelamin**.
- `v1.18 (Cari Pasien & Mulai Chat Langsung + Fitur Reply Pesan ala WhatsApp)`: Penambahan pencarian pasien murni backend (`listPatients`) langsung di panel kiri **Telekonsultasi Chat** (beserta badge **`Mulai Chat`** untuk pasien baru, tombol cepat **`Chat`** di tabel `Data Pasien`, dan tombol **`WA Pendamping`**) agar Perawat, Dokter, Apoteker, dan Admin dapat proaktif mengirim pemberitahuan penting; serta penambahan fitur **Balas Pesan (*Reply* ala WhatsApp)** di setiap bubble chat untuk semua 5 peran (tombol **`Balas`**, bilah pratinjau kutipan, kotak kutipan di bubble chat, dan klik kutipan untuk melompat & menyorot pesan asli) di `js.html` & `css.html`.
- `v1.19 (Favicon Logo Resmi SIKARAMU di Tab Browser Multi-Platform)`: Pembuatan aset logo resmi SIKARAMU (`favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon-192x192.png`, `apple-touch-icon.png`), format klasik 2-ukuran BMP 32-bit pada `favicon.ico`, urutan tag prioritas ICO/PNG + `mask-icon` + cache-buster `?v=2` pada `index.html` agar 100% kompatibel dengan Safari (macOS/iOS), Chrome, Edge, dan Firefox, penyalinan otomatis ke `dist/` pada `build-vercel.js`, serta `.setFaviconUrl()` pada `code.gs`.
- `v1.20 (Penghapusan Tombol WA Pribadi Staf di Ruang Chat Pasien)`: Menghapus deretan tombol `WhatsApp <Nama Staf>` pribadi dari header ruang Telekonsultasi Chat khusus peran `Pasien` di `js.html` agar tampilan ruang chat ringkas dan privasi kontak pribadi tenaga kesehatan terjaga.
- `v1.21 (Penguatan Simpan Profil Mandiri Pasien & Anti-Reset Dropdown Safari)`: Penambahan fallback aman `getPasienNoPendampingCol_()` di `auth.gs` (agar `getOwnProfile` & `updateOwnProfile` Pasien tetap berhasil meski `code.gs` belum ikut diperbarui), penambahan `onchange="this.dataset.dirty='1'"` pada form profil di `js.html` untuk mencegah auto-sync mereset dropdown di Safari, serta kotak pesan status/error persisten `#ownProfileFeedback` di atas tombol Simpan.
- `v1.22 (Carousel Horizontal 4 Kotak Beranda Publik — Tim Medis, Artikel & Video Edukasi)`: Mengubah 3 seksi Beranda Publik (`#sec-tim`, `#sec-artikel`, `#sec-edukasi`) menjadi carousel horizontal 1 baris sejajar 4 kotak di Desktop (2 di Tablet, geser sentuh 84% di Mobile) lengkap dengan tombol panah kiri/kanan (`‹` `›`) di `js.html` & `css.html`, serta menaikkan batas pengiriman `educations` & `articles` di `code.gs` (`getPublicLandingData`) dari 4 menjadi 30 item agar seluruh video edukasi dan artikel aktif dapat diakses.
