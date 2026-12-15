import { dataset, estimateClvProxy, fmt, getSegmentStats, months, rp, segmentDefinitions } from "@/data/segments";
import type { CustomerRecord } from "@/types";

export function CohortClvPage({ rows }: { rows: CustomerRecord[] }) {
  const avgClv = estimateClvProxy(rows);

  return (
    <div className="space-y-6">
      <article className="card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3>Estimasi CLV Rata-rata · {rp(avgClv)}</h3>
            <small>Dihitung dari {fmt(rows.length)} pelanggan pada filter aktif</small>
          </div>
          <span className="inline-flex items-center rounded-full border border-[#fde68a] bg-[#fef3c7] px-3 py-1 text-xs font-bold text-[#92400e]">
            Estimasi Proxy — Bukan Prediksi Tervalidasi
          </span>
        </div>

        <div className="rounded-xl border border-[#bfdbfe] bg-[#eff6ff] px-4 py-3 text-xs sm:text-sm font-semibold text-[#1e3a8a] mb-4">
          Rumus Transparan: Estimasi CLV = AOV × Frekuensi Tahunan × 25% (Asumsi Margin) × 2 Tahun (Horizon)
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {segmentDefinitions.map((seg) => {
            const st = getSegmentStats(rows, seg.id);
            const clv = estimateClvProxy(st.list);
            return (
              <div
                key={seg.id}
                className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--canvas)] px-4 py-3"
              >
                <div>
                  <div className="text-xs font-bold text-[var(--gray)]">{seg.name}</div>
                  <div className="text-base font-extrabold text-[var(--ink)] mt-0.5">
                    {st.count > 0 ? rp(clv) : "—"}
                  </div>
                </div>
                <span className="text-xs font-semibold text-[var(--gray)]">{st.count} pel</span>
              </div>
            );
          })}
        </div>
      </article>

      <article className="card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3>Matriks Cohort Retensi Pelanggan (2022)</h3>
            <small>Persentase pelanggan yang kembali bertransaksi pada bulan ke-M sejak transaksi pertama</small>
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--gray)]">
            <span>0%</span>
            <span className="w-4 h-3 rounded bg-[#eff6ff] border border-[var(--line)]" />
            <span className="w-4 h-3 rounded bg-[#93c5fd]" />
            <span className="w-4 h-3 rounded bg-[#3b82f6]" />
            <span className="w-4 h-3 rounded bg-[#1d4ed8]" />
            <span>100%</span>
          </div>
        </div>

        <div className="table-scroll">
          <table className="data-table text-center">
            <thead>
              <tr>
                <th className="text-left">Ukuran Cohort (N)</th>
                <th className="text-left">Bulan Akuisisi</th>
                {months.map((_, idx) => (
                  <th key={idx}>M{idx}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dataset.cohort.map((row) => (
                <tr key={row.month}>
                  <td className="text-left font-bold text-[var(--ink)]">{row.n}</td>
                  <td className="text-left font-semibold">{months[row.month - 1]} 2022</td>
                  {row.rates.map((rate, idx) => {
                    if (rate === null) {
                      return (
                        <td key={idx} className="text-[#9ca3af]">
                          —
                        </td>
                      );
                    }
                    const intensity = Math.max(0.08, Math.min(1, rate / 100));
                    const isDark = rate >= 58;
                    return (
                      <td
                        key={idx}
                        style={{
                          backgroundColor: `rgba(37, 99, 235, ${intensity.toFixed(2)})`,
                          color: isDark ? "#ffffff" : "#111827",
                          fontWeight: idx === 0 ? 800 : 600,
                        }}
                      >
                        {rate.toFixed(0)}%
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  );
}
