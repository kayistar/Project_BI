import { useEffect, useState } from "react";
import { ArrowLeft, Download, Search } from "lucide-react";
import { rp, segmentDefinitions } from "@/data/segments";
import type { CustomerRecord } from "@/types";

const tableFields = [
  "CustomerID",
  "Terakhir Transaksi",
  "Frekuensi Baris",
  "Total Belanja",
  "Skor RFM",
];

export function SegmentDetailPage({
  rows,
  segmentIndex,
}: {
  rows: CustomerRecord[];
  segmentIndex: number;
}) {
  const [query, setQuery] = useState("");
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  const seg = segmentDefinitions[segmentIndex] ?? segmentDefinitions[0];
  const segmentCustomers = rows.filter((r) => r.s === seg.id);
  useEffect(() => {
    setQuery("");
    setSelectedKeys([]);
  }, [segmentIndex]);

  const visibleList = segmentCustomers.filter(
    (r) => r.key.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const chosen = segmentCustomers.filter((r) => selectedKeys.includes(r.key));

  function exportCsv() {
    const escapeCsv = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`;
    const csvRows = [
      tableFields,
      ...chosen.map((c) => [c.key, c.date, c.freq, c.spend, c.score]),
    ]
      .map((line) => line.map(escapeCsv).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF", csvRows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `NAYAKA-${seg.name.replace(/\s+/g, "-")}-simulasi.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="space-y-4 pb-16">
      <a href="#demo/1" className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--cobalt)] no-underline">
        <ArrowLeft size={16} />
        Kembali ke Semua Segmen
      </a>

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="mb-1">Segmen {seg.name}</h2>
          <p className="text-sm">{seg.description}</p>
        </div>
        <span className="text-xs font-bold text-[var(--gray)]">
          Menampilkan {visibleList.length} dari {segmentCustomers.length} pelanggan
        </span>
      </div>

      <div className="rounded-xl border border-[#fde68a] bg-[#fffbeb] p-4 text-sm text-[#92400e]">
        <div className="inline-block rounded bg-[#fef3c7] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide mb-1.5 border border-[#fcd34d]">
          Saran Analitik — Eksekusi Manual
        </div>
        <div className="font-medium">{seg.action}</div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="control flex-1 min-w-[200px] max-w-xs">
          <Search size={15} className="text-[var(--gray)]" />
          <input
            type="text"
            placeholder="Cari CustomerID (mis. CUST-0142)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent outline-none text-sm"
          />
        </label>

        <button type="button" className="btn" disabled={chosen.length === 0} onClick={exportCsv}>
          <Download size={15} />
          Ekspor CSV Terpilih (Simulasi)
        </button>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th className="w-10">
                <input
                  type="checkbox"
                  aria-label="Pilih semua pelanggan di tabel"
                  checked={visibleList.length > 0 && visibleList.every((customer) => selectedKeys.includes(customer.key))}
                  onChange={(e) =>
                    setSelectedKeys((previous) => {
                      const visibleKeys = new Set(visibleList.map((customer) => customer.key));
                      return e.target.checked
                        ? [...new Set([...previous, ...visibleKeys])]
                        : previous.filter((key) => !visibleKeys.has(key));
                    })
                  }
                />
              </th>
              {tableFields.map((f) => (
                <th key={f}>{f}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleList.map((c) => (
              <tr key={c.key}>
                <td>
                  <input
                    type="checkbox"
                    aria-label={`Pilih ${c.key}`}
                    checked={selectedKeys.includes(c.key)}
                    onChange={(e) =>
                      setSelectedKeys((prev) =>
                        e.target.checked ? [...prev, c.key] : prev.filter((k) => k !== c.key),
                      )
                    }
                  />
                </td>
                <td className="font-bold text-[var(--ink)]">{c.key}</td>
                <td>{c.date}</td>
                <td>{c.freq} baris</td>
                <td className="font-semibold">{rp(c.spend)}</td>
                <td>
                  <span className="inline-block rounded bg-[#f3f4f6] px-2 py-0.5 font-mono text-xs font-bold">
                    {c.score}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visibleList.length === 0 && (
          <p className="p-6 text-center text-sm">Tidak ada pelanggan yang cocok dengan filter.</p>
        )}
      </div>

      {chosen.length > 0 && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--midnight)] px-4 py-3 text-white shadow-2xl">
          <span className="text-sm font-bold">{chosen.length} pelanggan terpilih</span>
          <button type="button" className="btn" onClick={exportCsv}>
            <Download size={14} />
            Ekspor CSV
          </button>
          <button
            type="button"
            onClick={() => setSelectedKeys([])}
            className="text-xs font-semibold text-[#d1d5db] hover:text-white px-2 py-1"
          >
            Batal
          </button>
        </div>
      )}
    </div>
  );
}
