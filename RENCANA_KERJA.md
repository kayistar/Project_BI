# Rencana Kerja Kelompok (3 Orang)

**Proyek:** LoyalKu × Kalbe Nutritionals — RFM + CLV
**Dataset:** `raw/` (5.020 baris, 447 pelanggan, 1 tahun 2022, data simulasi)
**Durasi acuan:** 10 hari kerja
**Aturan utama:** kerja paralel maksimal; jangan ada dua orang menunggu pekerjaan yang sama.

---

## 1. Ringkasan peran

| Kode | Peran | Fokus utama | Beban |
|---|---|---|---|
| **A** | Data & Analytics Lead | Cleaning, RFM, K-Means, CLV, cohort/churn deskriptif, notebook, insight | ~35% |
| **B** | BI Dashboard Developer | Star schema, data model, 2 halaman dashboard, interaktivitas, publish | ~33% |
| **C** | Product & Delivery Lead | Startup LoyalKu, mockup Figma, business model, proyeksi, assembly PPT | ~32% |

Pembagian ini mengikuti bobot rubrik: A memikul metode (15%) + cleaning (10%), B memikul dashboard (15%), C memikul Proyek 1 (40%) + kerapian deck.

---

## 2. Aturan kolaborasi

1. **Satu file, satu pemilik.**
   - A: `notebook/`, `mart/`
   - B: `dashboard/`
   - C: `deck/`, `mockup/`
2. **Satu sumber kebenaran angka:** `mart/mart_final.csv`. Semua angka di dashboard dan deck harus berasal dari file ini, bukan hitungan ulang.
3. **Nama file versioned:** `mart_rfm_v1.csv` → `mart_rfm_v2.csv` → `mart_final.csv`. Jangan menimpa tanpa alasan.
4. **Freeze angka:** setelah Handoff 2, angka tidak boleh berubah kecuali ada bug fatal (dan harus dicatat di `docs/CHANGELOG.md`).
5. **Sync harian 15 menit** (akhir hari): apa yang selesai, apa yang macet, apa yang dibutuhkan besok.
6. **Komunikasi blocker:** kalau A terlambat > 1 hari, B lanjut dengan `mart_rfm_v1.csv`; jangan menunggu versi final.

### Konvensi nama file

| Folder | Pola | Contoh |
|---|---|---|
| `notebook/` | `01_cleaning.ipynb`, `02_rfm_kmeans.ipynb`, `03_clv_cohort.ipynb` | milik A |
| `mart/` | `dim_*.csv`, `fact_transaction.csv`, `mart_rfm_*.csv` | milik A |
| `dashboard/` | `LoyalKu.pbix` atau `LINK.md` (Tableau Public) | milik B |
| `deck/` | `Proyek2_Analisis.pptx`, `Proyek1_PitchDeck.pptx` | milik C |
| `mockup/` | `LoyalKu.fig`, `screen_*.png` | milik C |

---

## 3. Fase kerja & paralelisasi

### 3.1 Peta fase

| Fase | Hari | A (Data) | B (Dashboard) | C (Startup/Deck) | Titik temu |
|---|---|---|---|---|---|
| **F0 Kickoff** | D1 | Kunci definisi: snapshot 1 Jan 2023, 6 segmen, formula CLV, daftar KPI | Ikut definisi + wireframe 2 halaman | Ikut definisi + narasi LoyalKu | **Wajib bareng** |
| **F1 Build 1** | D2–D4 | Cleaning 5 isu + RFM v1 + data mart | Star schema + **Halaman 1** pakai data v1 + peta 14 toko | Riset masalah, target user, kompetitor, market size, business model | **Paralel penuh** |
| **Handoff 1** | D4 (akhir hari) | Serah `mart_rfm_v1.csv` + data dictionary | Validasi angka vs notebook | — | Sync 30 menit |
| **F2 Build 2** | D5–D7 | K-Means k=4 + CLV + cohort + churn deskriptif | **Halaman 2**: segmen, kontribusi revenue, profil demografi, matriks aksi | Proyeksi keuangan + Figma mockup (pakai screenshot sementara) | **Paralel penuh** |
| **Handoff 2** | D7 (akhir hari) | Serah `mart_final.csv` — **angka dibekukan** | Serah screenshot dashboard final | Terima aset | Sync 1 jam |
| **F3 Assembly** | D8–D9 | Tulis metode, hasil, insight, Q&A bank | QA interaktivitas, publish, rekam backup demo | Rakit 2 deck + mockup final + desain | Paralel, C menunggu aset B |
| **F4 Rehearsal** | D10 | Latihan bagian analisis | Latihan demo dashboard | Latihan pembuka & penutup | **Wajib bareng** |
| **Submit** | D10+ | Dataset + notebook | Link dashboard | 2 PPT + mockup | Bersama |

### 3.2 Kalender konkret (jika mulai Senin, 30 Nov 2026)

| Hari | Tanggal | Fase | Deliverable hari itu |
|---|---|---|---|
| D1 | Sen, 30 Nov | F0 | Definisi terkunci, wireframe, folder siap |
| D2 | Sel, 1 Des | F1 | Notebook cleaning jalan; model star schema jadi |
| D3 | Rab, 2 Des | F1 | RFM v1; Halaman 1 versi data v1; draft pitch deck |
| D4 | Kam, 3 Des | F1 + Handoff 1 | `mart_rfm_v1.csv` diterima B |
| D5 | Jum, 4 Des | F2 | K-Means; Halaman 2 mulai; mockup skeleton |
| D6 | Sen, 7 Des | F2 | CLV + cohort; Halaman 2 selesai; proyeksi keuangan |
| D7 | Sel, 8 Des | F2 + Handoff 2 | `mart_final.csv` + screenshot final |
| D8 | Rab, 9 Des | F3 | Draft PPT 2 lengkap; mockup final |
| D9 | Kam, 10 Des | F3 | QA dashboard + deck; rekam demo backup |
| D10 | Jum, 11 Des | F4 | Rehearsal penuh + perbaikan terakhir |

> Kalau deadline berbeda, geser kalender; **urutan fase jangan diubah**.

### 3.3 Yang benar-benar paralel vs tidak

**Paralel penuh (D2–D7):**
- A: cleaning/RFM/CLV (Python) — tidak bergantung pada B dan C.
- B: desain + data model + dashboard — bergantung pada A hanya di angka, bukan di struktur.
- C: riset startup + bisnis + keuangan — tidak bergantung pada data sama sekali sampai tahap mockup.

**Setengah paralel:**
- B mengerjakan Halaman 1 dari `raw/` + `mart_rfm_v1`, bukan menunggu final.
- C membuat mockup dengan screenshot sementara, diganti di D8.

**Tidak boleh paralel (harus berurutan):**
1. Definisi metrik, nama segmen, formula CLV → semua harus sepakat sebelum coding.
2. Skema data mart → dikunci D1, tidak diubah setelah D4.
3. Pembekuan angka final → sebelum dashboard & deck dirakit.
4. Screenshot dashboard → sebelum mockup final.
5. Rehearsal → setelah semua aset jadi.

---

## 4. Kontrak handoff (agar B tidak ikut ngoding)

A wajib menghasilkan file dengan **nama kolom persis** berikut.

### 4.1 `mart/dim_customer.csv`

| Kolom | Tipe | Keterangan |
|---|---|---|
| customer_id | int | PK |
| age | int | sudah diimputasi |
| age_band | string | 18–24, 25–34, 35–44, 45–54, 55+ |
| age_imputed | 0/1 | flag |
| gender | string | "Wanita"/"Pria" (dari 0/1) |
| marital_status | string | Married/Single, sudah diimputasi |
| marital_imputed | 0/1 | flag |
| income | float | juta rupiah/bulan, sudah diimputasi |
| income_band | string | <5, 5–10, 10–20, >20, Tidak diketahui |
| income_imputed | 0/1 | flag |

### 4.2 `mart/dim_product.csv`

`product_id, product_name, price, category`
(category = turunan: Snack / Candy / Beverage / Dairy)

### 4.3 `mart/dim_store.csv`

`store_id, store_name, group_store, type, latitude, longitude`

### 4.4 `mart/dim_date.csv`

`date, year, month, month_name, quarter, day_name, is_weekend`

### 4.5 `mart/fact_transaction.csv`

| Kolom | Keterangan |
|---|---|
| transaction_key | surrogate unik `TRX-00001`… (pengganti TransactionID yang duplikat) |
| transaction_id | ID asli (boleh duplikat, jangan dipakai sebagai PK) |
| customer_id | FK |
| product_id | FK |
| store_id | FK |
| date | tanggal |
| qty | jumlah item |
| price | harga satuan |
| total_amount | qty × price |

### 4.6 `mart/mart_rfm.csv` → `mart_final.csv`

| Kolom | Keterangan |
|---|---|
| customer_id | PK |
| recency | hari sejak transaksi terakhir ke snapshot |
| frequency | jumlah baris transaksi |
| monetary | total belanja (Rp) |
| aov | monetary / frequency |
| r_score, f_score, m_score | 1–4, **1 = terbaik** |
| rfm_score | string 3 digit, mis. "111" |
| rfm_sum | 3–12, makin kecil makin baik |
| segment | 6 segmen (lihat kamus data) |
| cluster | hasil K-Means 0–3 |
| clv | CLV proxy (Rp) |

### 4.7 `mart/cohort_retention.csv` (pendukung, opsional untuk dashboard)

`cohort_month, month_index (0–11), active_customers, cohort_size, retention_rate`

**Definisi yang tidak boleh berbeda antara A dan B:**

| Metrik | Definisi |
|---|---|
| Snapshot | **1 Januari 2023** |
| Segmen | **6 nama tetap**: Champions, Loyal, Potential Loyalist, At Risk, Hibernating, Lost |
| CLV | `AOV × frequency × 0,25 (margin asumsi) × 2 (tahun horizon)` |
| Churn | `last_purchase < snapshot − 90 hari` — **deskriptif, bukan model** |
| "Transaksi" | **baris/line item (5.020)**, bukan `nunique(transaction_id)` (4.908) |

---

## 5. Rincian tugas per orang

### A — Data & Analytics Lead

**F1 (D2–D4)**
- [ ] Notebook `01_cleaning.ipynb`: load `sep=";"`, parse tanggal & koma desimal
- [ ] Tangani 5 isu: 111 ID duplikat, 3 marital kosong, 16 income = 0, 3 age ≤ 3, `price_x/price_y`
- [ ] Buat surrogate `transaction_key`; jangan hapus baris duplikat ID
- [ ] Bangun 4 dimensi + 1 fakta
- [ ] RFM v1 + quartile score (pakai `rank(method="first")` sebelum `qcut` agar tidak error ties)
- [ ] Export `mart_rfm_v1.csv` + data dictionary
- [ ] Tulis ringkasan cleaning (sebelum/sesudah) untuk slide

**F2 (D5–D7)**
- [ ] K-Means k=4 (log1p + StandardScaler, `random_state=42`, `n_init=20`)
- [ ] Bandingkan cluster vs rule-based segment; catat silhouette (acuan: 0,350)
- [ ] Hitung CLV + CLV per segmen
- [ ] Cohort retention 12 bulan (matriks)
- [ ] Churn deskriptif 90 hari + label "bukan model prediktif"
- [ ] Analisis demografi per segmen (age band, income band, gender, marital)
- [ ] Kontribusi revenue per segmen + top 20% pelanggan
- [ ] Export `mart_final.csv`, `cohort_retention.csv`
- [ ] Tulis 5 insight + rekomendasi aksi per segmen

**F3 (D8–D9)**
- [ ] Slide metode, hasil, insight (lihat pembagian slide)
- [ ] Q&A bank + angka pendukung
- [ ] Cek ulang semua angka di deck = `mart_final.csv`

**Definisi selesai A:** `mart_final.csv` bisa dibuka B tanpa error, tidak ada `NaN` di kolom kunci, total revenue = Rp162.043.000, 447 baris customer, 5.020 baris fakta.

---

### B — BI Dashboard Developer

**F1 (D2–D4)**
- [ ] Buat koneksi ke CSV; model star schema (1 fakta–4 dimensi), relasi one-to-many
- [ ] Pastikan `transaction_key` sebagai PK fakta, bukan `transaction_id`
- [ ] Halaman 1 **Business Overview**: Total Revenue, Total Qty, Total Transaksi, Active Customers, AOV
- [ ] Tren revenue bulanan; Top 10 produk; peta 14 toko (lat/long)
- [ ] Filter: bulan, store type, group store, gender, marital status
- [ ] Tema warna konsisten (hijau Kalbe + netral), format Rupiah, judul jelas

**F2 (D5–D7)**
- [ ] Halaman 2 **Analytics & Insights** (jangan mengulang KPI hal. 1)
- [ ] Distribusi 6 segmen + share pelanggan
- [ ] Kontribusi revenue per segmen
- [ ] Rata-rata Recency/Frequency/AOV/CLV per segmen
- [ ] Profil demografi per segmen (age band, income band, gender, marital)
- [ ] Heatmap R × F atau scatter R–F berwarna segmen
- [ ] Matriks rekomendasi aksi per segmen
- [ ] Tooltip & cross-filter berfungsi; uji klik tiap visual

**F3 (D8–D9)**
- [ ] Publish (Tableau Public / PBI) + tulis `dashboard/LINK.md`
- [ ] Export screenshot resolusi tinggi ke `mockup/` untuk C
- [ ] Rekam video demo 2–3 menit sebagai backup
- [ ] Siapkan jawaban teknis: kenapa `transaction_key`, kenapa filter begini

**Definisi selesai B:** dashboard bisa dibuka dari link publik tanpa login, 2 halaman, semua filter berfungsi, angka sama dengan `mart_final.csv`.

---

### C — Product & Delivery Lead

**F1 (D2–D4)**
- [ ] Riset masalah: retensi pelanggan ritel FMCG multi-cabang
- [ ] Target user: pemilik/manager ritel dengan 5–50 cabang
- [ ] Kompetitor: CRM konvensional, loyalty app, tools akuntansi — tabel perbandingan
- [ ] Value proposition + one-liner LoyalKu
- [ ] Market size sederhana (TAM/SAM/SOM, asumsi jelas)
- [ ] Business model: subscription tier + add-on analitik
- [ ] Draft 11 slide Proyek 1

**F2 (D5–D7)**
- [ ] Proyeksi keuangan 12 bulan: biaya, harga, break-even (asumsi eksplisit)
- [ ] Figma mockup: dashboard LoyalKu, halaman segmentasi + rekomendasi aksi
- [ ] Integrasikan screenshot B sebagai "BI Engine"
- [ ] Roadmap produk (3 fase)

**F3 (D8–D9)**
- [ ] Rakit `deck/Proyek2_Analisis.pptx` (11 bagian) dari slide A + B
- [ ] Rakit `deck/Proyek1_PitchDeck.pptx` (11 bagian)
- [ ] Konsistensi visual, penomoran, disclaimer data simulasi
- [ ] Cek klaim angka di deck = `mart_final.csv`

**Definisi selesai C:** dua deck lengkap 11 bagian, mockup bisa di-klik, tidak ada angka karangan, disclaimer dataset tercantum.

---

## 6. Pembagian slide & pitching

### Proyek 2 (11 bagian)

| Bagian | Owner |
|---|---|
| 1. Cover & judul | C |
| 2. Latar belakang & masalah bisnis | C |
| 3. Dataset & deskripsi variabel | A |
| 4. Data cleaning / preprocessing | A |
| 5. Metode analisis (RFM, K-Means, CLV) | A |
| 6. Hasil analisis | A |
| 7. Dashboard hal. 1 Business Overview | B |
| 8. Dashboard hal. 2 Analytics & Insights | B |
| 9. Insight utama | A |
| 10. Rekomendasi keputusan bisnis | A + B |
| 11. Kesimpulan | C |

### Proyek 1 (11 bagian)

| Bagian | Owner |
|---|---|
| 1. Cover & one-liner | C |
| 2. Masalah | C |
| 3. Solusi | C |
| 4. Produk/prototype | B + C |
| 5. Peluang pasar | C |
| 6. Model bisnis | C |
| 7. Kompetitor & keunggulan | C |
| 8. Strategi pemasaran | C |
| 9. Tim & peran | C |
| 10. Proyeksi keuangan & roadmap | C |
| 11. Penutup | C |

### Pitching (±12 menit, 3 pembicara)

| Waktu | Siapa | Isi |
|---|---|---|
| 0–3 menit | C | Masalah, solusi, target user, value proposition |
| 3–7 menit | A | Bukti data: segmen, CLV, insight |
| 7–10 menit | B | Demo dashboard + mockup |
| 10–12 menit | C | Model bisnis, proyeksi, penutup |

Semua wajib bisa menjawab pertanyaan dasar bagian lain (rubrik pitching 15%).

---

## 7. Pemetaan rubrik → owner → bukti

| Rubrik | Bobot | Owner | Bukti fisik |
|---|---|---|---|
| Kesesuaian & pemahaman dataset | 5% | A | Slide 3 + `docs/DATA_DICTIONARY.md` |
| Data cleaning & preprocessing | 10% | A | `01_cleaning.ipynb` + tabel sebelum/sesudah |
| Ketepatan metode & kualitas analisis | 15% | A | RFM + K-Means + CLV + evaluasi |
| Kualitas dashboard & interaktivitas | 15% | B | 2 halaman + filter + link |
| Kedalaman insight & rekomendasi | 10% | A (tulis), B (visual) | Slide 9–10 + matriks aksi |
| PPT, demonstrasi, presentasi | 5% | C | Deck rapi + rehearsal |
| **Proyek 2 total** | **60%** | | |
| Identifikasi masalah & peluang | 5% | C | Slide 2–3 P1 |
| Solusi, target user, value proposition | 5% | C | Slide 3–5 P1 |
| Riset kompetitor & model bisnis | 5% | C | Slide 7 + tabel kompetitor |
| Kualitas mockup & kelayakan ide | 10% | C (aset B) | Figma + screenshot |
| Pitch deck, penyampaian, Q&A | 15% | Semua | Rehearsal + Q&A bank |
| **Proyek 1 total** | **40%** | | |

---

## 8. Risiko & mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| B menunggu data A | Halaman 2 molor | Halaman 1 dari raw; placeholder; swap saat Handoff 1 |
| Angka notebook ≠ dashboard | Ditanya dosen, tidak konsisten | Satu sumber `mart_final.csv`; freeze D7 |
| C memakai angka karangan di mockup | Kehilangan kredibilitas | Mockup hanya pakai screenshot B |
| A kehabisan waktu untuk CLV | Metode kurang | Prioritaskan RFM + K-Means dulu; CLV versi sederhana |
| 3 orang edit satu PPT | File konflik | C satu-satunya assembler |
| Ditanya "data asli?" | Dianggap mengarang | Disclaimer di slide 3 + README |
| Ditanya "kenapa churn tidak dimodelkan?" | Dianggap tidak paham | Jawab dengan Q&A bank no. 7 |
| Laptop mati saat demo | Presentasi gagal | Video backup + file lokal |

---

## 9. Q&A bank (hafalkan jawabannya)

1. **Ini data asli Kalbe?**
   Bukan. Data simulasi studi kasus FMCG 2022, 5.020 baris, 447 pelanggan. Tugas memperbolehkan data dummy, yang dinilai adalah metode dan insight.
2. **Kenapa hanya 1 tahun?**
   Cukup untuk jendela RFM 12 bulan dan CLV proxy. Tidak cukup untuk seasonality antar-tahun, dan itu di luar topik kami.
3. **Kenapa snapshot 1 Januari 2023?**
   Agar Recency bermakna dalam hari. Kalau memakai tanggal hari ini, recency menjadi ~1.400 hari dan tidak valid.
4. **Kenapa Frequency memakai jumlah baris, bukan TransactionID?**
   Ada 111 TransactionID yang dipakai lebih dari sekali oleh pelanggan/tanggal berbeda. Menghitung `nunique` akan undercount sekitar 2,2%.
5. **Kenapa Monetary memakai AOV?**
   Agar tidak double-count dengan Frequency. Total belanja tetap dihitung terpisah untuk kontribusi revenue.
6. **Kenapa K=4?**
   Silhouette tertinggi di k=4 (0,350) dan tiap cluster berisi 79–161 pelanggan, cukup besar untuk diprofilkan. k=5 dan k=6 lebih rendah (0,319 / 0,300).
7. **Kenapa churn tidak dimodelkan?**
   Hanya 30 dari 447 pelanggan (6,7%) yang churn dan tidak ada sinyal demografis. Model klasifikasi akan tidak stabil; kami memakai churn sebagai metrik deskriptif.
8. **Asumsi CLV dari mana?**
   Margin kotor 25% dan horizon 2 tahun adalah asumsi yang dinyatakan terbuka. Kami sertakan analisis sensitivitas, bukan mengklaim angka pasti.
9. **Kenapa tidak ada Market Basket?**
   97,7% transaksi hanya berisi satu item, sehingga tidak ada keranjang untuk dianalisis. Aturan asosiasi akan menyesatkan.
10. **Bagaimana validasi data?**
    Tidak ada child row yatim, `TotalAmount = Price × Qty` untuk 5.020 baris, harga sesuai tabel produk, dan total revenue konsisten Rp162.043.000.
11. **Apa rekomendasi paling penting?**
    Fokus retensi pada segmen Champions/Loyal yang menyumbang porsi revenue terbesar, dan win-back terukur untuk At Risk — bukan diskon massal.
12. **Apa keterbatasan proyek?**
    Data simulasi, 1 tahun, tanpa biaya/HPP riil dan tanpa riwayat kampanye. Rekomendasi bersifat prioritas berbasis perilaku, bukan prediksi pasti.

---

## 10. Jika waktu kurang dari 7 hari

Urutan yang boleh dipotong:
1. Cohort retention (dipindah ke slide pendukung, bukan dashboard).
2. Analisis demografi per segmen (cukup 2 variabel: income band + marital).
3. K-Means (fokus rule-based RFM dulu; K-Means jadi bonus).
4. Mockup Figma interaktif → cukup 3 layar statis.

Yang **tidak boleh** dipotong: cleaning yang terdokumentasi, RFM, CLV, dashboard 2 halaman, disclaimer data simulasi.

---

## 11. Checklist submission

### Proyek 2
- [ ] `raw/` — 4 CSV + legend
- [ ] `mart/` — dimensi, fakta, `mart_final.csv`, cohort
- [ ] `notebook/` — 3 notebook bisa dijalankan ulang
- [ ] `dashboard/` — file/link + screenshot
- [ ] `deck/Proyek2_Analisis.pptx` — 11 bagian
- [ ] Sumber dataset & disclaimer simulasi tercantum
- [ ] Semua anggota bisa menjelaskan bagiannya

### Proyek 1
- [ ] `deck/Proyek1_PitchDeck.pptx` — 11 bagian
- [ ] `mockup/` — Figma link + export
- [ ] Tabel kompetitor + proyeksi keuangan
- [ ] Latihan pitching 3 pembicara

---

## 12. Template sync harian (15 menit)

```
Tanggal:
Hadir:

SELESAI hari ini:
1.
2.

MACET / BLOCKER:
1. (butuh siapa, kapan)

BESOK:
A:
B:
C:

KEPUTUSAN BARU (jika ada):
```

---

## 13. Changelog keputusan

| Tanggal | Keputusan | Alasan |
|---|---|---|
| 29 Nov 2026 | Topik dikunci RFM + CLV | Data mendukung; churn/forecast/basket tidak |
| 29 Nov 2026 | Snapshot 1 Jan 2023 | Recency valid |
| 29 Nov 2026 | 6 segmen rule-based + K-Means k=4 | Konsisten dengan hasil uji silhouette 0,350 |
| 29 Nov 2026 | Churn hanya deskriptif | Hanya 6,7% kasus, tidak layak model |
