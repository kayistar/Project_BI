# Project BI — LoyalKu × Kalbe Nutritionals

**Proyek Akhir Business Intelligence — RFM + Customer Lifetime Value (CLV)**

Repo kerja kelompok (3 orang) untuk dua deliverables tugas:

- **Proyek 1 (40%)** — Startup SaaS *LoyalKu*: pitch deck + prototype/mockup.
- **Proyek 2 (60%)** — Analisis data & dashboard BI: RFM + CLV + segmentasi pelanggan.

> **Status:** F0 (kickoff) belum dijalankan. Dataset mentah sudah tersedia di `raw/`.
> Rencana pembagian kerja: [`RENCANA_KERJA.md`](RENCANA_KERJA.md)
> Kamus data & definisi metrik: [`docs/DATA_DICTIONARY.md`](docs/DATA_DICTIONARY.md)

---

## 1. Keputusan yang sudah dikunci

| Item | Keputusan |
|---|---|
| Dataset | Kalbe Nutritionals — data **simulasi** FMCG, 1 tahun penuh (2022) |
| Topik Proyek 2 | **RFM + CLV** (churn & cohort hanya deskriptif, bukan model) |
| Snapshot date | **1 Januari 2023** |
| Segmentasi | Rule-based RFM 6 segmen + cross-check K-Means (k=4) |
| Dashboard | Minimal 2 halaman: Business Overview + Analytics & Insights |
| Tools | Python (Colab/Jupyter) → Power BI / Tableau → Figma → Canva/Slides |

**Alasan memilih topik ini:** dataset punya 447 pelanggan dengan rata-rata 11,2 transaksi/tahun,
variasi Monetary Rp92rb–Rp847rb, dan atribut demografi lengkap. Ini kondisi ideal untuk RFM/CLV.
Sebaliknya, data ini **tidak** mendukung churn prediktif (hanya 6,7% churn), forecasting
(pola datar), atau market basket (97,7% transaksi satu item).

---

## 2. Struktur folder

```
Project_BI/
├── README.md                  # halaman ini
├── RENCANA_KERJA.md           # jobdesk 3 orang, fase, handoff, checklist
├── raw/                       # dataset mentah — READ-ONLY, jangan diedit
│   ├── Case Study - Transaction.csv
│   ├── Case Study - Customer.csv
│   ├── Case Study - Store.csv
│   ├── Case Study - Product.csv
│   ├── Case Study - Legend.txt
│   └── SOURCE.md              # asal-usul + aturan pakai
├── docs/
│   ├── DATA_DICTIONARY.md     # kolom, kualitas data, definisi metrik
│   ├── CHANGELOG.md           # catatan perubahan angka/definisi
│   └── Proyek Akhir BI 2026.pdf   # rubrik asli dari dosen
├── notebook/                  # notebook Python (milik A)
├── mart/                      # data mart siap dashboard (milik A)
├── dashboard/                 # file/link dashboard (milik B)
├── deck/                      # PPT Proyek 1 & 2 (milik C)
└── mockup/                    # Figma export / screenshot (milik C)
```

**Aturan kepemilikan file:** satu file hanya diedit oleh satu orang.
A = `notebook/` + `mart/`, B = `dashboard/`, C = `deck/` + `mockup/`.

---

## 3. Cara membaca dataset (penting)

File CSV memakai **pemisah titik-koma (`;`)** dan **koma desimal** khas Indonesia.

```python
import pandas as pd

tr = pd.read_csv("raw/Case Study - Transaction.csv", sep=";")
cu = pd.read_csv("raw/Case Study - Customer.csv", sep=";")

# Income & koordinat memakai koma desimal: "5,12" -> 5.12
cu["Income"] = cu["Income"].astype(str).str.replace(",", ".", regex=False).astype(float)

# Tanggal dd/mm/yyyy — jangan biarkan pandas menebak
tr["Date"] = pd.to_datetime(tr["Date"], format="%d/%m/%Y")
```

**Jangan** memakai `pd.read_csv(...)` tanpa `sep=";"` — semua kolom akan tergabung jadi satu.

---

## 4. Angka kunci dataset (sudah diverifikasi)

| Metrik | Nilai |
|---|---|
| Baris transaksi (line item) | 5.020 |
| TransactionID unik | 4.908 (111 ID dipakai >1 kali) |
| Periode | 1 Jan – 31 Des 2022 (365 hari) |
| Pelanggan | 447 (semua bertransaksi) |
| Toko | 14 (6 Modern Trade, 8 General Trade) |
| Produk | 10 SKU |
| Total revenue | Rp162.043.000 |
| Rata-rata transaksi/pelanggan | 11,2 (min 3, maks 21) |
| AOV | Rp32.279 |
| Churn 90 hari (deskriptif) | 6,7% (30 pelanggan) |

Detail kolom, data kotor, dan cara penanganannya ada di [`docs/DATA_DICTIONARY.md`](docs/DATA_DICTIONARY.md).

---

## 5. Deliverables & siapa pemiliknya

### Proyek 2 — Analisis Data & Dashboard (60%)

| Luaran wajib | File | Pemilik |
|---|---|---|
| Dataset awal | `raw/` | A |
| Dataset hasil olahan | `mart/` | A |
| Notebook Python | `notebook/` | A |
| Dashboard ≥ 2 halaman | `dashboard/` + link | B |
| PPT presentasi (11 bagian) | `deck/Proyek2_Analisis.pptx` | C (assembler) |
| Insight & rekomendasi | slide + dashboard hal. 2 | A + B |

### Proyek 1 — Startup SaaS & Pitching (40%)

| Luaran wajib | File | Pemilik |
|---|---|---|
| Pitch deck 11 bagian | `deck/Proyek1_PitchDeck.pptx` | C |
| Prototype/mockup LoyalKu | `mockup/` | C (aset dari B) |
| Presentasi pitching | live | C + A + B |

---

## 6. Disclaimer yang wajib muncul di slide

> “Dataset yang digunakan adalah **data simulasi (dummy)** studi kasus FMCG Kalbe Nutritionals
> tahun 2022, terdiri dari 5.020 baris transaksi, 447 pelanggan, 14 toko, dan 10 SKU.
> Dataset bukan data penjualan riil perusahaan dan digunakan untuk keperluan akademik.”

Referensi pembelajaran (bukan untuk dikumpulkan): repo publik
`hijirdella/Kalbe-Nutritionals-BI-Final-Project-Sales-RFM-Cohort-Churn-CLV-Optimization`.
Analisis di folder ini dikerjakan ulang; jangan menyalin notebook/dashboard repo tersebut.

---

## 7. Langkah pertama (F0 — hari 1, ±2 jam)

1. Baca `RENCANA_KERJA.md` bersama tim, sepakati peran.
2. Kunci definisi di `docs/DATA_DICTIONARY.md` (snapshot, segmen, CLV).
3. B buat wireframe 2 halaman; C tulis one-liner LoyalKu; A siapkan notebook cleaning.
4. Isi kolom "Pemilik" pada checklist di `RENCANA_KERJA.md` dengan nama asli.
