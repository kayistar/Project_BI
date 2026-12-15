# NAYAKA SaaS Dashboard (`Project_BI/dashboard`)

Mockup web SaaS **NAYAKA — Lead Your Business Forward.** untuk Proyek Akhir Bisnis Intelijen.
Seluruh angka dashboard memakai data simulasi; fitur impor hanya memvalidasi berkas secara lokal dan belum
mengganti dataset dashboard.

## Struktur Folder

```text
dashboard/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx                  # Router hash + banner simulasi global
    ├── main.tsx                 # Entry point React
    ├── styles/index.css         # Design system & layout responsif
    ├── types/index.ts           # Definisi tipe TypeScript
    ├── data/
    │   ├── nayakaData.json      # Data hasil komputasi dari ../raw/*.csv
    │   └── segments.ts          # Definisi 6 segmen RFM, CLV proxy, formatter
    ├── components/
    │   ├── Brand.tsx            # Logo NAYAKA & tombol CTA
    │   ├── InfoTip.tsx          # Tooltip definisi metrik
    │   ├── TrendChart.tsx       # Grafik tren pendapatan & pelanggan unik
    │   └── WorkspaceShell.tsx   # Sidebar, topbar, dan filter global
    └── pages/
        ├── LandingPage.tsx      # Halaman pitching & pratinjau interaktif
        ├── OverviewPage.tsx     # Ringkasan KPI, risiko segmen, & performa outlet
        ├── SegmentsPage.tsx     # 6 segmen RFM + panduan skor
        ├── SegmentDetailPage.tsx# Tabel pelanggan, filter, & ekspor CSV simulasi
        ├── CohortClvPage.tsx    # Estimasi CLV proxy & matriks cohort 2022
        ├── ImporterPage.tsx     # Simulasi onboarding CSV 3 langkah
        └── SettingsPage.tsx     # Transparansi dataset & metodologi
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk memeriksa TypeScript dan build produksi:

```bash
npm run build
```

## Catatan cakupan metrik

- Filter outlet pada Ringkasan hanya memengaruhi tren pendapatan dan peringkat omzet outlet.
- KPI pelanggan, segmen RFM, dan cohort memakai seluruh dataset karena pelanggan dapat bertransaksi di beberapa outlet.
- Data outlet pada peringkat omzet berasal dari agregat transaksi per `StoreID`; jangan menafsirkannya sebagai peringkat retensi.
- Rincian pelanggan tidak menampilkan satu outlet "utama" karena dataset pelanggan dapat bertransaksi lintas outlet dan pemetaan tunggal tidak tervalidasi.
- File CSV yang dipilih pada mockup tidak dikirim ke server, disimpan, atau diterapkan ke dashboard.
