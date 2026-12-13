# Halaman 1 — Build Guide (Business Overview)

**Untuk:** B · **Tool:** Power BI Desktop
**Prasyarat:** 4 relasi aktif, `dim_date` ditandai date table, 5 measure inti sudah dibuat.

---

## 0. Kanvas & grid

- Ukuran: **1280 × 720** (default) atau 1440 × 810.
- Background: `#F7F9F7` (putih kehijauan sangat muda).
- Font: **Segoe UI**.
- Margin luar: 16 px; jarak antar visual: 8 px.
- Warna utama: `#1B7F3B`; teks `#1F2937`; abu `#6B7280`.

```
┌──────────────────────────────────────────────────────────────┐ y=0
│ Header: LoyalKu BI · Kalbe Nutritionals     [slicer bar]     │ h=56
├──────────────────────────────────────────────────────────────┤ y=64
│ [Revenue] [Qty] [Transaksi] [Customers] [AOV]                │ h=104
├───────────────────────────────────┬──────────────────────────┤ y=176
│ Tren Revenue Bulanan              │ Peta 14 Toko             │
│ w=740 h=252                       │ w=472 h=252              │
├───────────────────────────────────┼──────────────────────────┤ y=436
│ Top 10 Produk                     │ Revenue per Tipe Toko    │
│ w=740 h=260                       │ w=472 h=260              │
└───────────────────────────────────┴──────────────────────────┘
```

Header: **Insert → Text box** →
“**LoyalKu BI — Customer Retention & Value Analytics**”
Subjudul: “Kalbe Nutritionals · 2022 · Data Simulasi”
Label halaman: “01 · Business Overview”.

---

## 1. Tren Revenue Bulanan

| Setting | Isi |
|---|---|
| Visual | **Line chart** (atau Area chart) |
| X-axis | `dim_date[MonthYear]` |
| Y-axis | `[Total Revenue]` |
| Legend | kosong |
| Tooltip | `[Total Revenue]`, `[Total Transaksi]` |
| Title | “Tren Revenue Bulanan 2022” |

**Wajib:** klik kolom `MonthYear` di panel Data → **Column tools → Sort by column → MonthNo**.
Kalau tidak, urutannya alfabetis (Apr, Aug, Dec, …).

Format:
- Y-axis start **0**, angka `Rp #,##0` (atau singkat “jt”).
- Gridlines tipis `#E5E7EB`; axis title dimatikan.
- Markers on, line width 2.

**Angka acuan per bulan (Rp):**

| Bulan | Revenue |
|---|---|
| Jan | 13.965.300 |
| Feb | 12.095.300 |
| Mar | 15.446.300 |
| Apr | 13.787.400 |
| Mei | 13.501.400 |
| Jun | 13.964.100 |
| Jul | 13.761.700 |
| Agu | 13.317.200 |
| Sep | 13.234.200 |
| Okt | 12.859.800 |
| Nov | 13.044.000 |
| Des | 13.066.300 |
| **Total** | **162.043.000** |

---

## 2. Peta 14 Toko

| Setting | Isi |
|---|---|
| Visual | **Map** |
| Latitude | `dim_store[Latitude]` → summarization **Don't summarize** |
| Longitude | `dim_store[Longitude]` → **Don't summarize** |
| Legend | `dim_store[type]` (opsional) |
| Size | `[Total Revenue]` |
| Tooltip | `dim_store[store_label]`, `dim_store[type]`, `[Total Revenue]` |
| Title | “Sebaran Revenue per Toko” |

**Masalah nama toko duplikat:** “Lingga” dipakai StoreID 6 & 9, “Sinar Harapan” dipakai 8 & 11.
Kalau map memakai nama, 2 titik bisa menyatu. Buat kolom bantu di Power Query:

```m
store_label = [StoreName] & " #" & Text.From([StoreID])
```

Pakai `store_label` untuk tooltip/label, dan tetap pakai Latitude/Longitude untuk posisi.

**Kalau peta kosong:** berarti `Latitude`/`Longitude` masih bertipe **text** (koma desimal).
Ubah ke **Decimal Number** di Power Query dengan locale `id-ID`.
Fallback tanpa internet: ganti ke **bar chart** `store_label` vs `[Total Revenue]`
(14 batang) — tetap sah untuk rubrik.

**Angka acuan (top 5 per StoreID):**

| StoreID | Nama | Revenue |
|---|---|---|
| 9 | Lingga | 13.111.800 |
| 12 | Prestasi Utama | 12.285.200 |
| 6 | Lingga | 12.182.300 |
| 2 | Prima Kelapa Dua | 12.136.300 |
| 1 | Prima Tendean | 11.895.500 |

Total 14 toko = **162.043.000**.

---

## 3. Top 10 Produk

| Setting | Isi |
|---|---|
| Visual | **Clustered bar chart** (horizontal) |
| Y-axis | `dim_product[product_name]` |
| X-axis | `[Total Revenue]` |
| Legend | kosong |
| Data labels | on, format Rp |
| Title | “Top 10 Produk berdasarkan Revenue” |

Sort descending: klik visual → **… → Sort axis → Total Revenue → Sort descending**.

Kalau nanti produk bertambah: Filter pane → `product_name` → **Top N** → 10 by `[Total Revenue]`.

**Urutan yang benar:**

| # | Produk | Revenue |
|---|---|---|
| 1 | Cheese Stick | 27.615.000 |
| 2 | Choco Bar | 21.190.400 |
| 3 | Coffee Candy | 19.711.800 |
| 4 | Yoghurt | 19.630.000 |
| 5 | Oat | 15.440.000 |
| 6 | Crackers | 13.680.000 |
| 7 | Potato Chip | 13.104.000 |
| 8 | Thai Tea | 11.982.600 |
| 9 | Cashew | 11.286.000 |
| 10 | Ginger Candy | 8.403.200 |

---

## 4. Revenue per Tipe Toko

| Setting | Isi |
|---|---|
| Visual | **Donut chart** (atau 100% stacked bar) |
| Legend | `dim_store[type]` |
| Values | `[Total Revenue]` |
| Detail labels | percentage + value |
| Title | “Kontribusi Tipe Toko” |

**Angka acuan:**

| Tipe | Revenue | Share |
|---|---|---|
| General Trade | 90.170.900 | 55,6% |
| Modern Trade | 71.872.100 | 44,4% |

---

## 4b. Scatter: Volume vs Nilai Produk (rekomendasi tambahan)

Ini visual tambahan **paling bernilai** untuk Halaman 1, karena menunjukkan produk mana
yang besar karena **volume** dan mana yang besar karena **harga**.

| Setting | Isi |
|---|---|
| Visual | **Scatter chart** |
| Details | `dim_product[product_name]` |
| X-axis | `[Total Qty]` |
| Y-axis | `[Total Revenue]` |
| Size | `[Total Transaksi]` |
| Tooltip | `product_name`, `[Total Qty]`, `[Total Revenue]`, `dim_product[price]` |
| Title | “Volume vs Nilai: Peta Produk” |

**Angka acuan tiap titik:**

| Produk | Qty | Revenue |
|---|---|---|
| Thai Tea | 2.853 | 11.982.600 |
| Ginger Candy | 2.626 | 8.403.200 |
| Choco Bar | 2.408 | 21.190.400 |
| Coffee Candy | 2.097 | 19.711.800 |
| Yoghurt | 1.963 | 19.630.000 |
| Cheese Stick | 1.841 | 27.615.000 |
| Crackers | 1.824 | 13.680.000 |
| Potato Chip | 1.092 | 13.104.000 |
| Oat | 965 | 15.440.000 |
| Cashew | 627 | 11.286.000 |

**Insight yang harus muncul** (taruh text box kecil di dekat scatter):

> “Thai Tea paling banyak terjual (2.853 unit) tetapi Cheese Stick paling besar revenue
> (Rp27,6 jt). Volume driver ≠ value driver.”

Kalau ruang tidak cukup: **ganti** bar “Top 10 Produk” dengan scatter ini, jangan
tambahkan keduanya. Halaman 1 yang penuh justru menurunkan nilai keterbacaan.

**Opsional (kalau masih longgar):** bar chart `group_store` vs `[Total Revenue]`
(7 grup). Prima tertinggi Rp35.582.900 (22,0%), Lingga Rp25.294.100 (15,6%),
Prestasi Rp23.489.300 (14,5%).

### Jangan ditambahkan

- Pie/donut dengan irisan > 4.
- Grafik 3D, gauge, atau dual-axis tanpa alasan jelas.
- Tabel detail 5.020 baris di Halaman 1.
- KPI yang mengulang angka yang sudah ada di card.
- Cohort/CLV/segmen di Halaman 1 — itu isi Halaman 2.

---

## 5. Slicer / filter

Letakkan di header (satu baris), urut kiri ke kanan:

| Slicer | Field | Gaya |
|---|---|---|
| Bulan | `dim_date[MonthYear]` | Dropdown / Tile, multi-select |
| Tipe Toko | `dim_store[type]` | Tile |
| Group Store | `dim_store[group_store]` | Dropdown |
| Gender | `dim_customer[gender]` | Tile |
| Marital | `dim_customer[marital_status]` | Tile |

- Semua slicer: **Selection controls → Show “Clear all”** (opsional).
- **View → Sync slicers** → centang kedua halaman untuk tiap slicer.
  (Halaman 2 belum ada; lakukan setelah halaman 2 dibuat.)
- Jangan menaruh slicer tanggal “Between” di `MonthYear` (tipe teks). Kalau butuh rentang,
  pakai `dim_date[Date]`.

---

## 6. Rapikan tampilan

- KPI card: background putih, border `#E5E7EB`, radius 8, label 9–10 pt abu, nilai 22–24 pt.
- Matikan axis title yang sudah jelas dari judul visual.
- Semua angka Rupiah: **Rp #,##0**; persentase 1 desimal.
- **Format → Align** → ratakan tepi dan jarak antar card.
- Footnote kecil di bawah: *“Data simulasi 2022 · 5.020 baris item · transaksi dihitung per baris.”*

---

## 7. QA sebelum screenshot

- [ ] 5 KPI = 162.043.000 / 18.296 / 5.020 / 447 / 32.279
- [ ] Jumlah 12 bulan = 162.043.000
- [ ] Peta menampilkan **14** titik
- [ ] Top produk **10** batang, urutan sesuai tabel
- [ ] General 55,6% + Modern 44,4% = 100%
- [ ] Tidak ada `(Blank)` di visual mana pun
- [ ] Urutan bulan Jan–Des
- [ ] Filter “Wanita” + “Pria” = total keseluruhan
- [ ] Judul dan satuan jelas
- [ ] Tema konsisten (warna, font, jarak)

Kalau semua lolos:
1. Simpan `dashboard/LoyalKu.pbix`.
2. **File → Export → Export current page** (PNG) → simpan ke
   `mockup/screen_overview_DRAFT.png` untuk C.
3. Publish pertama (opsional) untuk memastikan link jalan.
