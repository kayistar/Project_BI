# Workplan A — Data & Analytics Lead

**Pemilik:** A
**Ruang lingkup:** data mentah → cleaning → RFM → K-Means → CLV → insight → handoff ke B & C.
**Bukan tugas A:** membangun dashboard, mendesain deck, atau membuat mockup.

> Detail teknis ML (kode, parameter, evaluasi) ada di
> [`WORKPLAN_A_ML.md`](WORKPLAN_A_ML.md). Dokumen ini adalah **urutan kerja, deliverable,
> dan handoff** — supaya A tidak bingung harus mulai dari mana.

---

## 1. Posisi A dalam tim

```
A (data + ML) ──► mart_rfm_v1 ──► B (dashboard)
      │                │
      │                └────────► C (mockup & deck)
      └── insight + grafik ─────► C
```

A adalah **critical path**. Kalau A terlambat, B dan C ikut tertahan. Karena itu:
- Deliver `mart_rfm_v1.csv` **paling lambat D2**, jangan menunggu K-Means/CLV selesai.
- Kerjakan bertahap: v1 dulu, sempurna belakangan.
- Jangan mengubah nama kolom setelah Handoff 1.

---

## 2. Deliverable & tenggat

| # | Deliverable | Isi | Tenggat | Untuk |
|---|---|---|---|---|
| 1 | `mart/dim_customer.csv` | 447 baris + band + flag imputasi | D1 | B |
| 2 | `mart/dim_product.csv` | 10 baris + category | D1 | B |
| 3 | `mart/dim_store.csv` | 14 baris + koordinat | D1 | B |
| 4 | `mart/fact_transaction.csv` | 5.020 baris + `transaction_key` | D1 | B |
| 5 | **`mart/mart_rfm_v1.csv`** | 447 baris + R/F/M + skor + segmen | **D2** | **B (Handoff 1)** |
| 6 | `mart/mart_final.csv` | v1 + `cluster` + `clv` | D4 | B (Handoff 2) |
| 7 | `mart/cohort_retention.csv` | cohort × bulan | D4 | B/C (opsional) |
| 8 | `mart/clv_sensitivity.csv` | margin × horizon | D4 | C |
| 9 | `notebook/01_cleaning.ipynb` | cleaning + ekspor | D1 | — |
| 10 | `notebook/02_rfm_kmeans.ipynb` | RFM + segmen + K-Means | D3 | — |
| 11 | `notebook/03_clv_cohort.ipynb` | CLV + cohort + churn | D4 | — |
| 12 | Insight pack | 5 insight + 3 grafik PNG | D5 | C |
| 13 | Slide metode | 5–6 slide (dataset, cleaning, metode, hasil) | D6 | C |

---

## 3. Kalender kerja

### 3.1 Contoh kalender (mulai Senin, 14 Des 2026)

| Hari | Tanggal | Fokus | Output hari itu |
|---|---|---|---|
| D1 | Sen, 14 Des | Cleaning + 4 tabel | dims + fact + validasi Gate 1 |
| D2 | Sel, 15 Des | RFM + segmen | **`mart_rfm_v1.csv` + Handoff 1** |
| D3 | Rab, 16 Des | K-Means + evaluasi | cluster + tabel evaluasi |
| D4 | Kam, 17 Des | CLV + cohort + churn | **`mart_final.csv` + Handoff 2** |
| D5 | Jum, 18 Des | Insight + grafik | 5 insight + 3 PNG |
| D6 | Sab, 19 Des | Slide metode + Q&A | 6 slide + jawaban |
| D7 | Sen, 21 Des | Buffer / revisi | perbaikan dari B & C |
| D8 | Sel, 22 Des | Dukungan rehearsal | jawab pertanyaan tim |

> Geser tanggal sesuai deadline kelas. **Urutan fase jangan diubah.**

### 3.2 Fast track 3 hari (kalau deadline mepet)

| Hari | Pagi | Siang | Malam |
|---|---|---|---|
| H1 | Cleaning + dims/fact | RFM + segmen + Handoff 1 | CLV |
| H2 | K-Means (opsional) | Validasi + Handoff 2 | Insight + grafik |
| H3 | Slide metode | Q&A | Buffer |

**Minimum viable (kalau hanya 2 hari):** cleaning → RFM → CLV → handoff. K-Means, cohort,
dan churn dipotong. RFM + CLV sudah cukup untuk rubrik metode.

---

## 4. Rincian tugas per fase

### F1 — Cleaning & data mart (D1)

- [ ] Load 4 CSV (`sep=";"`, desimal koma, tanggal `%d/%m/%Y`)
- [ ] Buat `transaction_key` (5.020 unik); **jangan** dedupe `TransactionID`
- [ ] Tangani 5 isu: 3 marital, 16 income=0, 3 age≤3, koma desimal, harga ganda
- [ ] Bangun 4 dimensi + 1 fakta
- [ ] Simpan notebook `01_cleaning.ipynb`
- [ ] **Gate 1** lolos (lihat bagian 6)

### F2 — RFM & segmen (D2) — **paling penting**

- [ ] Agregasi per `CustomerID`: recency, frequency, monetary, aov
- [ ] Skor kuartil 1–4 (pakai `rank(method="first")`)
- [ ] Terapkan 6 segmen sesuai kamus data
- [ ] Validasi: 447 baris, 6 segmen terisi, total revenue 162.043.000
- [ ] Export `mart_rfm_v1.csv`
- [ ] **Handoff 1 ke B** (format pesan di bagian 7)

### F3 — K-Means (D3, opsional tapi disarankan)

- [ ] `log1p` + `StandardScaler`
- [ ] Uji k=3–6; catat silhouette, Davies-Bouldin, ukuran cluster
- [ ] Pilih k=4 (acuan: silhouette 0,350; DBI 0,879)
- [ ] Label C1–C4 berdasarkan rata-rata monetary
- [ ] Uji stabilitas 10 seed (ARI; acuan 0,991)
- [ ] Crosstab segmen × cluster
- [ ] **Jangan** menamai cluster "Champions" — itu milik segmen

### F4 — CLV, cohort, churn (D4)

- [ ] CLV = `aov × frequency × 0,25 × 2`
- [ ] Tabel sensitivitas margin (15/25/35%) × horizon (1/2/3)
- [ ] CLV per segmen (rata-rata & total)
- [ ] Cohort retention 12 bulan
- [ ] Churn 90 hari **deskriptif** (30 kasus, 6,7%)
- [ ] Export `mart_final.csv`, `cohort_retention.csv`, `clv_sensitivity.csv`
- [ ] **Gate 2–4** lolos
- [ ] **Handoff 2 ke B & C**

### F5 — Insight & grafik (D5)

- [ ] 5 insight (lihat bagian 8)
- [ ] 3 grafik PNG: distribusi segmen, revenue per segmen, heatmap R×F
- [ ] Tabel profil segmen (n, R, F, AOV, CLV)
- [ ] Rekomendasi aksi per segmen
- [ ] Kirim ke C untuk deck

### F6 — Slide metode & Q&A (D6)

- [ ] Slide dataset & variabel
- [ ] Slide cleaning (sebelum/sesudah, 5 isu)
- [ ] Slide metode (RFM, K-Means, CLV)
- [ ] Slide hasil & insight
- [ ] Jawaban 12 pertanyaan (bank Q&A di `RENCANA_KERJA.md`)

---

## 5. Aturan handoff

### Ke B — Handoff 1 (D2)

Kirim **file + pesan** ini:

```
HANDOFF 1 — mart_rfm_v1.csv
- 447 baris, customer_id unik
- Kolom: customer_id, recency, frequency, monetary, aov,
  r_score, f_score, m_score, rfm_score, rfm_sum, segment
- Snapshot: 2023-01-01
- Total revenue: 162.043.000
- Distribusi segmen: 63/67/94/52/133/38
- Catatan: cluster & clv menyusul di Handoff 2
```

### Ke B & C — Handoff 2 (D4)

```
HANDOFF 2 — mart_final.csv (FREEZE)
- Tambahan kolom: cluster (C1-C4), clv
- File pendukung: cohort_retention.csv, clv_sensitivity.csv
- Tidak ada perubahan nama kolom setelah ini
- Perubahan angka hanya boleh untuk bug fatal + catat di docs/CHANGELOG.md
```

### Ke C (D5)

- 3 PNG grafik
- 5 insight + rekomendasi
- Asumsi CLV (margin 25%, horizon 2 tahun)
- Batasan: data simulasi, 1 tahun

**Aturan:** A tidak mengirim file lewat chat tanpa menyebut nama file & versi. Semua file
di folder `mart/`, bukan lampiran acak.

---

## 6. Gate kualitas (jangan lanjut kalau gagal)

### Gate 1 — setelah cleaning

- [ ] `fact_transaction` = 5.020 baris
- [ ] `transaction_key` unik
- [ ] `dim_customer` = 447, `customer_id` unik
- [ ] Revenue = 162.043.000; Qty = 18.296
- [ ] 0 child row yatim
- [ ] 0 selisih harga vs dimensi produk
- [ ] Tidak ada `NaN` di kolom kunci

### Gate 2 — setelah RFM

- [ ] 447 baris
- [ ] 6 segmen terisi semua (tidak ada `None`/`Others`)
- [ ] Total per segmen = 447
- [ ] Total revenue per segmen = 162.043.000
- [ ] Distribusi mendekati 63/67/94/52/133/38

### Gate 3 — setelah K-Means

- [ ] Cluster hanya C1–C4
- [ ] Semua cluster > 50 pelanggan
- [ ] Silhouette k=4 tertinggi
- [ ] ARI 10 seed > 0,8 (acuan 0,991)

### Gate 4 — sebelum handoff

- [ ] Kolom persis sesuai kontrak
- [ ] Tidak ada `NaN` di R/F/M/score/segment/cluster/clv
- [ ] Notebook jalan ulang dari atas tanpa error
- [ ] File ada di `mart/`, bukan di Downloads

---

## 7. Insight yang wajib dihasilkan

Isi dengan angka final:

1. **Konsentrasi revenue:** segmen mana yang revenue-nya terbesar vs jumlah pelanggannya.
2. **Risiko:** berapa pelanggan At Risk + Hibernating dan berapa revenue yang dipertaruhkan.
3. **Nilai:** CLV rata-rata per segmen; siapa yang bernilai tinggi.
4. **Profil:** demografi segmen teratas (income band, marital, gender).
5. **Aksi:** satu rekomendasi konkret per segmen + KPI yang dipantau.

Contoh temuan yang sudah terverifikasi:
- Hibernating = 133 pelanggan (29,8%) tetapi menyumbang **28,0% revenue** → jangan diabaikan.
- CLV rata-rata **At Risk (Rp223.639) > Loyal (Rp194.355)** → win-back lebih mendesak
  daripada diskon massal.

---

## 8. Koordinasi dengan B & C

| Kapan | A → B | A → C |
|---|---|---|
| D1 | dims + fact siap | — |
| **D2** | **`mart_rfm_v1.csv`** | definisi segmen untuk narasi |
| D4 | `mart_final.csv` (freeze) | `clv_sensitivity.csv` |
| D5 | — | 3 grafik + 5 insight |
| D6 | konfirmasi angka di dashboard | slide metode + Q&A |
| D8 | dukung demo | latihan jawaban |

**Yang tidak boleh A lakukan:**
- Menunggu "sempurna" sebelum kirim v1.
- Mengubah nama kolom setelah D2.
- Mengerjakan dashboard/deck (itu B/C).
- Menambah dataset eksternal.
- Mencoba churn model, forecasting, atau market basket.

---

## 9. Risiko & eskalasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Cleaning molor | B tidak bisa mulai Halaman 2 | Kirim RFM v1 di D2, polishing belakangan |
| `qcut` error ties | Notebook gagal | `rank(method="first")` |
| Recency pakai `today()` | Angka tidak valid | Snapshot 2023-01-01 |
| Dedupe TransactionID | Revenue hilang 2,15% | Surrogate key, jangan dedupe |
| K-Means tidak stabil | Ditanya dosen | Laporkan silhouette + DBI + ARI |
| CLV dianggap prediksi | Overclaim | Sebut proxy + sensitivitas |
| File tidak sampai ke B | Blocking | Handoff bernama + konfirmasi diterima |

**Eskalasi:** kalau A tidak bisa deliver RFM di D2, kabari tim hari itu juga. B akan memakai
jalur darurat (hitung RFM di Power Query) dan A wajib memvalidasi angka yang sama.

---

## 10. Pemetaan rubrik

| Rubrik | Bobot | Bukti |
|---|---|---|
| Pemahaman dataset | 5% | Slide 3 + `DATA_DICTIONARY.md` |
| Data cleaning | 10% | `01_cleaning.ipynb` + tabel sebelum/sesudah |
| Ketepatan metode | 15% | RFM + K-Means + evaluasi + CLV |
| Kedalaman insight | 10% | 5 insight + rekomendasi |
| PPT/demo | 5% | Slide metode + jawaban Q&A |

---

## 11. Definition of done A

- [ ] `mart_rfm_v1.csv` dan `mart_final.csv` ada di folder `mart/`
- [ ] Semua gate 1–4 lolos
- [ ] B mengonfirmasi angka dashboard = mart
- [ ] C menerima 3 grafik + 5 insight
- [ ] Slide metode selesai dan angkanya konsisten
- [ ] Notebook bisa dijalankan ulang dari nol tanpa error
- [ ] Tidak ada file yang hanya ada di laptop A

---

## 12. Mulai hari ini (checklist 30 menit)

1. [ ] Buka `raw/`, jalankan load dengan `sep=";"` dan snapshot 2023-01-01.
2. [ ] Hitung 5 angka: 5.020 / 447 / 162.043.000 / 18.296 / 6,7%.
3. [ ] Kalau cocok, lanjut cleaning.
4. [ ] Kabari B: “RFM v1 keluar D2”.
5. [ ] Baca `WORKPLAN_A_ML.md` untuk kode teknisnya.
