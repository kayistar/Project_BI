import {
  ArrowRight,
  Clock3,
  Moon,
  ShoppingBag,
  TriangleAlert,
  UserRoundMinus,
  Users,
  Wallet,
} from "lucide-react";
import { InfoTip } from "@/components/InfoTip";
import { TrendChart } from "@/components/TrendChart";
import {
  fmt,
  getSegmentStats,
  pct,
  rp,
  segmentDefinitions,
  stores,
  sumFreq,
  sumSpend,
} from "@/data/segments";
import type { CustomerRecord } from "@/types";

interface OverviewPageProps {
  rows: CustomerRecord[];
  selectedStore: string;
}

export function OverviewPage({ rows, selectedStore }: OverviewPageProps) {
  const totalRevenue = sumSpend(rows);
  const totalLines = sumFreq(rows);
  const totalCustomers = rows.length;
  const aov = totalLines > 0 ? totalRevenue / totalLines : 0;
  const inactive90d = rows.filter((r) => r.recency > 90).length;
  const inactivePct = totalCustomers > 0 ? (inactive90d * 100) / totalCustomers : 0;
  const activeStoresCount = stores.length;

  const outletRevenueRanking = stores
    .filter((s) => !selectedStore || s.id === selectedStore)
    .sort((a, b) => b.revenue - a.revenue);

  const kpis = [
    {
      label: "Total Pendapatan",
      value: rp(totalRevenue),
      sub: `dari ${fmt(totalLines)} baris data transaksi`,
      icon: Wallet,
      color: "var(--cobalt)",
      bg: "#eff6ff",
    },
    {
      label: "Pelanggan Unik",
      value: fmt(totalCustomers),
      sub: `dalam data lintas ${activeStoresCount} outlet`,
      icon: Users,
      color: "var(--emerald)",
      bg: "#ecfdf5",
    },
    {
      label: "Rata-rata Nilai per Baris",
      value: rp(aov),
      sub: "Rata-rata nilai per baris data",
      icon: ShoppingBag,
      color: "var(--iris)",
      bg: "#f5f3ff",
      tip: "Nilai rata-rata per baris = total pendapatan ÷ jumlah baris data transaksi. Bukan rata-rata per struk.",
    },
    {
      label: "Tidak Kembali >90 Hari",
      value: `${fmt(inactive90d)} Pel (${pct(inactivePct)})`,
      sub: "Metrik historis per 1 Jan 2023",
      icon: UserRoundMinus,
      color: "var(--amber)",
      bg: "#fffbeb",
      tip: "Metrik deskriptif historis (last purchase < 90 hari sebelum 1 Jan 2023), bukan prediksi AI.",
    },
  ];

  const hibernating = getSegmentStats(rows, 4);
  const atRisk = getSegmentStats(rows, 3);

  return (
    <div className="space-y-5">
      {/* Row 1: 4 Main KPI Cards */}
      <div className="kpis">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <article key={k.label} className="card kpi-card">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--gray)]">
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: k.bg, color: k.color }}
                  >
                    <Icon size={15} />
                  </span>
                  <span>{k.label}</span>
                </div>
                {k.tip && <InfoTip text={k.tip} />}
              </div>
              <strong>{k.value}</strong>
              <small>{k.sub}</small>
            </article>
          );
        })}
      </div>

      {/* Row 2: Trend and customer segments needing attention */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <TrendChart selectedStore={selectedStore} />
        </div>

        <article className="card lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <TriangleAlert size={18} className="text-[var(--crimson)]" />
              <h3>Segmen untuk Ditinjau</h3>
            </div>
            <p className="text-xs mb-4">
              Segmen yang perlu ditinjau berdasarkan pola belanja historis dan kontribusi pendapatan.
            </p>

            <div className="space-y-3">
              <a
                href="#segmen-4"
                className="flex items-center justify-between gap-3 rounded-xl border border-[#fecaca] bg-[#fef2f2] p-3.5 hover:border-[#dc2626] no-underline"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 rounded-lg bg-[#fee2e2] p-2 text-[var(--crimson)]">
                    <Moon size={16} />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--ink)] text-sm">
                      Hibernating · {hibernating.count} pel ({hibernating.customerShare})
                    </div>
                    <div className="text-xs text-[#991b1b]">
                      Menyumbang {hibernating.revenueShare} pendapatan ({rp(hibernating.revenue)})
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--crimson)] whitespace-nowrap">
                  Tinjau & Reaktivasi <ArrowRight size={13} />
                </span>
              </a>

              <a
                href="#segmen-3"
                className="flex items-center justify-between gap-3 rounded-xl border border-[#fde68a] bg-[#fffbeb] p-3.5 hover:border-[#d97706] no-underline"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 rounded-lg bg-[#fef3c7] p-2 text-[var(--amber)]">
                    <Clock3 size={16} />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--ink)] text-sm">
                      At Risk · {atRisk.count} pel ({atRisk.customerShare})
                    </div>
                    <div className="text-xs text-[#92400e]">
                      Menyumbang {atRisk.revenueShare} pendapatan ({rp(atRisk.revenue)})
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#b45309] whitespace-nowrap">
                  Lihat Rincian <ArrowRight size={13} />
                </span>
              </a>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[var(--line)] text-xs text-[var(--gray)]">
            Sorotan: {hibernating.customerShare} pelanggan masuk segmen Hibernating dan menyerap{" "}
            {hibernating.revenueShare} total omzet.
          </div>
        </article>
      </div>

      {/* Row 3: Segment mix and actual outlet revenue */}
      <div className="grid lg:grid-cols-12 gap-5">
        <article className="card lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3>Distribusi 6 Segmen RFM</h3>
            <div className="flex items-center gap-3 text-xs text-[var(--gray)]">
              <span className="inline-flex items-center gap-1.5">
                <i className="w-2.5 h-2.5 rounded-sm bg-[var(--cobalt)] inline-block" /> % Pelanggan
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="w-2.5 h-2.5 rounded-sm bg-[var(--plum)] inline-block" /> % Pendapatan
              </span>
            </div>
          </div>

          <div className="space-y-3.5">
            {segmentDefinitions.map((seg) => {
              const st = getSegmentStats(rows, seg.id);
              const custNum = rows.length ? (st.count * 100) / rows.length : 0;
              const revNum = totalRevenue ? (st.revenue * 100) / totalRevenue : 0;
              return (
                <a
                  key={seg.id}
                  href={`#segmen-${seg.id}`}
                  className="block group no-underline"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-[var(--ink)] group-hover:text-[var(--cobalt)]">
                      {seg.name} ({st.count})
                    </span>
                    <span className="text-[var(--gray)]">
                      {st.customerShare} pel · {st.revenueShare} rev
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-2 w-full rounded-full bg-[#f3f4f6] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[var(--cobalt)]"
                        style={{ width: `${Math.min(100, custNum)}%` }}
                      />
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#f3f4f6] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[var(--plum)]"
                        style={{ width: `${Math.min(100, revNum)}%` }}
                      />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </article>

        <article className="card lg:col-span-6 space-y-5">
          <div>
            <h3 className="mb-1">Pendapatan per Kanal</h3>
            <p className="text-xs mb-3">Omzet aktual dari agregat outlet; pelanggan dapat bertransaksi di lebih dari satu outlet.</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {["Modern Trade", "General Trade"].map((t) => {
                const channelStores = stores.filter((s) => s.type === t);
                const rev = channelStores.reduce((sum, s) => sum + s.revenue, 0);
                const lines = channelStores.reduce((sum, s) => sum + s.lines, 0);
                return (
                  <div key={t} className="rounded-xl border border-[var(--line)] bg-[var(--canvas)] p-3.5">
                    <div className="text-xs font-bold text-[var(--gray)]">{t} ({channelStores.length} outlet)</div>
                    <div className="text-lg font-extrabold text-[var(--ink)] mt-1">{rp(rev)}</div>
                    <div className="text-xs text-[var(--gray)] mt-0.5">{fmt(lines)} baris transaksi</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[var(--ink)] mb-2.5">
              {selectedStore ? "Pendapatan Outlet Terpilih" : "5 Outlet dengan Pendapatan Tertinggi"}
            </h4>
            <div className="space-y-2.5">
              {outletRevenueRanking.slice(0, 5).map((o) => (
                <div key={o.id} className="flex items-center gap-3 text-xs">
                  <span className="w-36 truncate font-semibold text-[var(--ink)]" title={`${o.id} ${o.name}`}>
                    {o.id} · {o.name}
                  </span>
                  <div
                    className="flex-1 h-2.5 rounded-full bg-[#f3f4f6] overflow-hidden"
                    aria-label={`${rp(o.revenue)} pendapatan`}
                  >
                    <div
                      className="h-full rounded-full bg-[var(--cobalt)]"
                      style={{
                        width: `${Math.min(100, (o.revenue * 100) / Math.max(...stores.map((s) => s.revenue)))}%`,
                      }}
                    />
                  </div>
                  <span className="min-w-[92px] text-right font-bold text-[var(--ink)]">{rp(o.revenue)}</span>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
