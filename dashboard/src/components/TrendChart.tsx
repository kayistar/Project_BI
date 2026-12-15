import { useState } from "react";
import { dataset, fmt, months, rp, stores } from "@/data/segments";
import type { MonthlyMetric } from "@/types";

interface TrendChartProps {
  selectedStore: string;
}

export function TrendChart({ selectedStore }: TrendChartProps) {
  const [mode, setMode] = useState<"rev" | "cust">("rev");
  const [hoverIdx, setHoverIdx] = useState<number>(-1);

  const series: MonthlyMetric[] = (() => {
    if (selectedStore && dataset.monthlyByStore[selectedStore]) {
      return dataset.monthlyByStore[selectedStore];
    }
    return dataset.monthlyAll;
  })();

  const values = series.map((d) => (mode === "rev" ? d.rev : d.cust));
  const rawMax = Math.max(...values, 1);
  const maxVal = mode === "rev" ? Math.ceil((rawMax * 1.15) / 1000000) * 1000000 : Math.ceil(rawMax * 1.15);

  const points = values
    .map((val, i) => {
      const x = (i * 484) / 11;
      const y = 160 - (val / maxVal) * 145;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <article className="card">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3>Tren {mode === "rev" ? "Pendapatan Bulanan" : "Pelanggan Unik Bulanan"}</h3>
          <small>
            Jan – Des 2022 · {selectedStore ? stores.find((s) => s.id === selectedStore)?.name : "Semua outlet"} · Data simulasi
          </small>
        </div>
        <div
          className="inline-flex rounded-lg border border-[var(--line)] bg-[var(--canvas)] p-1"
          role="group"
          aria-label="Mode grafik tren"
        >
          <button
            type="button"
            onClick={() => setMode("rev")}
            aria-pressed={mode === "rev"}
            className={`px-3 py-1.5 rounded-md text-xs font-bold ${
              mode === "rev"
                ? "bg-[var(--cobalt)] text-white shadow-sm"
                : "text-[var(--gray)] hover:text-[var(--ink)]"
            }`}
          >
            Pendapatan (Rp)
          </button>
          <button
            type="button"
            onClick={() => setMode("cust")}
            aria-pressed={mode === "cust"}
            className={`px-3 py-1.5 rounded-md text-xs font-bold ${
              mode === "cust"
                ? "bg-[var(--cobalt)] text-white shadow-sm"
                : "text-[var(--gray)] hover:text-[var(--ink)]"
            }`}
          >
            Pelanggan Unik
          </button>
        </div>
      </div>

      <div className="relative pl-14 pr-2 pt-3 pb-7">
        <div className="relative h-44">
          <svg viewBox="0 0 484 160" preserveAspectRatio="none" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="nayakaAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--cobalt)" stopOpacity="0.24" />
                <stop offset="100%" stopColor="var(--cobalt)" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            {[15, 51.25, 87.5, 123.75, 160].map((y) => (
              <line key={y} x1="0" y1={y} x2="484" y2={y} stroke="var(--line)" strokeDasharray="4 4" />
            ))}
            <polygon points={`0,160 ${points} 484,160`} fill="url(#nayakaAreaGrad)" />
            <polyline
              points={points}
              fill="none"
              stroke="var(--cobalt)"
              strokeWidth="2.8"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>

          {[4, 3, 2, 1, 0].map((step) => (
            <span
              key={step}
              className="absolute -left-14 text-[11px] text-[var(--gray)] -translate-y-1/2"
              style={{ bottom: `${(step / 4) * 90}%` }}
            >
              {mode === "rev"
                ? `Rp${((maxVal * step) / 4000000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`
                : fmt((maxVal * step) / 4)}
            </span>
          ))}

          {values.map((val, i) => {
            const leftPct = (i * 100) / 11;
            const bottomPct = (val / maxVal) * 90.6;
            return (
              <button
                key={months[i]}
                type="button"
                aria-label={`${months[i]}: ${mode === "rev" ? rp(val) : `${fmt(val)} pelanggan`}`}
                onMouseEnter={() => setHoverIdx(i)}
                onMouseLeave={() => setHoverIdx(-1)}
                onFocus={() => setHoverIdx(i)}
                onBlur={() => setHoverIdx(-1)}
                onClick={() => setHoverIdx(i)}
                style={{ left: `${leftPct}%`, bottom: `${bottomPct}%` }}
                className="absolute -translate-x-1/2 translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-[var(--cobalt)] hover:scale-125 focus-visible:scale-125"
              >
                {hoverIdx === i && (
                  <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[var(--midnight)] px-2.5 py-1 text-[11px] font-bold text-white shadow-lg z-20">
                    {months[i]} · {mode === "rev" ? rp(val) : `${fmt(val)} pel`}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex justify-between mt-2 text-[11px] font-medium text-[var(--gray)]">
          {months.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
