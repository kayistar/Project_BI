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
| | | | | |

## Aturan freeze

- Setelah **Handoff 2 (D7)**, angka di `mart/mart_final.csv` dibekukan.
- Perubahan setelah freeze hanya boleh untuk bug fatal, dan wajib:
  1. dicatat di tabel ini,
  2. disinkronkan ke B (dashboard) dan C (deck) pada hari yang sama.
- File versi lama jangan dihapus; simpan sebagai `*_v1`, `*_v2`.
