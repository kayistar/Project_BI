# Insight Pack — Proyek 2 (Bahan Slide 9–10 untuk C)

**Pemilik:** A (Data & Analytics Lead)  
**Sumber terverifikasi:** `mart/mart_final.csv`, `mart/dim_customer.csv`, `mart/churn_summary.csv`, `mart/cohort_retention.csv` (freeze 13 Des 2026).

---

## 5 Insight Utama

### 1. Konsentrasi Nilai & Pareto Pelanggan
- **Champions** hanya **14,1%** pelanggan (63 orang), namun menyumbang **19,9%** revenue (Rp32,24 juta) dengan rata-rata CLV tertinggi (**Rp255.907**).
- Secara keseluruhan, **Top 20% pelanggan** (89 orang) menyumbang porsi terbesar pendapatan, menegaskan pentingnya program retensi berbasis nilai.

### 2. Potensi Terbesar Ada di *Hibernating* & *At Risk*
- **Hibernating** (29,8% / 133 pelanggan) menyerap porsi revenue terbesar (**28,0%** / Rp45,30 juta) — terlalu besar untuk diabaikan.
- **At Risk** (11,6% / 52 pelanggan) memiliki rata-rata CLV (**Rp223.639**) **lebih tinggi daripada Loyal** (Rp194.355), artinya pelanggan bernilai tinggi mulai menjauh.

### 3. Demografi Bukan Pembeda Utama Pendapatan — Usia yang Membedakan Risiko
- Klaim umum "pelanggan bernilai tinggi = berpenghasilan tinggi & menikah" **tidak terbukti** di data ini:
  - `Champions` memiliki porsi *Married* (**69,8%**) lebih rendah dari rata-rata keseluruhan (**76,7%**), dan rata-rata pendapatan (**Rp8,0 jt**) di bawah `At Risk` (**Rp9,8 jt**).
  - Pembeda yang tajam adalah **usia**: `At Risk` memiliki **26,9% pelanggan berusia 55+**, sedangkan `Champions` hanya **12,7%**.
- **Implikasi:** Nilai `Champions` berasal dari **frekuensi dan kebaruan transaksi**, bukan besarnya kemampuan belanja; sementara segmen berisiko cenderung lebih tua.

### 4. Cluster K-Means Stabil Secara Statistik tapi Tidak Identik dengan Segmen RFM
- K-Means `k=4` sangat stabil antar 10 random seed (**ARI = 0,991**, Silhouette `0,350`, Davies-Bouldin `0,879`).
- Namun kesesuaiannya dengan 6 segmen RFM rendah–sedang (**ARI = 0,283**; `Champions` tersebar di `C1=43`, `C2=2`, `C3=18`).
- **Implikasi:** K-Means bukan pengganti atau konfirmasi 1-on-1 segmen RFM, melainkan menangkap dimensi perilaku pelengkap (`C1` = nilai & frekuensi tinggi, `C3` = sangat baru, `C2/C4` = makin lama & jarang).

### 5. Akuisisi Pelanggan Baru Berhenti Setelah Agustus 2022
- Sebanyak **94,9% pelanggan baru (424 dari 447)** masuk di Q1 (Jan=277, Feb=84, Mar=63).
- Pembelian pertama terakhir tercatat **11 Agustus 2022**, dengan **0 pelanggan baru** pada Sep–Des 2022 (sehingga hanya terbentuk 7 cohort).
- **Implikasi:** Seluruh pertumbuhan revenue di paruh kedua tahun bergantung sepenuhnya pada retensi dan *repeat purchase* pelanggan eksisting.

---

## Matriks Rekomendasi Aksi per Segmen

| Segmen | Prioritas | Rekomendasi Aksi | KPI yang Dipantau |
|---|---|---|---|
| **Champions** (63) | Pertahankan | Program VIP, early access produk baru, bundle premium | Retention rate, repeat frequency |
| **Loyal** (67) | Kembangkan | Upsell/cross-sell kategori Dairy & Snack, poin loyalitas | AOV, migrasi ke Champions |
| **Potential Loyalist** (94) | Tingkatkan frekuensi | Onboarding & voucher pembelian berikutnya (30 hari) | Repeat rate 30 hari |
| **At Risk** (52) | **Win-back prioritas** | Voucher win-back terukur berbasis kategori yang pernah dibeli | Reactivation rate |
| **Hibernating** (133) | Reaktivasi hemat biaya | Broadcast WA/email personalisasi promo ringan | Response rate, cost per reactivation |
| **Lost** (38) | Efisiensi | Survei singkat alasan berhenti; hentikan iklan berbayar | Penghematan biaya kampanye |

---

## Catatan Asumsi & Batasan (Untuk Q&A)
- **CLV Proxy:** Margin kotor **25%** × horizon **2 tahun** (bukan valuasi finansial; sensitivitas tersedia di `mart/clv_sensitivity.csv`).
- **Churn 90 Hari:** **6,7%** (30/447 pelanggan, detail di `mart/churn_summary.csv`) — **deskriptif**, bukan model prediktif.
- **Grafik siap tempel:** `notebook/outputs/fig1_segment_distribution.png`, `fig2_revenue_by_segment.png`, `fig3_rf_heatmap.png`.
