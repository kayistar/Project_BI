import { Database, ShieldCheck } from "lucide-react";
import { dataset, fmt, rp } from "@/data/segments";

export function SettingsPage() {
  return (
    <div className="space-y-5 max-w-4xl">
      <article className="card space-y-4">
        <div className="flex items-center gap-2.5">
          <Database size={20} className="text-[var(--cobalt)]" />
          <h3>Dataset & Metodologi Analitik</h3>
        </div>

        <p className="text-sm leading-relaxed">
          Workspace ini menampilkan <strong>Data Simulasi FMCG 2022</strong> ({dataset.meta.period}) yang
          terdiri dari <strong>{fmt(dataset.meta.totalLines)} baris data transaksi</strong> (
          {fmt(dataset.meta.uniqueTransactions)} TransactionID unik),{" "}
          <strong>{fmt(dataset.meta.totalCustomers)} pelanggan unik</strong>,{" "}
          <strong>{dataset.meta.totalStores} outlet</strong> (6 Modern Trade & 8 General Trade), dan{" "}
          <strong>{dataset.meta.totalSkus} SKU</strong> dengan total omzet{" "}
          <strong>{rp(dataset.meta.totalRevenue)}</strong>.
        </p>

        <div className="rounded-xl border border-[#bfdbfe] bg-[#eff6ff] p-4 text-sm text-[#1e3a8a] space-y-1.5">
          <div>
            <strong>Aturan Skor RFM (Snapshot {dataset.meta.snapshotDate}):</strong>
          </div>
          <p className="text-xs text-[#1e3a8a]">
            Menggunakan kuartil 1–4 dengan urutan terbalik: <strong>Skor 1 = Terbaik</strong> (Recency paling
            baru, Frequency baris paling tinggi, Monetary AOV tertinggi) dan <strong>Skor 4 = Terburuk</strong>.
          </p>
        </div>

        <div className="rounded-xl border border-[#fde68a] bg-[#fffbeb] p-4 text-xs text-[#92400e] flex items-start gap-2.5">
          <ShieldCheck size={18} className="shrink-0 mt-0.5" />
          <div>
            <strong>Batasan Simulasi:</strong> NAYAKA adalah lapisan analitik di atas POS. Tidak ada koneksi
            langsung ke kasir, tidak ada pengiriman kampanye WhatsApp/email otomatis, dan metrik{" "}
            <em>Tidak Kembali &gt;90 Hari</em> (6,7%) serta <em>Estimasi CLV</em> bersifat deskriptif/proxy
            akademik, bukan model prediksi AI.
          </div>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--canvas)] p-4 text-xs text-[var(--gray)]">
          Filter outlet pada Ringkasan hanya berlaku untuk tren pendapatan dan peringkat omzet outlet.
          KPI pelanggan, segmentasi, dan cohort tetap menggunakan seluruh pelanggan karena satu pelanggan
          dapat bertransaksi di beberapa outlet; rincian pelanggan karena itu tidak mengasumsikan satu outlet
          utama. Unggah CSV pada mockup hanya divalidasi lokal dan belum mengubah dataset dashboard.
        </div>

        <div>
          <a className="btn" href="#demo/3">
            Buka Simulasi Data & Impor CSV
          </a>
        </div>
      </article>
    </div>
  );
}
