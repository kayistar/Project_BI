# Kamus Data & Definisi Metrik

**Sumber:** dataset studi kasus FMCG Kalbe Nutritionals (data simulasi, 2022)
**Status:** definisi di dokumen ini **dikunci setelah F0** dan tidak boleh diubah tanpa kesepakatan tim.
**Pemilik:** A (Data & Analytics Lead) — perubahan wajib dicatat di `CHANGELOG` bagian bawah.

---

## 1. Inventaris file mentah

| File | Baris data | Kolom | Ukuran | Keterangan |
|---|---|---|---|---|
| `raw/Case Study - Transaction.csv` | 5.020 | 8 | 208 KB | Tabel fakta |
| `raw/Case Study - Customer.csv` | 447 | 5 | 10 KB | Dimensi pelanggan |
| `raw/Case Study - Store.csv` | 14 | 6 | 0,8 KB | Dimensi toko |
| `raw/Case Study - Product.csv` | 10 | 3 | 0,2 KB | Dimensi produk |
| `raw/Case Study - Legend.txt` | — | — | 0,9 KB | Dokumentasi asli |

**Format file:**
- Pemisah kolom: **titik-koma `;`**
- Desimal: **koma** (`5,12` = 5,12) — khususnya `Income`, `Latitude`, `Longitude`
- Encoding: UTF-8 tanpa BOM
- Tanggal: `dd/mm/yyyy`
- Mata uang: Rupiah, tanpa skala (bukan ribu/juta) kecuali `Income`

---

## 2. Definisi kolom

### 2.1 `Case Study - Customer.csv` (dimensi)

| Kolom | Tipe | Null | Deskripsi | Catatan |
|---|---|---|---|---|
| CustomerID | int | 0 | ID unik pelanggan | 1–447, semua muncul di transaksi |
| Age | int | 0 | Usia (tahun) | 3 nilai tidak valid: 0, 2, 3 |
| Gender | int | 0 | 0 = Wanita, 1 = Pria | 242 wanita, 205 pria |
| Marital Status | string | 3 | Married / Single | 340 married, 104 single, 3 kosong |
| Income | float | 0 | Pendapatan bulanan (juta Rp) | Koma desimal; 16 nilai = 0; rentang 0–71,3 |

### 2.2 `Case Study - Store.csv` (dimensi)

| Kolom | Tipe | Deskripsi | Catatan |
|---|---|---|---|
| StoreID | int | ID unik toko | 1–14 |
| StoreName | string | Nama toko | **Ada nama duplikat**: "Lingga" (ID 6 & 9), "Sinar Harapan" (ID 8 & 11) |
| GroupStore | string | Grup toko | Prima, Gita, Lingga, Buana, Harapan Baru, Prestasi, Priangan |
| Type | string | Kanal distribusi | 6 Modern Trade, 8 General Trade |
| Latitude | float | Koordinat | Koma desimal |
| Longitude | float | Koordinat | Koma desimal |

> **Aturan:** join selalu lewat `StoreID`, **jangan** lewat `StoreName`.

### 2.3 `Case Study - Product.csv` (dimensi)

| Kolom | Tipe | Deskripsi | Catatan |
|---|---|---|---|
| ProductID | string | ID produk | P1–P10 |
| Product Name | string | Nama produk | 10 SKU |
| Price | int | Harga satuan (Rp) | 3.200–18.000 |

### 2.4 `Case Study - Transaction.csv` (fakta)

| Kolom | Tipe | Deskripsi | Catatan |
|---|---|---|---|
| TransactionID | string | ID transaksi | **Tidak unik**: 4.908 unik dari 5.020 baris |
| CustomerID | int | FK ke customer | 100% valid |
| Date | date | Tanggal transaksi | 1 Jan–31 Des 2022, 365 hari lengkap |
| ProductID | string | FK ke produk | 100% valid |
| Price | int | Harga satuan saat transaksi | Sama dengan dimensi produk (0 selisih) |
| Qty | int | Jumlah item | 1–10, tidak ada 0/negatif |
| TotalAmount | int | Price × Qty | 0 selisih dari 5.020 baris |
| StoreID | int | FK ke toko | 100% valid |

---

## 3. Data quality: temuan & keputusan

| # | Temuan | Jumlah | Keputusan | Alasan |
|---|---|---|---|---|
| 1 | `TransactionID` dipakai ulang | 111 ID, 223 baris | **Jangan dedupe.** Buat `transaction_key` surrogate | Semua 111 ID berisi pelanggan berbeda → tabrakan ID, bukan duplikat transaksi. Dedupe akan menghapus 112 baris dan **2,15% revenue** (Rp3.490.400) |
| 2 | `Marital Status` kosong | 3 baris (0,67%) | Imputasi modus ("Married") + flag `marital_imputed` | Missing sangat kecil; imputasi modus aman dan terdokumentasi |
| 3 | `Income` = 0 | 16 pelanggan (3,6%) | Anggap missing → imputasi median (7,89) + flag `income_imputed`; di dashboard masuk band "Tidak diketahui" | 0 tidak logis sebagai pendapatan bulanan |
| 4 | `Age` ≤ 3 | 3 pelanggan | Imputasi median (39) + flag `age_imputed` | Tidak valid secara biologis untuk pelanggan ritel |
| 5 | Desimal koma | `Income`, `Latitude`, `Longitude` | `str.replace(",", ".")` lalu `float` | Format lokal Indonesia |
| 6 | Tanggal ambigu | 5.020 baris | `pd.to_datetime(..., format="%d/%m/%Y")` | Jangan biarkan pandas menebak (bisa tertukar hari/bulan) |
| 7 | Dua kolom `price` setelah merge | 5.020 baris | Pertahankan `price` dari fakta, drop duplikat dimensi; validasi keduanya sama | Terbukti identik (0 selisih) |
| 8 | Nama toko duplikat | 2 nama | Join via `StoreID` | Nama tidak unik |
| 9 | Baris duplikat persis | 0 | — | Data bersih di sisi ini |
| 10 | Child row yatim (FK) | 0 | — | Integritas relasional baik |

**Prinsip:** semua pembersihan dilakukan di notebook `01_cleaning.ipynb`; file di `raw/` **tidak boleh diubah**.

---

## 4. Definisi metrik inti

### 4.1 Snapshot

```
snapshot_date = 2023-01-01   # satu hari setelah transaksi terakhir (31 Des 2022)
```

Semua perhitungan Recency memakai tanggal ini. **Jangan** memakai `pd.Timestamp.today()`.

### 4.2 RFM

| Metrik | Formula | Catatan |
|---|---|---|
| Recency | `(snapshot_date - max(Date)).days` | Makin kecil makin baik |
| Frequency | `count(baris transaksi)` | Bukan `nunique(TransactionID)` — lihat temuan #1 |
| Monetary | `sum(TotalAmount)` | Total belanja 12 bulan |
| AOV | `Monetary / Frequency` | Dipakai sebagai dasar skor M |

### 4.3 Skor kuartil (1–4, 1 = terbaik)

```python
# rank(method="first") mencegah error "Bin edges must be unique" saat Frequency ties
rfm["r_score"] = pd.qcut(rfm["recency"].rank(method="first"), 4, labels=[1, 2, 3, 4])
rfm["f_score"] = pd.qcut(rfm["frequency"].rank(method="first"), 4, labels=[4, 3, 2, 1])
rfm["m_score"] = pd.qcut(rfm["aov"].rank(method="first"), 4, labels=[4, 3, 2, 1])

# Semua skor: 1 = terbaik
rfm["rfm_score"] = rfm[["r_score", "f_score", "m_score"]].astype(str).agg("".join, axis=1)
rfm["rfm_sum"] = rfm[["r_score", "f_score", "m_score"]].sum(axis=1)  # 3–12, kecil = baik
```

### 4.4 Segmentasi 6 segmen (aturan prioritas, first-match-wins)

| Prioritas | Segmen | Aturan | Karakteristik | Aksi |
|---|---|---|---|---|
| 1 | **Champions** | R ≤ 2 **dan** F ≤ 2 **dan** M ≤ 2 | Baru belanja, sering, nilai tinggi | VIP, early access, bundle premium |
| 2 | **Loyal** | R ≤ 2 **dan** F ≤ 2 (M 3–4) | Sering & baru, nilai sedang | Upsell, cross-sell, poin loyalitas |
| 3 | **Potential Loyalist** | R ≤ 2 (F 3–4) | Baru/recent, frekuensi rendah | Onboarding, voucher pembelian ke-2 |
| 4 | **At Risk** | R = 3 **dan** F ≤ 2 | Dulu sering, mulai jarang | Win-back voucher terukur |
| 5 | **Hibernating** | (R = 3 dan F ≥ 3) **atau** (R = 4 dan F ≤ 3) | Lama tidak belanja, frekuensi rendah | Reaktivasi biaya rendah (WA/email) |
| 6 | **Lost** | R = 4 **dan** F = 4 | Paling lama, paling jarang | Survei, keluarkan dari kampanye berbayar |

Aturan ini **saling eksklusif dan menyeluruh**: setiap pelanggan pasti masuk tepat satu segmen
(sudah diuji untuk seluruh 64 kombinasi skor R×F×M — 0 kombinasi tanpa segmen).

**Distribusi acuan** (dihasilkan dari aturan di atas pada dataset ini, snapshot 2023-01-01):

| Segmen | Pelanggan | Share pelanggan | Share revenue |
|---|---|---|---|
| Champions | 63 | 14,1% | 19,9% |
| Loyal | 67 | 15,0% | 16,1% |
| Potential Loyalist | 94 | 21,0% | 16,5% |
| At Risk | 52 | 11,6% | 14,4% |
| Hibernating | 133 | 29,8% | 28,0% |
| Lost | 38 | 8,5% | 5,2% |
| **Total** | **447** | **100%** | **100%** |

> Angka di atas adalah **alat validasi**, bukan target. Selisih kecil bisa muncul dari urutan
> baris sebelum `rank(method="first")`. Kalau selisihnya besar, berarti ada bug di segmentasi.
> Perhatikan temuan menarik: Hibernating menyerap 28% revenue meski frekuensinya rendah —
> ini kandidat utama program reaktivasi, bukan segmen yang boleh diabaikan.

### 4.5 K-Means (cross-check)

```
Fitur   : log1p(recency, frequency, monetary)
Scaling : StandardScaler
Model   : KMeans(n_clusters=4, n_init=20, random_state=42)
Acuan   : silhouette 0,350; ukuran cluster 161 / 79 / 99 / 108
Label   : C1–C4 diurutkan berdasarkan rata-rata monetary (C1 = tertinggi)
```

Cluster **bukan** pengganti segmen; fungsinya memvalidasi bahwa struktur data memang terpisah.

### 4.6 CLV proxy

```
CLV = AOV × Frequency × gross_margin × horizon
    = AOV × Frequency × 0,25 × 2 tahun
```

| Asumsi | Nilai dasar | Uji sensitivitas |
|---|---|---|
| Gross margin | 25% | 15% / 25% / 35% |
| Horizon retensi | 2 tahun | 1 / 2 / 3 tahun |

CLV di sini adalah **proxy akademik**, bukan valuasi finansial. Cantumkan asumsinya di slide.

### 4.7 Churn deskriptif

```
churn_90d = 1 jika last_purchase < snapshot_date - 90 hari
```

Hasil: 30 dari 447 pelanggan (6,7%). **Bukan model prediktif** — tidak ada train/test dan tidak dipakai untuk klasifikasi.

### 4.8 Cohort retention

```
cohort_month  = bulan transaksi pertama pelanggan
month_index   = selisih bulan transaksi terhadap cohort_month (0–11)
retention_rate = jumlah pelanggan aktif di bulan ke-n / jumlah pelanggan cohort
```

Catatan: data hanya 12 bulan, sehingga bulan ke-11 hanya terisi untuk cohort Januari.

---

## 5. KPI dashboard

### Halaman 1 — Business Overview

| KPI/visual | Formula | Format |
|---|---|---|
| Total Revenue | `SUM(total_amount)` | Rp162.043.000 |
| Total Qty | `SUM(qty)` | angka |
| Total Transaksi | `COUNT(transaction_key)` = 5.020 | beri footnote "line item" |
| Active Customers | `COUNT(DISTINCT customer_id)` | 447 |
| AOV | Revenue / Transaksi | Rp32.279 |
| Tren revenue bulanan | `SUM` per bulan | line chart |
| Top 10 produk | `SUM(total_amount)` per produk | bar chart |
| Peta toko | lat/long, ukuran = revenue | map |
| Filter | bulan, store type, group store, gender, marital | slicer |

### Halaman 2 — Analytics & Insights

| Visual | Isi |
|---|---|
| Distribusi segmen | jumlah & % pelanggan per segmen |
| Kontribusi revenue | `SUM(monetary)` per segmen (bukan jumlah pelanggan) |
| Profil segmen | rata-rata Recency, Frequency, AOV, CLV |
| Demografi | age band, income band, gender, marital per segmen |
| RFM heatmap | R × F dengan warna = jumlah pelanggan |
| Matriks aksi | segmen → prioritas → aksi → KPI yang dipantau |

**Jangan** mengulang KPI halaman 1 di halaman 2 (melanggar prinsip rubrik).

---

## 6. Validasi wajib sebelum freeze

Jalankan checklist ini di akhir `01_cleaning.ipynb` dan `02_rfm_kmeans.ipynb`:

- [ ] `fact_transaction` = 5.020 baris
- [ ] `dim_customer` = 447 baris, `customer_id` unik
- [ ] `SUM(total_amount)` = **162.043.000**
- [ ] `SUM(qty)` = **18.296**
- [ ] 0 child row yatim untuk customer/product/store
- [ ] 0 selisih `price` fakta vs dimensi
- [ ] 0 selisih `qty × price` vs `total_amount`
- [ ] `mart_rfm` = 447 baris, tidak ada `NaN` di R/F/M
- [ ] Total pelanggan per segmen = 447 (tidak ada yang jatuh ke "Others")
- [ ] Total revenue per segmen = 162.043.000
- [ ] `transaction_key` unik 5.020
- [ ] Tanggal min/maks = 2022-01-01 / 2022-12-31

> Angka pada checklist di atas adalah hasil verifikasi dataset saat ini. Jika notebook
> menghasilkan angka berbeda, berarti ada baris yang terbuang/tergandakan — perbaiki
> notebook, bukan checklist, lalu catat di `docs/CHANGELOG.md`.

---

## 7. Potongan kode loading yang benar

```python
import pandas as pd

RAW = "raw"

tr = pd.read_csv(f"{RAW}/Case Study - Transaction.csv", sep=";")
cu = pd.read_csv(f"{RAW}/Case Study - Customer.csv", sep=";")
st = pd.read_csv(f"{RAW}/Case Study - Store.csv", sep=";")
pr = pd.read_csv(f"{RAW}/Case Study - Product.csv", sep=";")

# Desimal koma
cu["Income"] = cu["Income"].astype(str).str.replace(",", ".", regex=False).astype(float)
for c in ["Latitude", "Longitude"]:
    st[c] = st[c].astype(str).str.replace(",", ".", regex=False).astype(float)

# Tanggal eksplisit
tr["Date"] = pd.to_datetime(tr["Date"], format="%d/%m/%Y")

# Surrogate key — TransactionID tidak unik
tr = tr.sort_values(["Date", "TransactionID"]).reset_index(drop=True)
tr.insert(0, "transaction_key", [f"TRX-{i:05d}" for i in range(1, len(tr) + 1)])

# Flag kualitas data
cu["income_imputed"] = (cu["Income"] <= 0).astype(int)
cu.loc[cu["income_imputed"] == 1, "Income"] = cu.loc[cu["Income"] > 0, "Income"].median()
cu["age_imputed"] = (cu["Age"] <= 3).astype(int)
cu.loc[cu["age_imputed"] == 1, "Age"] = cu.loc[cu["Age"] > 3, "Age"].median()
cu["marital_imputed"] = cu["Marital Status"].isna().astype(int)
cu["Marital Status"] = cu["Marital Status"].fillna(cu["Marital Status"].mode()[0])
```

---

## 8. Changelog definisi

| Tanggal | Perubahan | Oleh |
|---|---|---|
| 29 Nov 2026 | Versi awal: snapshot, RFM, 6 segmen, CLV, churn deskriptif | A |
| | | |
