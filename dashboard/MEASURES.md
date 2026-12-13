# DAX Measures — Siap Copy-Paste

**Untuk:** Halaman 1 (Business Overview) dan persiapan Halaman 2
**Pemilik:** B

---

## 0. Cara menambahkan measure

1. Buka **Data view** atau **Report view**.
2. Klik kanan tabel `fact_transaction` → **New measure** (atau tab **Modeling** → **New measure**).
3. Di formula bar, ketik **nama measure** lalu `=` lalu rumusnya. Contoh:

```
Total Revenue = SUM ( fact_transaction[TotalAmount] )
```

4. Enter. Measure muncul di panel Data dengan ikon **kalkulator**.
5. Ulangi untuk measure berikutnya.

> **Measure vs calculated column:** agregasi (SUM, COUNT, AVERAGE) selalu pakai **measure**,
> jangan calculated column. Calculated column menambah baris data dan memperberat model.

---

## 1. Measure inti — Halaman 1

```dax
Total Revenue = SUM ( fact_transaction[TotalAmount] )

Total Qty = SUM ( fact_transaction[Qty] )

Total Transaksi = COUNTROWS ( fact_transaction )

Active Customers = DISTINCTCOUNT ( fact_transaction[CustomerID] )

AOV = DIVIDE ( [Total Revenue], [Total Transaksi] )
```

**Arti & angka acuan:**

| Measure | Arti | Nilai benar |
|---|---|---|
| Total Revenue | total belanja | **162.043.000** |
| Total Qty | total item terjual | **18.296** |
| Total Transaksi | jumlah baris item | **5.020** |
| Active Customers | pelanggan unik | **447** |
| AOV | revenue / transaksi | **32.279** |

> `Total Transaksi` sengaja `COUNTROWS`, bukan `DISTINCTCOUNT(TransactionID)`.
> Ada 111 TransactionID duplikat; memakai distinct akan menghasilkan 4.908 dan salah.
> Beri footnote kecil di dashboard: *“transaksi dihitung per baris item”*.

---

## 2. Measure waktu (opsional tapi menambah nilai)

```dax
Revenue MoM % =
VAR Curr = [Total Revenue]
VAR Prev = CALCULATE ( [Total Revenue], DATEADD ( dim_date[Date], -1, MONTH ) )
RETURN DIVIDE ( Curr - Prev, Prev )

Revenue YTD = TOTALYTD ( [Total Revenue], dim_date[Date] )

Revenue Bulan Lalu =
CALCULATE ( [Total Revenue], DATEADD ( dim_date[Date], -1, MONTH ) )
```

Format `Revenue MoM %` → **Percentage, 1 decimal**. Bulan Januari akan kosong (tidak ada
pembanding) — itu normal.

---

## 3. Measure Halaman 2 — **aktifkan setelah mart dari A**

Jangan dipakai sebelum `dim_customer` sudah di-merge dengan `mart_rfm.csv`.
Kalau dipakai sekarang, kolomnya belum ada → error.

```dax
Jumlah Pelanggan = COUNTROWS ( dim_customer )

% Pelanggan =
DIVIDE ( [Jumlah Pelanggan], CALCULATE ( [Jumlah Pelanggan], ALLSELECTED ( dim_customer ) ) )

% Revenue Segmen =
DIVIDE ( [Total Revenue], CALCULATE ( [Total Revenue], ALLSELECTED ( dim_customer ) ) )

Avg Recency = AVERAGE ( dim_customer[recency] )

Avg Frequency = AVERAGE ( dim_customer[frequency] )

Avg Monetary = AVERAGE ( dim_customer[monetary] )

Avg AOV = AVERAGE ( dim_customer[aov] )

Avg CLV = AVERAGE ( dim_customer[clv] )

Revenue per Pelanggan = DIVIDE ( [Total Revenue], [Jumlah Pelanggan] )
```

Catatan:
- `ALLSELECTED ( dim_customer )` membuat persentase dihitung terhadap total yang sedang
  difilter — bukan total keseluruhan. Ini yang benar untuk visual share.
- `Avg CLV` hanya bermakna setelah kolom `clv` ada. Kalau kosong, measure akan blank.

---

## 4. Format angka

Klik measure → panel **Properties → Format**:

| Measure | Format |
|---|---|
| Total Revenue, AOV, Avg Monetary, Avg CLV | Currency → **Rp** → 0 decimal |
| Total Qty, Total Transaksi, Active Customers, Jumlah Pelanggan | Whole number → ribuan `#,0` |
| Persentase | Percentage → 1 decimal |
| Avg Recency / Avg Frequency | 1 decimal |

---

## 5. Urutan kerja setelah measure jadi

1. **Report view** → buat 5 **Card** visual.
2. Drag measure ke field Card:
   - Card 1: `Total Revenue`
   - Card 2: `Total Qty`
   - Card 3: `Total Transaksi`
   - Card 4: `Active Customers`
   - Card 5: `AOV`
3. Matikan label kategori di card (biar bersih), beri judul singkat.
4. Cek angka vs tabel bagian 1. **Harus sama persis.**
5. Baru lanjut: tren bulanan, peta, top produk, tipe toko.

---

## 6. Kalau angka tidak sesuai

| Gejala | Penyebab umum | Solusi |
|---|---|---|
| Revenue 2x lipat | fakta ter-join ke tabel lain saat import | Hapus merge di Power Query; pakai relasi |
| Revenue lebih kecil | ada filter aktif / baris terbuang | Reset filter, cek `COUNTROWS` |
| Transaksi 4.908 | memakai `DISTINCTCOUNT(TransactionID)` | Ganti ke `COUNTROWS` |
| Customers ≠ 447 | relasi banyak-ke-banyak | Cek key unik di `dim_customer` |
| AOV aneh | pembagi memakai jumlah pelanggan | Pembagi harus `[Total Transaksi]` |
