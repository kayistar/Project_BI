# Sumber & Aturan Dataset Mentah

> Folder ini **READ-ONLY**. Jangan mengedit, menimpa, atau "membersihkan" file di sini.
> Semua transformasi dilakukan di `../notebook/` dan hasilnya disimpan di `../mart/`.

---

## 1. Asal dataset

| Item | Keterangan |
|---|---|
| Nama | Case Study — Kalbe Nutritionals |
| Jenis | Data **simulasi/dummy** studi kasus FMCG |
| Cakupan | Program membership, 1 tahun penuh (1 Jan – 31 Des 2022), Rupiah, lokasi Indonesia |
| Struktur | Star schema: 1 tabel fakta + 3 tabel dimensi |
| Diperoleh dari | Folder referensi `Kalbe-Nutritionals-BI-Final-Project-Sales-RFM-Cohort-Churn-CLV-Optimization/Dataset Kalbe` |
| Referensi publik | Repo GitHub `hijirdella/Kalbe-Nutritionals-BI-Final-Project-Sales-RFM-Cohort-Churn-CLV-Optimization` |
| Penggunaan | Tugas akademik Proyek Akhir Business Intelligence |

Dataset **bukan** data penjualan riil Kalbe Nutritionals. Jangan mengklaim sebaliknya
di laporan, deck, atau sesi tanya-jawab.

---

## 2. Inventaris file

| File | Baris data | Kolom | Ukuran | Peran |
|---|---|---|---|---|
| `Case Study - Transaction.csv` | 5.020 | 8 | 213.373 byte | Fakta |
| `Case Study - Customer.csv` | 447 | 5 | 10.148 byte | Dimensi |
| `Case Study - Store.csv` | 14 | 6 | 832 byte | Dimensi |
| `Case Study - Product.csv` | 10 | 3 | 225 byte | Dimensi |
| `Case Study - Legend.txt` | — | — | 895 byte | Dokumentasi asli |

---

## 3. Format teknis

- Pemisah kolom: **`;`** (titik-koma) — bukan koma
- Desimal: **koma** pada `Income`, `Latitude`, `Longitude`
- Encoding: UTF-8 **tanpa BOM**
- Akhir baris: CRLF (Windows) — aman dibaca pandas
- Tanggal: `dd/mm/yyyy`
- Tidak ada baris duplikat persis
- Tidak ada child row yatim (semua FK valid)

Cara baca yang benar ada di `../README.md` bagian 3 dan `../docs/DATA_DICTIONARY.md` bagian 7.

---

## 4. Pemeriksaan integritas (sudah dilakukan)

| Cek | Hasil |
|---|---|
| `TransactionID` unik | **Tidak** — 4.908 unik dari 5.020 baris |
| ID duplikat berisi pelanggan berbeda | **Ya, 111 dari 111** → tabrakan ID, bukan multi-item |
| Dampak jika dedupe | 112 baris hilang, revenue berkurang Rp3.490.400 (2,15%) |
| `TotalAmount = Price × Qty` | 0 selisih |
| `Price` fakta vs dimensi produk | 0 selisih |
| Rentang tanggal | 2022-01-01 s/d 2022-12-31 (365 hari) |
| Pelanggan di dimensi yang tidak bertransaksi | 0 |
| Transaksi dengan pelanggan tak dikenal | 0 |
| `Qty` | 1–10, tidak ada 0/negatif |

---

## 5. Aturan pemakaian

1. Jangan mengedit file di folder ini. Kalau butuh perbaikan, lakukan di notebook.
2. Jangan menghapus baris dengan `TransactionID` duplikat — lihat `docs/DATA_DICTIONARY.md` temuan #1.
3. Jangan join toko berdasarkan `StoreName` (ada 2 nama duplikat); gunakan `StoreID`.
4. Jangan memakai `pd.Timestamp.today()` untuk Recency; gunakan snapshot **2023-01-01**.
5. Cantumkan disclaimer data simulasi di setiap deliverable.

---

## 6. Teks sitasi untuk laporan/deck

> Case Study Kalbe Nutritionals. (2022). *Dataset simulasi transaksi ritel FMCG program
> membership* [Data set]. Digunakan untuk Proyek Akhir Business Intelligence.
> Data merupakan simulasi, bukan data penjualan riil perusahaan.

Tambahan untuk bagian referensi:

> Struktur analisis merujuk pada proyek publik “Kalbe Nutritionals BI Final Project —
> Sales, RFM, Cohort, Churn, CLV Optimization” (GitHub: hijirdella) sebagai bahan
> pembelajaran. Seluruh pengolahan, notebook, dan dashboard dalam proyek ini dikerjakan
> ulang oleh tim.
