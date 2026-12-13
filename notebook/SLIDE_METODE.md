# Bahan Slide Metode & Hasil Analisis (Proyek 2 — Bagian A)

**Pemilik:** A (Data & Analytics Lead)  
**Target:** Slide 3–6 pada `deck/Proyek2_Analisis.pptx` (siap dirakit oleh C).  
**Sumber angka:** `mart/mart_final.csv` (freeze 13 Des 2026).

---

## Slide 1 (Bagian 3 PPT): Dataset & Deskripsi Variabel

- **Sumber:** Dataset simulasi studi kasus FMCG Kalbe Nutritionals tahun **2022** (1 Jan – 31 Des 2022).
- **Skala data:**
  - **5.020** baris transaksi (*line item*) — **4.908** `TransactionID` unik
  - **447** pelanggan unik (seluruhnya aktif bertransaksi)
  - **14** toko (6 Modern Trade, 8 General Trade)
  - **10** SKU produk (Snack, Candy, Beverage, Dairy)
  - **Total Revenue:** Rp162.043.000 | **Total Qty:** 18.296 unit | **AOV:** Rp32.279
- **Disclaimer wajib:** *Dataset merupakan data simulasi (dummy) untuk keperluan akademik, bukan data penjualan riil perusahaan.*

---

## Slide 2 (Bagian 4 PPT): Data Cleaning & Preprocessing

Lima isu kualitas data ditangani di `01_cleaning.ipynb` tanpa mengubah file `raw/`:

| Isu | Kondisi Awal | Penanganan | Hasil Sesudah |
|---|---|---|---|
| `TransactionID` duplikat | 111 ID (223 baris) beda pelanggan | **Tidak di-dedupe**; buat surrogate `transaction_key` (`TRX-00001`…) | 5.020 baris utuh (menyelamatkan 2,15% / Rp3,49 jt revenue) |
| `Marital Status` kosong | 3 baris (0,67%) | Imputasi modus (`Married`) + flag `marital_imputed` | 0 missing |
| `Income` = 0 | 16 pelanggan (3,6%) | Imputasi median (`7,89` jt) + flag `income_imputed`; band `Tidak diketahui` | 0 nilai ≤ 0 |
| `Age` ≤ 3 | 3 pelanggan (usia 0, 2, 3) | Imputasi median (`39` thn) + flag `age_imputed` | 0 usia tidak valid |
| Desimal koma & tanggal | Format lokal (`5,12`, `dd/mm/yyyy`) | Parse eksplisit + skema star schema (1 fakta, 4 dimensi) | 0 selisih harga/total, 0 FK yatim |

---

## Slide 3 (Bagian 5a PPT): Metode RFM & Skor Kuartil

- **Snapshot Date:** **1 Januari 2023** (1 hari setelah transaksi terakhir, agar Recency valid dalam hari: 1–199 hari).
- **Definisi metrik:**
  - **Recency (R):** `(2023-01-01 - max(Date)).days` — makin kecil makin baik.
  - **Frequency (F):** Jumlah baris transaksi (`COUNT(transaction_key)`), bukan `nunique(TransactionID)`.
  - **Monetary (M):** `SUM(TotalAmount)` (untuk skor kuartil M dipakai **AOV** agar tidak double-count dengan Frequency).
- **Skor Kuartil (1–4, 1 = terbaik):** Menggunakan `rank(method="first")` sebelum `pd.qcut(..., 4)` untuk mencegah error ties.

---

## Slide 4 (Bagian 5b & 6a PPT): Segmentasi 6 Segmen Rule-Based

Aturan *first-match-wins* (saling eksklusif, 447/447 pelanggan terpetakan):

| Segmen | Aturan Skor | Pelanggan | Share Pelanggan | Share Revenue |
|---|---|---|---|---|
| **Champions** | R≤2, F≤2, M≤2 | 63 | 14,1% | 19,9% |
| **Loyal** | R≤2, F≤2 (M 3–4) | 67 | 15,0% | 16,1% |
| **Potential Loyalist** | R≤2 (F 3–4) | 94 | 21,0% | 16,5% |
| **At Risk** | R=3, F≤2 | 52 | 11,6% | 14,4% |
| **Hibernating** | (R=3, F≥3) atau (R=4, F≤3) | 133 | 29,8% | 28,0% |
| **Lost** | R=4, F=4 | 38 | 8,5% | 5,2% |

*(Sertakan grafik `notebook/outputs/fig1_segment_distribution.png` & `fig2_revenue_by_segment.png`)*

---

## Slide 5 (Bagian 5c & 6b PPT): Validasi Silang K-Means (`k=4`)

- **Preprocessing:** `log1p(recency, frequency, monetary)` → `StandardScaler` (agar skala Monetary tidak mendominasi).
- **Evaluasi `k=3..6` (`n_init=20`, `random_state=42`):**
  - `k=3`: Silhouette `0,334` | DBI `1,055`
  - **`k=4` (terpilih):** Silhouette **`0,350`** (tertinggi) | Davies-Bouldin **`0,879`** (terendah) | Ukuran: `C1=108, C2=161, C3=99, C4=79`
  - `k=5`: Silhouette `0,319` | DBI `0,944`
  - `k=6`: Silhouette `0,300` | DBI `1,011`
- **Stabilitas & Interpretasi:**
  - Uji 10 random seed menghasilkan **ARI = 0,991** (sangat stabil).
  - Kesesuaian cluster vs 6 segmen RFM: **ARI = 0,283** — cluster tidak identik dengan segmen, melainkan memberi sudut pandang pelengkap (`C1` = nilai & frekuensi tinggi, `C3` = sangat baru, `C2/C4` = makin lama & jarang).

---

## Slide 6 (Bagian 5d & 6c PPT): CLV Proxy, Sensitivitas & Catatan Pendukung

- **Formula CLV Proxy:** `CLV = AOV × Frequency × 0,25 (gross margin asumsi) × 2 (horizon tahun)`
  - **Total CLV Proxy:** **Rp81.021.500** | **Rata-rata CLV:** **Rp181.256** per pelanggan.
  - **CLV rata-rata tertinggi:** Champions (Rp255.907), diikuti **At Risk (Rp223.639)** — lebih tinggi dari Loyal (Rp194.355).
- **Uji Sensitivitas (`mart/clv_sensitivity.csv`):** diuji pada margin `15% / 25% / 35%` dan horizon `1 / 2 / 3 tahun` (karena data hanya 12 bulan tanpa HPP riil, CLV diposisikan sebagai **proxy**, bukan valuasi finansial / BG-NBD).
- **Pendukung (Deskriptif):**
  - **Churn 90 hari:** 30 dari 447 pelanggan (**6,7%**) — metrik deskriptif, tidak dimodelkan karena kasus positif terlalu kecil.
  - **Cohort retention:** 7 cohort (Jan–Agu 2022) karena akuisisi pelanggan baru berhenti setelah 11 Agustus 2022.
