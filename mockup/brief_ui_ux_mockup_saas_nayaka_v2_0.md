# Brief UI/UX Mockup SaaS NAYAKA (v2.0)

Dokumen ini menjadi acuan desain mockup web **NAYAKA** untuk *pitch deck*, validasi konsep, dan demonstrasi mata kuliah Bisnis Intelijen. Mockup merepresentasikan produk SaaS analitik retensi pelanggan ritel multi-cabang yang berfungsi sebagai **lapisan analitik di atas sistem POS** (*analytics overlay*), bukan sistem kasir pengganti.

---

## 1. Identitas & Ringkasan Produk

- **Nama:** NAYAKA
- **Tagline:** *“Lead Your Business Forward.”*
- **Konsistensi Penamaan:** Gunakan **NAYAKA** secara konsisten di seluruh antarmuka (pastikan tidak ada sisa penamaan lama seperti *LoyalKu*).
- **Pengguna Utama:** Pemilik bisnis, manajer operasional, dan tim pemasaran/CRM bisnis ritel multi-cabang yang memiliki sistem keanggotaan (*membership*) dan dapat mengekspor data transaksi POS.
- **Masalah Utama:** Data transaksi dan pelanggan tersebar di berbagai outlet, menyulitkan identifikasi pelanggan bernilai tinggi, deteksi dini pelanggan yang mulai pasif, serta evaluasi kinerja antar-cabang.
- **Nilai Utama (*Value Proposition*):** Menyatukan ekspor data POS menjadi segmentasi pelanggan berbasis RFM & estimasi CLV yang langsung diterjemahkan menjadi prioritas tindakan retensi.
- **Batasan Produk:** NAYAKA adalah lapisan analitik di atas POS yang sudah digunakan. Untuk mockup ini, impor, ekspor, rekomendasi, dan integrasi hanya simulasi; jangan menampilkan seolah-olah sudah terhubung ke POS atau mengirim kampanye sungguhan.

---

## 2. Tujuan Pengalaman Pengguna (UX Goals)

Pengguna non-teknis harus dapat menyelesaikan alur pemahaman hingga pengambilan keputusan dalam **kurang dari 3 klik**:

1. **Orientasi Cepat (*5-Second Rule*):** Memahami kesehatan bisnis, total omzet, dan titik risiko retensi utama dalam sekali lihat di halaman Ringkasan.
2. **Identifikasi Risiko & Peluang:** Menemukan segmen prioritas—khususnya *Hibernating* dan *At Risk*—serta membandingkan kinerja antar-cabang.
3. **Eksplorasi & Eksekusi:** Membuka rincian segmen, membaca rekomendasi taktis, dan mengekspor daftar pelanggan terkurasi ke format CSV untuk dieksekusi di kanal pemasaran eksternal.
4. **Transparansi Metodologi:** Memahami asal data, rumus metrik, dan batasan asumsi tanpa merasa kebingungan oleh istilah teknis.
5. **Simulasi *Data Onboarding*:** Mengalami proses unggah CSV bertahap lengkap dengan pemetaan kolom dan umpan balik validasi error yang manusiawi.

---

## 3. Matriks Persona, Kebutuhan & Solusi UI

| Persona | Kebutuhan Utama | Solusi UI pada Mockup |
| :--- | :--- | :--- |
| **Pemilik / CEO** | Ringkasan kinerja makro, tren pendapatan, dan besaran omzet yang terancam hilang (*churn risk*). | Kartu KPI utama, grafik tren bulanan, dan panel sorotan nilai pendapatan pada segmen *Hibernating* & *At Risk*. |
| **Manajer Operasional** | Membandingkan performa antar-outlet (Modern Trade vs. General Trade) dan mendeteksi cabang bermasalah. | Filter global berbasis `StoreID`/tipe outlet serta widget **Perbandingan Performa Outlet** langsung di halaman Ringkasan. |
| **Tim Pemasaran / CRM** | Memilih segmen target, memahami perilaku belanja mereka, dan mengunduh daftar ID untuk kampanye. | Kartu profil 6 segmen RFM, tabel pelanggan dengan pencarian/filter cabang, dan tombol **Ekspor CSV Simulasi**. |

---

## 4. Sistem Visual, Warna & Tipografi (*Design System*)

### A. Palet Warna & Peran Semantik
Gunakan prinsip kontras tinggi (minimal **WCAG AA 4.5:1** untuk teks) dengan nuansa memimpin, cerdas, terpercaya, dan membantu mengambil kendali:

| Peran | Nama & Kode Hex | Penggunaan Utama |
| :--- | :--- | :--- |
| **Brand Primary** | Deep Plum `#2E1A47` | Sidebar navigasi, elemen identitas brand, header tabel utama. |
| **Action / Accent** | Electric Cobalt `#2563EB` | Tombol CTA utama (*Lihat Demo*, *Ekspor CSV*), sorotan grafik aktif, status fokus. |
| **Canvas Background** | Warm Ivory `#FAF9F6` | Latar belakang utama aplikasi agar mata tidak cepat lelah saat membaca tabel. |
| **Surface / Card** | Pure White `#FFFFFF` | Latar kartu KPI, kontainer grafik, dan modal dengan *border* halus `#E5E7EB`. |
| **Text Primary** | Charcoal Ink `#111827` | Judul halaman, angka KPI utama, dan isi tabel. |
| **Text Muted** | Slate Gray `#4B5563` | Label sub-judul, keterangan sumbu grafik, dan *timestamp*. |
| **Status Positif** | Emerald `#059669` | Status validasi CSV berhasil, pertumbuhan positif, indikator segmen *Champions/Loyal*. |
| **Status Peringatan** | Amber `#D97706` | Peringatan data perlu diperiksa, banner disclaimer simulasi, sorotan segmen *At Risk*. |
| **Status Risiko** | Crimson `#DC2626` | Error validasi CSV, alert penurunan tajam, indikator segmen *Hibernating/Lost*. |

*Catatan Aksesibilitas:* Jangan pernah membedakan status atau segmen hanya menggunakan warna; selalu sertakan **ikon, label teks, atau pola** pendamping.

### B. Tipografi & Hierarki Angka
- **Font Utama:** `Plus Jakarta Sans` atau `Inter` (untuk judul dan teks antarmuka).
- **Aturan Angka (`tabular-nums`):** Wajib mengaktifkan properti CSS `font-variant-numeric: tabular-nums` pada seluruh angka KPI, persentase, harga, dan kolom tabel agar sejajar vertikal dan mudah dibandingkan.

---

## 5. Arsitektur Informasi & Spesifikasi Halaman

### Banner Global Wajib (*Top Utility Bar*)
- Letakkan bar tipis setinggi **32px** (*sticky* di paling atas layar) pada halaman demo maupun seluruh halaman aplikasi dengan latar `#FEF3C7` dan teks `#92400E`:
  > **Mode Simulasi:** Menggunakan *Data Simulasi FMCG 2022 (5.020 baris transaksi, 447 pelanggan)* — bukan data penjualan riil Kalbe Nutritionals.

---

### A. Landing Page (Alur *Pitching* & Konversi)

Disusun dengan ritme visual yang fokus pada pembuktian nilai analitik sebelum penawaran paket:

1. **Hero Section (Above the Fold):**
   - Badge kecil: `Analitik Retensi Pelanggan Ritel Multi-Cabang`
   - Judul: **NAYAKA — Lead Your Business Forward.**
   - Sub-judul: Ubah ekspor data transaksi POS dari seluruh cabang menjadi peta retensi pelanggan yang terukur—tanpa mengganti sistem kasir Anda.
   - CTA Utama (Biru): **Lihat Demo Interaktif** | CTA Sekunder (Outline): **Pelajari Cara Kerja**
2. **Interactive Product Preview (Sorotan Utama):**
   - Tampilkan pratinjau visual *dashboard* Ringkasan dalam bingkai browser bersih dengan badge sudut **"Data Demo FMCG 2022"** dan anotasi kecil yang menunjuk pada fitur utama (misal: *"Deteksi otomatis 29,8% pelanggan Hibernating"*).
3. **Masalah vs. Solusi (2 Kolom Kontras):**
   - *Masalah:* Laporan POS standar hanya mencatat transaksi harian, menyembunyikan pelanggan setia yang mulai menghilang dan ketimpangan performa antar-cabang.
   - *Solusi NAYAKA:* Pemetaan otomatis skor RFM, estimasi CLV, dan rekomendasi taktis berbasis data yang sudah Anda miliki.
4. **Cara Kerja (4 Langkah Linear):**
   - `1. Ekspor dari POS` → `2. Unggah & Petakan CSV` → `3. Tinjau Insight RFM & Cabang` → `4. Ekspor Segmen untuk Aktivasi`
5. **Paket Langganan (Hipotesis Bisnis Pitch):**
   - Cantumkan label jelas di atas bagian ini: *"Simulasi Paket Komersial (Hipotesis Validasi Konsep)"*.
   - **Starter:** Rp499.000/bulan (hingga 5 outlet)
   - **Growth (Populer):** Rp999.000/bulan (hingga 20 outlet)
   - **Scale:** Rp1.999.000/bulan (hingga 50 outlet)
   - **Enterprise:** Konsultasi harga (>50 outlet)
   - *Catatan kaki terpisah (Pendapatan Tambahan Opsional/Hipotesis):* Layanan tambahan opsional meliputi onboarding dan pembersihan data khusus, integrasi POS khusus, serta pendampingan analitik tambahan (tidak wajib dibeli dan belum tersedia secara komersial).
6. **Penutup (Footer CTA):** Ajakan mencoba demo interaktif atau mendaftar program uji coba (*pilot*).

---

### B. Aplikasi SaaS (Ruang Kerja Analitik)

#### Struktur Kerangka (*App Shell*)
- **Sidebar Kiri (240px, Deep Plum `#2E1A47`):**
  - Logo NAYAKA di atas.
  - 5 Menu Navigasi Utama: **Ringkasan**, **Segmen Pelanggan**, **Cohort & CLV**, **Data & Impor**, **Pengaturan**.
  - **Kartu Status Dataset (di bagian bawah sidebar):** Menampilkan sumber data aktif (`Dataset: Simulasi FMCG 2022`), tanggal *snapshot* (`1 Jan 2023`), dan tombol pintas `Ganti / Impor CSV`.
- **Top Header Bar (64px, Putih):**
  - Kiri: Judul halaman aktif + *breadcrumb*.
  - Kanan: **Bar Filter Global** berisi *dropdown* `Periode (Jan–Des 2022)`, `Tipe Outlet (Semua / Modern Trade / General Trade)`, dan `Outlet (Semua / 14 StoreID)`.

---

#### Halaman 1: Ringkasan (*Executive & Operational Overview*)

Tata letak grid 12 kolom yang seimbang antara kebutuhan CEO dan Manajer Operasional:

- **Baris 1 — 4 Kartu KPI Utama:**
  1. **Total Pendapatan (Dataset Demo):** `Rp162.043.000` *(sub-teks: dari 5.020 baris data transaksi)*
  2. **Pelanggan Unik:** `447` *(sub-teks: tersebar di 14 outlet aktif)*
  3. **Average Order Value (AOV):** `Rp32.279` *(disertai ikon info tooltip definisi)*
  4. **Tidak Kembali >90 Hari:** `30 Pelanggan (6,7%)` *(label deskriptif; tooltip menegaskan ini adalah metrik historis, bukan prediksi AI)*

- **Baris 2 — Tren & Tindakan Prioritas (Rasio 7 : 5 Kolom):**
  - **Kiri (7 Kolom) — Grafik Tren Pendapatan & Pelanggan Aktif:** *Line/area chart* bulanan (Jan–Des 2022) dengan *toggle* beralih antara tampilan `Pendapatan (Rp)` dan `Pelanggan Unik`.
  - **Kanan (5 Kolom) — Panel "Perlu Perhatian Segera":** Kartu sorotan beraksen *amber/merah* yang memanggil perhatian ke dua segmen paling kritis:
    - **Hibernating:** `133 pelanggan (29,8%)` menyumbang `28,0% pendapatan` → tombol aksi **"Tinjau & Reaktivasi →"**
    - **At Risk:** `52 pelanggan (11,6%)` menyumbang `14,4% pendapatan` → tombol aksi **"Lihat Rincian →"**

- **Baris 3 — Distribusi Segmen & Perbandingan Cabang (Rasio 6 : 6 Kolom):**
  - **Kiri (6 Kolom) — Distribusi 6 Segmen RFM:** *Horizontal stacked/grouped bar chart* yang membandingkan `% Jumlah Pelanggan` vs `% Kontribusi Pendapatan` untuk ke-6 segmen.
  - **Kanan (6 Kolom) — Perbandingan Performa Outlet:** Grafik batang atau tabel ringkas yang membandingkan **Modern Trade (6 outlet)** vs **General Trade (8 outlet)** serta daftar 5 outlet dengan rasio pelanggan *At Risk/Hibernating* tertinggi berdasarkan `StoreID`.

---

#### Halaman 2: Segmen Pelanggan (*Actionable Segmentation*)

- **Header Penjelasan Skala Skor:**
  - Tampilkan kotak info ringkas di atas daftar segmen: *"Panduan Skor RFM (Snapshot 1 Jan 2023): Menggunakan skala 1–5 di mana **Skor 1 = Terbaik** (paling baru belanja, paling sering, nilai tertinggi) dan **Skor 5 = Terendah**."*
- **Tampilan Utama (Grid Kartu atau Tabel Komparasi 6 Segmen):**
  - Menampilkan **Champions (63 | 14,1% pel | 19,9% rev)**, **Loyal (67 | 15,0% | 16,1%)**, **Potential Loyalist (94 | 21,0% | 16,5%)**, **At Risk (52 | 11,6% | 14,4%)**, **Hibernating (133 | 29,8% | 28,0%)**, dan **Lost (38 | 8,5% | 5,2%)**.
  - Setiap kartu mencantumkan: Profil perilaku singkat, rentang skor R-F-M (misal: `R:4–5, F:4–5` dengan label *"Lama tidak berkunjung"*), dan **Rekomendasi Tindakan Taktis** (misal untuk *Hibernating*: *"Kirim penawaran bundling SKU populer melalui kanal WhatsApp/CRM untuk memicu kunjungan ulang"*).
- **Tampilan Rincian Segmen (Drawer / Sub-halaman saat Segmen Diklik):**
  - Header profil segmen + kotak rekomendasi tindakan (dengan badge `Saran Analitik — Eksekusi Manual`).
  - Toolbar tabel: Pencarian `CustomerID`, filter `StoreID`, dan tombol biru **"Ekspor CSV Terpilih (Simulasi)"**.
  - Tabel daftar pelanggan demo: Hanya menampilkan **ID Samaran** (contoh: `CUST-0142`), `StoreID Utama`, `Terakhir Transaksi`, `Frekuensi Baris`, `Total Belanja`, dan `Skor RFM`. Tidak ada nama asli, nomor telepon, atau alamat.
  - Mekanisme centang (*checkbox*) baris pelanggan; saat dicentang, muncul *floating action bar* untuk mengunduh file CSV simulasi.

---

#### Halaman 3: Cohort & CLV (*Retention & Value Estimation*)

- **Bagian Atas — Ringkasan Estimasi CLV (Customer Lifetime Value):**
  - Badge wajib di header kartu: **`Estimasi Proxy — Bukan Prediksi Tervalidasi`**.
  - Menampilkan rata-rata estimasi CLV keseluruhan dan perbandingan per segmen (misal: CLV *Champions* vs *Hibernating*).
  - Panel rumus transparan yang selalu terlihat:
    $$\text{Estimasi CLV} = \text{AOV} \times \text{Frekuensi Tahunan} \times 25\%\text{ (Asumsi Margin)} \times 2\text{ Tahun (Horizon)}$$
- **Bagian Bawah — Matriks Cohort Retensi Pelanggan (2022):**
  - Tabel *heatmap* retensi bulanan berdasarkan bulan transaksi pertama pelanggan.
  - **Aturan Wajib:** Sertakan kolom **"Ukuran Cohort ($N$)"** tepat di sebelah kiri bulan akuisisi agar pengguna memahami bobot sampel di setiap baris, serta legenda intensitas warna yang ramah buta warna.

---

#### Halaman 4: Data & Impor (*Interactive CSV Onboarding*)

Menyediakan *stepper* 3 langkah interaktif untuk mensimulasikan integrasi data POS:

1. **Langkah 1 — Unggah File:**
   - Area *drag-and-drop* CSV beserta 3 tombol skenario simulasi cepat agar penguji/dosen bisa langsung mencoba semua kondisi:
     - `Muat Contoh CSV Valid (FMCG 2022)`
     - `Simulasi Peringatan (Format Tanggal Campuran)`
     - `Simulasi Error (Kolom StoreID Hilang)`
   - Sertakan *Empty State* yang jelas bagi pengguna yang belum mengunggah data (menampilkan panduan format kolom minimal dari POS).
2. **Langkah 2 — Pemetaan Kolom (*Column Mapping*):**
   - Tabel pencocokan kolom CSV pengguna ke skema NAYAKA (`CustomerID`, `TransactionID`, `TransactionDate`, `SalesAmount`, `StoreID`, `StoreType`) lengkap dengan pratinjau 3 baris data pertama.
   - Tampilkan catatan bantuan: *"Catatan: TransactionID boleh muncul berulang untuk beberapa SKU dalam satu struk; sistem akan mengelompokkannya berdasarkan CustomerID dan tanggal."*
3. **Langkah 3 — Hasil Validasi & Konfirmasi:**
   - **Status Berhasil (Hijau):** Menampilkan ringkasan baris valid (5.020 baris), jumlah pelanggan unik terdeteksi (447), dan tombol **"Terapkan ke Workspace (Simulasi)"**.
   - **Status Perlu Diperiksa (Amber):** Menjelaskan baris yang memiliki anomali ringan dan opsi pembersihan otomatis.
   - **Status Gagal (Merah):** Menjelaskan penyebab spesifik dalam bahasa non-teknis (contoh: *"Kolom wajib 'StoreID' tidak ditemukan. Pastikan ekspor POS menyertakan kode cabang."*) beserta tombol kembali ke langkah pemetaan.

---

## 6. Kamus Data, Angka Acuan & Aturan Akurasi Ketat

### A. Angka Acuan Dataset Demo (FMCG 2022)

| Metrik | Nilai Demo | Aturan Penyajian di UI |
| :--- | ---: | :--- |
| **Periode** | 1 Jan–31 Des 2022 | Tampilkan sebagai rentang data historis |
| **Baris Data Transaksi** | 5.020 | **Jangan** menyebutnya 5.020 transaksi unik |
| **Pelanggan** | 447 | Pelanggan unik (`CustomerID`) |
| **Outlet / Toko** | 14 | 6 Modern Trade dan 8 General Trade (`StoreID`) |
| **SKU** | 10 | Jumlah varian produk |
| **Pendapatan** | Rp162.043.000 | Sebut sebagai total pendapatan pada dataset demo |
| **AOV** | Rp32.279 | Sertakan tooltip definisi rumus |
| **Tidak Kembali dalam 90 Hari** | 6,7% (30 pelanggan) | Bersifat deskriptif; **jangan** disebut prediksi churn |

### B. Distribusi Segmen RFM Acuan

| Segmen | Pelanggan | Share Pelanggan | Share Pendapatan |
| :--- | ---: | ---: | ---: |
| **Champions** | 63 | 14,1% | 19,9% |
| **Loyal** | 67 | 15,0% | 16,1% |
| **Potential Loyalist** | 94 | 21,0% | 16,5% |
| **At Risk** | 52 | 11,6% | 14,4% |
| **Hibernating** | 133 | 29,8% | 28,0% |
| **Lost** | 38 | 8,5% | 5,2% |

### C. Aturan Validasi Metodologi
1. **Identitas Transaksi & Cabang:** `TransactionID` **tidak unik** (1 transaksi dapat terdiri dari beberapa baris item/SKU). Gunakan `StoreID` sebagai kunci unik cabang karena nama outlet yang sama dapat muncul lebih dari sekali.
2. **Definisi Skor RFM:** Dihitung per titik *snapshot* **1 Januari 2023**. Menggunakan urutan terbalik dari konvensi umum: **Skor 1 = Terbaik**, **Skor 5 = Terburuk**. Wajib ditulis eksplisit di UI.
3. **Batasan Klaim Analitik:** Tidak ada klaim sinkronisasi otomatis ke POS, pengiriman pesan WhatsApp/email otomatis, pembayaran aktif, model AI prediksi churn, maupun penggunaan data pelanggan Kalbe yang nyata.

---

## 7. Interaksi, Responsivitas & Aksesibilitas

- **Alur Klik Wajib (Happy Path & Edge Case):**
  - *Alur 1 (Keputusan Retensi):* `Landing Page` → `Lihat Demo` → `Ringkasan` → klik segmen `Hibernating` → tinjau profil & rekomendasi → centang beberapa `CustomerID` → klik `Ekspor CSV Simulasi` (memicu unduhan file `.csv` contoh atau notifikasi pratinjau file).
  - *Alur 2 (Validasi Data):* `Data & Impor` → pilih skenario CSV → sesuaikan `Pemetaan Kolom` → lihat status validasi (sukses, perlu diperiksa, dan error).
- **Gerakan & Transisi:**
  - Transisi antar-tab, buka/tutup *drawer*, dan pembaruan filter menggunakan durasi `150–250 ms` (`ease-out`).
  - Matikan animasi *scroll reveal* di *landing page* apabila browser mengaktifkan `prefers-reduced-motion`.
  - Hindari angka KPI yang berputar/berubah terus-menerus (*infinite animation*), efek berkedip, atau *parallax* berat.
- **Responsivitas & Keyboard:**
  - *Desktop-first* (1280px–1440px) untuk kenyamanan membaca tabel dan matriks *cohort*.
  - Pada layar tablet/mobile (<768px), ubah *sidebar* menjadi *drawer* navigasi ringkas dan buat tabel dapat digulir secara horizontal (*horizontal scroll*) tanpa memotong teks.
  - Seluruh elemen interaktif (termasuk *tooltip* definisi metrik) harus dapat diakses menggunakan tombol `Tab` dan `Enter/Space` dengan cincin fokus (*focus ring*) yang terlihat jelas.

---

## 8. Checklist Validasi Desain Akhir

- [ ] Nama dan tagline menggunakan **NAYAKA — Lead Your Business Forward.**
- [ ] Tidak ada sisa nama *LoyalKu* pada mockup.
- [ ] Produk tampil sebagai analitik retensi yang melengkapi POS, bukan POS pengganti.
- [ ] Harga dan batas outlet sama dengan deck; *add-on* disebut hipotesis dan terpisah dari langganan.
- [ ] Angka demo cocok dengan kamus data dan diberi label simulasi secara konsisten.
- [ ] Tidak ada klaim churn prediktif atau integrasi *live* yang belum dibuat.
- [ ] Metrik memiliki definisi/tooltip yang jelas dan mematuhi aturan skor RFM terbalik (`1 = Terbaik`) serta asumsi CLV (`25% margin × 2 tahun`).
- [ ] Alur demo utama dapat diklik dari Ringkasan sampai detail segmen dan ekspor CSV simulasi.
- [ ] Alur Data & Impor memiliki keadaan sukses, peringatan, kosong (*empty state*), dan error yang jelas.
- [ ] Animasi ringan, tidak mengganggu pembacaan, dan menghormati `prefers-reduced-motion`.
- [ ] Tampilan desktop dan mobile teruji; rasio kontras warna serta navigasi keyboard dapat digunakan dengan baik.