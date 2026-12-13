# Workplan B — Yang Bisa Dikerjakan Tanpa Menunggu A

**Peran:** BI Dashboard Developer
**Tujuan dokumen:** memastikan B produktif sejak hari 1, tanpa mengerjakan ulang saat data A datang.

---

## 0. Prinsip

1. **Halaman 1 tidak bergantung pada cleaning A.** Tidak ada baris yang dihapus, `TotalAmount`
   sudah valid 100%, jadi Total Revenue, Qty, Transaksi, AOV, tren bulanan, produk, dan peta
   **tidak akan berubah** setelah `mart_final.csv` datang.
2. **Yang berubah hanya angka turunan:** RFM, segmen, K-Means, CLV, demografi hasil imputasi.
   Itu isi Halaman 2 — jangan difinalkan sebelum Handoff 1/2.
3. **Bangun query dengan nama kolom final** (lihat `../docs/DATA_DICTIONARY.md` bagian 4),
   supaya penggantian sumber data cukup 1 langkah, bukan rombak visual.

---

## 1. Checklist prioritas

### P0 — Hari 1 (tanpa A sama sekali)

- [ ] Pilih tool final: **Power BI Desktop** atau **Tableau Public**.
- [ ] Pastikan bisa publish: akun Tableau Public aktif / akun Power BI tersedia.
      (Ini syarat submission — jangan ditemukan di H-1.)
- [ ] Buat file kerja: `dashboard/LoyalKu.pbix` atau `dashboard/LoyalKu.twbx`.
- [ ] Load 4 CSV dari `../raw/` dengan delimiter `;` dan desimal koma.
- [ ] Buat query: `stg_transaction`, `stg_customer`, `stg_store`, `stg_product`.
- [ ] Bentuk bintang: `fact_transaction`, `dim_customer`, `dim_product`, `dim_store`, `dim_date`.
- [ ] Relasi 1→* dari tiap dimensi ke fakta, arah tunggal.
- [ ] Tandai `dim_date` sebagai date table.
- [ ] Buat 5 measure inti: Revenue, Qty, Transaksi, Active Customers, AOV.
- [ ] Cek angka: **162.043.000 / 18.296 / 5.020 / 447 / 32.279**.

### P1 — Hari 2 (masih tanpa A)

- [ ] Halaman 1 lengkap: 5 KPI card, tren bulanan, peta 14 toko, top 10 produk,
      revenue per tipe toko.
- [ ] Filter: bulan, tipe toko, group store, gender, marital status.
- [ ] Tema: warna, font, format Rupiah, judul, tooltip.
- [ ] Rapikan model: sembunyikan key di fakta, urutkan nama bulan, matikan auto date/time.
- [ ] QA Halaman 1 (checklist bagian 6).
- [ ] Export screenshot resolusi tinggi → `../mockup/screen_overview_DRAFT.png` untuk C.

### P2 — Hari 3 (persiapan Halaman 2, tanpa angka A)

- [ ] Layout Halaman 2: 6 kartu segmen, area kontribusi revenue, tabel profil,
      heatmap R×F, matriks aksi.
- [ ] Palet warna 6 segmen (colorblind-safe) + legenda.
- [ ] Teks matriks aksi per segmen (ambil dari `DATA_DICTIONARY.md` bagian 4.4 — ini aturan,
      bukan angka, jadi boleh disiapkan).
- [ ] Measure library siap: Recency, Frequency, Monetary, AOV — ditulis tapi belum dipakai.
- [ ] Uji publish pertama (halaman 1 saja) untuk memastikan link jalan.

### P3 — Hari 4 (setelah Handoff 1)

- [ ] Ganti sumber `stg_customer` → `mart/dim_customer.csv`.
- [ ] Tambah `mart/mart_rfm_v1.csv`; validasi R/F/M.
- [ ] Finalkan Halaman 1; mulai visual segmen di Halaman 2.

---

## 2. Setup koneksi data

### 2.1 Power BI — Power Query (M)

**Transaksi** (delimiter `;`, tanggal `dd/mm/yyyy`, tambah surrogate key):

```m
let
    Source = Csv.Document(
        File.Contents("D:\UNS\SMT_5\BI\PROJECT\Project_BI\raw\Case Study - Transaction.csv"),
        [Delimiter=";", Columns=8, Encoding=65001, QuoteStyle=QuoteStyle.Csv]
    ),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(
        Headers,
        {
            {"TransactionID", type text},
            {"CustomerID", Int64.Type},
            {"Date", type date},
            {"ProductID", type text},
            {"Price", Int64.Type},
            {"Qty", Int64.Type},
            {"TotalAmount", Int64.Type},
            {"StoreID", Int64.Type}
        },
        "id-ID"
    ),
    Indexed = Table.AddIndexColumn(Typed, "transaction_key", 1, 1, Int64.Type),
    KeyText = Table.TransformColumns(
        Indexed,
        {{"transaction_key", each "TRX-" & Text.PadStart(Text.From(_), 5, "0"), type text}}
    )
in
    KeyText
```

**Customer** (desimal koma, gender jadi teks):

```m
let
    Source = Csv.Document(
        File.Contents("D:\UNS\SMT_5\BI\PROJECT\Project_BI\raw\Case Study - Customer.csv"),
        [Delimiter=";", Encoding=65001, QuoteStyle=QuoteStyle.Csv]
    ),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(
        Headers,
        {
            {"CustomerID", Int64.Type},
            {"Age", Int64.Type},
            {"Gender", Int64.Type},
            {"Marital Status", type text},
            {"Income", type number}
        },
        "id-ID"
    ),
    Renamed = Table.RenameColumns(Typed, {{"Marital Status", "marital_status"}}),
    GenderText = Table.AddColumn(
        Renamed, "gender",
        each if [Gender] = 0 then "Wanita" else "Pria",
        type text
    )
in
    GenderText
```

> Catatan: `"id-ID"` membuat Power Query membaca `5,12` sebagai 5,12 dan `01/01/2022`
> sebagai 1 Januari 2022. Jangan biarkan locale default (en-US) — tanggal bisa tertukar.

**Store & Product** — pola sama, delimiter `;`, `Latitude`/`Longitude` tipe number dengan locale `id-ID`.

### 2.2 Tableau

- Connect → Text file → pilih CSV. Tableau biasanya mendeteksi `;`; kalau tidak, atur di
  *Data Source → Text File Properties*.
- Untuk desimal koma: atur *Locale* data source ke **Indonesian**, atau buat calculated field
  `FLOAT(REPLACE([Income], ",", "."))`.
- Tanggal: pastikan terbaca `DD/MM/YYYY`; kalau tertukar, buat `DATE([Date])` dan set locale.
- Simpan sebagai `.twbx` agar CSV ikut terpaket saat dikumpulkan.

---

## 3. Model bintang

```
dim_customer (1) ──< fact_transaction >── (1) dim_product
dim_store    (1) ──<                >── (1) dim_date
```

| Dari | Ke | Kardinalitas | Arah |
|---|---|---|---|
| dim_customer[CustomerID] | fact_transaction[CustomerID] | 1 : * | Single |
| dim_product[ProductID] | fact_transaction[ProductID] | 1 : * | Single |
| dim_store[StoreID] | fact_transaction[StoreID] | 1 : * | Single |
| dim_date[Date] | fact_transaction[Date] | 1 : * | Single |

**Wajib:**
- `transaction_key` sebagai PK fakta (bukan `TransactionID` — ada 111 ID duplikat).
- Sembunyikan `transaction_key`, `CustomerID`, `ProductID`, `StoreID` dari report view.
- Matikan Auto date/time (Power BI) agar tidak ada tabel tanggal liar.
- Jangan buat relasi many-to-many atau bi-directional.

### 3.1 Apakah star schema dibuat sendiri?

**Datanya sudah berbentuk star schema, tapi model-nya tetap kamu bentuk di Power BI.**
Empat CSV itu memang sudah 1 fakta + 3 dimensi; yang belum ada adalah:

| Sudah ada di CSV | Harus dibuat di Power BI |
|---|---|
| Tabel fakta & 3 dimensi | Relasi antar tabel |
| Kolom kunci (CustomerID, dll.) | Kardinalitas & arah filter |
| | Tabel `dim_date` |
| | Surrogate `transaction_key` |
| | Rename kolom ke nama kontrak |
| | Sembunyikan key, matikan auto date/time |

Jadi bukan “bikin data baru”, tapi **merakit model** dari data yang sudah ada.

### 3.2 Langkah di Power BI (Model view)

1. **Get Data → Text/CSV** untuk 4 file di `raw/`; delimiter `;`, locale **Indonesian**.
   (Atau tempel kode M di bagian 2.1.)
2. Rename query: `fact_transaction`, `dim_customer`, `dim_product`, `dim_store`.
3. Tambah `transaction_key` di `fact_transaction` (Add Index Column → format `TRX-00001`).
4. Buat `dim_date` (DAX di bawah), lalu **Mark as date table**.
5. Buka **Model view**, tarik relasi:
   - `dim_customer[CustomerID]` → `fact_transaction[CustomerID]`
   - `dim_product[ProductID]` → `fact_transaction[ProductID]`
   - `dim_store[StoreID]` → `fact_transaction[StoreID]`
   - `dim_date[Date]` → `fact_transaction[Date]`
6. Pastikan semuanya **Many to one (*:1)**, filter **Single**, dan tidak ada relasi aktif ganda.
7. Sembunyikan kolom kunci di fakta dari **Report view**.
8. **File → Options → Data load →** matikan *Auto date/time*.
9. Buat measure di bagian 4.

### 3.2a Di mana tombolnya (Power BI Desktop)

| Langkah | Lokasi persis |
|---|---|
| Rename tabel | **Power Query Editor** → panel **Queries** → klik kanan nama query → **Rename** (atau `F2`) |
| Rename kolom | **Power Query Editor** → double-click header kolom |
| Add Index | **Power Query Editor** → tab **Add Column** → **Index Column** → *From 1* |
| Custom `TRX-00001` | **Add Column** → **Custom Column** → `= "TRX-" & Text.PadStart(Text.From([Index]), 5, "0")` |
| Load ke model | **Home** → **Close & Apply** |
| Buat `dim_date` | **Modeling** → **New table** (DAX), bukan di Power Query |
| Mark as date table | Klik tabel `dim_date` → klik kanan → **Mark as date table** → pilih kolom `Date` |
| Relasi | **Model view** (ikon ketiga di kiri) → drag key dimensi ke key fakta |
| Kardinalitas/arah | Double-click garis relasi → **Many to one (*:1)** + **Single** |
| Sembunyikan key | **Model view** → klik kanan kolom → **Hide in report view** |
| Matikan auto date/time | **File** → **Options and settings** → **Options** → **Current file** → **Data load** → hilangkan centang *Auto date/time* |

> Rename tabel **wajib dilakukan di Power Query sebelum Close & Apply**. Kalau sudah
> terlanjur Load, masih bisa: **Data view** → klik kanan tabel → **Rename**, atau lewat
> **Properties** → *Name*.

### 3.2b Cara menarik relasi (langkah klik)

1. Klik ikon **Model view** — ikon ketiga di rail kiri (bentuknya 3 kotak yang terhubung).
   Bukan ikon tabel (Data view).
2. Kalau tabel saling tumpang tindih: **Ctrl + scroll** untuk zoom out, lalu
   **Layout → Auto arrange** (atau klik kanan area kosong → *Arrange*).
3. Cari kolom kunci di tabel dimensi, lalu **drag ke kolom yang sama di fakta**:
   - `dim_customer[CustomerID]` → `fact_transaction[CustomerID]`
   - `dim_product[ProductID]` → `fact_transaction[ProductID]`
   - `dim_store[StoreID]` → `fact_transaction[StoreID]`
   - `dim_date[Date]` → `fact_transaction[Date]`
4. Lepas mouse → muncul garis. **Double-click garis** → cek:
   - Cardinality: **Many to one (*:1)**
   - Cross filter direction: **Single**
   - **Active** tercentang
5. Ulangi untuk 4 relasi.

**Kalau drag tidak mau:** tab **Modeling** → **Manage relationships** → **New** →
pilih Tabel 1 + kolom, Tabel 2 + kolom → OK.

**Troubleshooting:**

| Gejala | Penyebab | Solusi |
|---|---|---|
| Tidak bisa drag | Tipe data beda (text vs int) | Samakan tipe di Power Query |
| Garis putus-putus | Relasi tidak aktif | Double-click → centang **Active** |
| Jadi many-to-many | Key di dimensi duplikat | Cek `CustomerID`/`ProductID`/`StoreID` unik |
| Panah dua arah | Cross filter *Both* | Ubah ke **Single** |
| Relasi tidak terbentuk | Salah kolom (mis. `StoreName`) | Pakai `StoreID`, bukan nama |

> Jangan menggabungkan 4 tabel jadi satu tabel lebar. Itu bukan star schema, baris bisa
> membengkak, dan filter antar visual jadi salah. Biarkan terpisah + relasi.

### 3.3 Menempatkan tabel RFM dari A

`mart_rfm.csv` berisi **1 baris per pelanggan**, grain-nya sama dengan `dim_customer`.
Dua pilihan:

- **Disarankan:** merge di Power Query — `dim_customer` LEFT JOIN `mart_rfm` on `customer_id`,
  lalu expand kolom `recency, frequency, monetary, aov, r_score, f_score, m_score,
  rfm_score, segment, cluster, clv`. Hasilnya tetap 447 baris, tanpa relasi 1:1.
- Alternatif: relasi 1:1 `dim_customer[customer_id]` → `mart_rfm[customer_id]`.

`cohort_retention.csv` **jangan** direlasikan ke fakta (grain-nya bulan × bulan);
pakai sebagai tabel mandiri untuk visual cohort.

> Saat merge, pastikan jumlah baris `dim_customer` tetap **447**. Kalau membengkak,
> berarti ada `customer_id` duplikat di mart.

**Date table (DAX):**

```dax
dim_date =
ADDCOLUMNS (
    CALENDAR ( DATE ( 2022, 1, 1 ), DATE ( 2022, 12, 31 ) ),
    "Year", YEAR ( [Date] ),
    "Month", MONTH ( [Date] ),
    "MonthName", FORMAT ( [Date], "mmm" ),
    "Quarter", "Q" & QUARTER ( [Date] ),
    "DayName", FORMAT ( [Date], "ddd" ),
    "IsWeekend", WEEKDAY ( [Date], 2 ) >= 6
)
```

---

## 4. Measure inti

```dax
Total Revenue    = SUM ( fact_transaction[TotalAmount] )
Total Qty        = SUM ( fact_transaction[Qty] )
Total Transaksi  = COUNTROWS ( fact_transaction )
Active Customers = DISTINCTCOUNT ( fact_transaction[CustomerID] )
AOV              = DIVIDE ( [Total Revenue], [Total Transaksi] )

Revenue MoM % =
VAR Curr = [Total Revenue]
VAR Prev = CALCULATE ( [Total Revenue], DATEADD ( dim_date[Date], -1, MONTH ) )
RETURN DIVIDE ( Curr - Prev, Prev )
```

Format: Revenue & AOV → `Rp #,##0`; Qty/Transaksi/Customers → `#,##0`; MoM → `0,0%`.

**Tableau padanan:** `SUM([TotalAmount])`, `SUM([Qty])`, `COUNT([transaction_key])`,
`COUNTD([CustomerID])`, `SUM([TotalAmount]) / COUNT([transaction_key])`.

> `Total Transaksi` = **baris/line item (5.020)**, bukan `COUNTD(TransactionID)` (4.908).
> Tulis footnote kecil di dashboard: “transaksi dihitung per baris item”.

---

## 5. Layout Halaman 1 (Business Overview)

```
┌─────────────────────────────────────────────────────────────────────┐
│ LoyalKu BI · Kalbe Nutritionals    [Bulan] [Tipe Toko] [Grup] [Gender]│
├─────────────────────────────────────────────────────────────────────┤
│  Revenue      Qty        Transaksi    Customers      AOV            │
│  Rp162,0 jt   18.296     5.020        447            Rp32.279       │
├──────────────────────────────────┬──────────────────────────────────┤
│ Tren Revenue Bulanan             │ Peta 14 Toko                     │
│ (area/line, Jan–Des)             │ (bubble, ukuran = revenue)       │
├──────────────────────────────────┼──────────────────────────────────┤
│ Top 10 Produk (bar horizontal)   │ Revenue per Tipe Toko (bar)      │
└──────────────────────────────────┴──────────────────────────────────┘
```

**Aturan visual:**
- KPI card: angka besar, label kecil, tanpa border tebal.
- Tren: sumbu Y mulai 0, label bulan singkat, jangan pakai 3D.
- Peta: minimal 14 titik; kalau geocoding gagal, pakai bar per kota + catatan.
- Top produk: urut menurun, tampilkan 10 (semua SKU).
- Filter di atas, konsisten di kedua halaman.
- Jangan taruh tabel detail di Halaman 1 (itu bukan overview).

---

## 6. QA Halaman 1 (angka acuan)

| Cek | Nilai benar |
|---|---|
| Total Revenue | **162.043.000** |
| Total Qty | **18.296** |
| Total baris transaksi | **5.020** |
| Active Customers | **447** |
| AOV | **32.279** (162.043.000 / 5.020) |
| Jumlah toko | **14** (6 Modern, 8 General) |
| Jumlah produk | **10** |
| Gender | 242 Wanita, 205 Pria |
| Marital (raw) | 340 Married, 104 Single, **3 blank** → setelah data A: 343/104, 0 blank |
| Rentang tanggal | 2022-01-01 s/d 2022-12-31 |
| Filter gender | total tetap 162.043.000 saat filter "All" |

Kalau ada yang meleset > 0,5%, **jangan lanjut desain** — cek delimiter, locale, atau relasi.

**Yang sengaja belum bisa dicek:** income band, age band, segmen, CLV (menunggu A).

---

## 7. Layout Halaman 2 (kerangka, belum diisi angka)

```
┌─────────────────────────────────────────────────────────────────────┐
│ 6 kartu segmen: Champions · Loyal · Potential · At Risk · Hibernating · Lost │
├──────────────────────────────────┬──────────────────────────────────┤
│ Kontribusi Revenue per Segmen    │ Tabel Profil Segmen              │
│ (bar 100% stacked / bar)         │ R · F · AOV · CLV · jumlah       │
├──────────────────────────────────┼──────────────────────────────────┤
│ Heatmap Recency × Frequency      │ Matriks Aksi (teks per segmen)   │
└──────────────────────────────────┴──────────────────────────────────┘
```

Yang **boleh** disiapkan sekarang: container, judul, legenda warna, teks aksi.
Yang **tidak boleh**: angka segmen, CLV, heatmap terisi.

**Palet 6 segmen (colorblind-safe, contoh):**

| Segmen | Hex |
|---|---|
| Champions | `#1B7F3B` |
| Loyal | `#4CAF50` |
| Potential Loyalist | `#8BC34A` |
| At Risk | `#E6A700` |
| Hibernating | `#E07A5F` |
| Lost | `#9E9E9E` |

---

## 8. Prosedur ganti data saat A menyerahkan mart

1. Simpan query mentah sebagai `stg_*`; query final `dim_*`/`fact_*` me-*reference* `stg_*`.
2. Buat parameter `DataFolder` (Power BI: Manage Parameters; Tableau: Edit Connection).
3. Saat Handoff:
   - arahkan `stg_customer` → `mart/dim_customer.csv`
   - `stg_transaction` → `mart/fact_transaction.csv`
   - tambah `mart/mart_rfm.csv`
4. Refresh. **Jangan rename field** — nama kolom sudah dikunci di kontrak.
5. Ulangi checklist QA bagian 6 + cek 447 baris RFM, tidak ada `(Blank)` di segmen.
6. Catat versi data di `LINK.md`.

---

## 9. Yang JANGAN dikerjakan dulu

- ❌ Visual segmen/CLV final sebelum Handoff 1/2.
- ❌ Analisis income/age sebelum `dim_customer` hasil cleaning A.
- ❌ Angka hardcoded di judul/teks insight.
- ❌ Menambah halaman ke-3 (rubrik minta 2; fokus kualitas).
- ❌ Membersihkan data transaksi sampai menghapus baris `TransactionID` duplikat
  (menghilangkan 2,15% revenue).
- ❌ Publish link final sebelum QA — link yang sudah tersebar susah ditarik.

---

## 10. Rencana waktu B

| Hari | Target | Ketergantungan |
|---|---|---|
| D1 | Tool, koneksi, model bintang, 5 measure, QA angka | Tidak ada |
| D2 | Halaman 1 lengkap + tema + filter + QA | Tidak ada |
| D3 | Screenshot draft untuk C, layout Halaman 2, uji publish | Tidak ada |
| D4 | Terima `mart_rfm_v1`, swap customer, finalkan Halaman 1 | Handoff 1 |
| D5–D6 | Visual segmen + profil + heatmap di Halaman 2 | RFM v1 |
| D7 | Terima `mart_final`, refresh, QA penuh, publish final | Handoff 2 |
| D8–D9 | Polish, tooltip, rekam video demo, kirim screenshot final ke C | — |

---

## 11. Ketergantungan pada ML

Dashboard **tidak pernah menunggu ML**. Yang ditunggu hanya tabel RFM.

| Komponen | Ini ML? | Wajib untuk Halaman 2? | Datang kapan |
|---|---|---|---|
| Cleaning + dimensi | ❌ bukan | ✅ ya | Handoff 1 |
| RFM (R/F/M) | ❌ bukan | ✅ ya | Handoff 1 |
| Segmentasi rule-based | ❌ bukan | ✅ ya | Handoff 1 |
| K-Means cluster | ✅ ML | ❌ opsional (bonus) | Handoff 2 |
| CLV | ❌ bukan (formula) | ✅ ya (topik utama) | Handoff 2 |
| Cohort retention | ❌ bukan | ❌ opsional | Handoff 2 |

**Kesimpulan:** Halaman 2 bisa dibangun begitu `mart_rfm_v1.csv` ada — tanpa menunggu
K-Means. Cluster dan CLV ditambahkan belakangan sebagai kolom + visual baru, tanpa
mengubah visual segmen yang sudah jadi.

**Kalau A belum mengirim RFM:**
1. Minta versi minimal: `customer_id, recency, frequency, monetary, r_score, f_score,
   m_score, segment` — ini bukan ML, bisa selesai 1–2 jam.
2. Sementara itu, bangun kerangka Halaman 2 (container, warna, teks aksi) tanpa angka.
3. Jangan hitung RFM sendiri kecuali terpaksa; kalau terpaksa, hitung di Power Query,
   bekukan, lalu minta A memvalidasi angka yang sama.

> Catatan rubrik: K-Means **bukan syarat**. RFM + CLV sudah memenuhi "ketepatan metode".
> K-Means hanya penguat. Jangan korbankan Halaman 2 demi menunggu ML.

---

## 12. Definition of done Halaman 1

- [ ] 5 KPI tampil dan angkanya sesuai tabel QA.
- [ ] Tren 12 bulan lengkap, urut Jan–Des.
- [ ] Peta 14 toko muncul semua.
- [ ] Top 10 produk urut benar.
- [ ] 5 filter berfungsi dan tidak merusak total.
- [ ] Format Rupiah konsisten, tidak ada `(Blank)` di visual.
- [ ] Bisa dibuka di link publik (mode incognito).
- [ ] Screenshot dikirim ke C.
