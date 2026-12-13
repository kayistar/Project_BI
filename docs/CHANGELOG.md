# Changelog Proyek

Catat setiap perubahan yang memengaruhi **angka**, **definisi metrik**, atau **struktur data**.
Tujuannya agar dashboard, notebook, dan deck tidak pernah berbeda versi.

Format: `tanggal | siapa | apa | alasan | dampak`

| Tanggal | Oleh | Perubahan | Alasan | Dampak |
|---|---|---|---|---|
| 2026-11-29 | Tim | Struktur folder & dataset mentah disiapkan | Mulai proyek | — |
| 2026-11-29 | Tim | Topik dikunci: RFM + CLV | Data tidak mendukung churn/forecast/basket | Scope Proyek 2 |
| 2026-11-29 | Tim | Snapshot = 2023-01-01 | Recency valid | Semua metrik R |
| 2026-11-29 | Tim | 6 segmen + K-Means k=4 | Silhouette 0,350 | `mart_rfm` |
| 2026-12-13 | A | Eksekusi `01_cleaning.ipynb`–`04_insight.ipynb`, generate `dim_*`, `fact_transaction`, `mart_rfm_v1`, `mart_rfm_v2`, `mart_final` | Penyelesaian pipeline data & ML (Handoff 1 & Handoff 2) | Angka `mart_final.csv` dibekukan (447 pelanggan, Rp162.043.000, CLV Rp81.021.500) |
| 2026-12-13 | A | Audit fix: tambah `month_no` & `month_year` di `dim_date`, zero-fill `cohort_retention`, ekspor `churn_summary.csv`, perbaiki Insight #3–#5 + `SLIDE_METODE.md` + `INSIGHT_PACK.md` | Menutup temuan audit `AUDIT_A.md` tanpa mengubah angka inti `mart_final.csv` | Siap pakai penuh untuk B (dashboard) & C (deck) |

## Aturan freeze

- Setelah **Handoff 2 (D7)**, angka di `mart/mart_final.csv` dibekukan.
- Perubahan setelah freeze hanya boleh untuk bug fatal, dan wajib:
  1. dicatat di tabel ini,
  2. disinkronkan ke B (dashboard) dan C (deck) pada hari yang sama.
- File versi lama jangan dihapus; simpan sebagai `*_v1`, `*_v2`.
