import { ArrowRight, Info } from "lucide-react";
import { getSegmentStats, rp, segmentDefinitions } from "@/data/segments";
import type { CustomerRecord } from "@/types";

const badgeStyles: Record<string, string> = {
  emerald: "bg-[#ecfdf5] text-[#065f46] border-[#a7f3d0]",
  iris: "bg-[#f5f3ff] text-[#4c1d95] border-[#ddd6fe]",
  sky: "bg-[#eff6ff] text-[#1e40af] border-[#bfdbfe]",
  amber: "bg-[#fffbeb] text-[#92400e] border-[#fde68a]",
  crimson: "bg-[#fef2f2] text-[#991b1b] border-[#fecaca]",
  slate: "bg-[#f1f5f9] text-[#334155] border-[#cbd5e1]",
};

export function SegmentsPage({ rows }: { rows: CustomerRecord[] }) {
  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3 rounded-xl border border-[#bfdbfe] bg-[#eff6ff] p-4 text-sm text-[#1e3a8a]">
        <Info size={18} className="mt-0.5 shrink-0 text-[var(--cobalt)]" />
        <div>
          <strong>Panduan Skor RFM (Snapshot 1 Jan 2023):</strong> Menggunakan skala kuartil{" "}
          <strong>1–4</strong> di mana <strong>Skor 1 = Terbaik</strong> (paling baru belanja, paling
          sering, nilai tertinggi) dan <strong>Skor 4 = Terendah</strong>. Klik kartu segmen untuk melihat
          daftar pelanggan dan mengekspor CSV simulasi.
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
        {segmentDefinitions.map((seg) => {
          const stats = getSegmentStats(rows, seg.id);
          return (
            <a
              key={seg.id}
              href={`#segmen-${seg.id}`}
              aria-label={`Lihat pelanggan segmen ${seg.name} dan ekspor CSV`}
              className="card segment-card flex flex-col hover:border-[var(--cobalt)] hover:shadow-md transition-all no-underline group"
            >
              <div>
                <div className="segment-card-top">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                      badgeStyles[seg.badgeClass]
                    }`}
                  >
                    {seg.name}
                  </span>
                  <span className="segment-rule">{seg.ruleLabel}</span>
                </div>

                <div className="segment-stats">
                  <div className="segment-stat">
                    <span className="segment-stat-label">Pelanggan</span>
                    <strong>
                      {stats.count} <small>({stats.customerShare})</small>
                    </strong>
                  </div>
                  <div className="segment-stat">
                    <span className="segment-stat-label">Kontribusi omzet</span>
                    <strong>{stats.revenueShare}</strong>
                  </div>
                </div>
                <div className="segment-revenue">
                  <span>Total nilai belanja segmen</span>
                  <strong>{rp(stats.revenue)}</strong>
                </div>

                <p className="segment-description">{seg.description}</p>
              </div>

              <div className="segment-card-footer">
                <div className="segment-recommendation">
                  <strong>Rekomendasi:</strong> {seg.action}
                </div>
                <div className="segment-card-link">
                  Buka Rincian & Ekspor CSV <ArrowRight size={14} />
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
