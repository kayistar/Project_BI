import { useEffect, useState } from "react";
import {
  CalendarDays,
  ChartNoAxesCombined,
  ChartPie,
  ChevronDown,
  CloudUpload,
  Database,
  Home,
  LayoutDashboard,
  Menu,
  Settings,
  Store,
  Users,
  X,
} from "lucide-react";
import { Brand } from "@/components/Brand";
import { customers, dataset, stores } from "@/data/segments";
import { OverviewPage } from "@/pages/OverviewPage";
import { SegmentsPage } from "@/pages/SegmentsPage";
import { SegmentDetailPage } from "@/pages/SegmentDetailPage";
import { CohortClvPage } from "@/pages/CohortClvPage";
import { ImporterPage } from "@/pages/ImporterPage";
import { SettingsPage } from "@/pages/SettingsPage";
const navItems = [
  { label: "Ringkasan", icon: LayoutDashboard },
  { label: "Segmen Pelanggan", icon: Users },
  { label: "Cohort & CLV", icon: ChartPie },
  { label: "Data & Impor", icon: Database },
  { label: "Pengaturan", icon: Settings },
];

interface WorkspaceShellProps {
  preview?: boolean;
  route?: string;
}

export function WorkspaceShell({ preview = false, route = "demo" }: WorkspaceShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedStore, setSelectedStore] = useState("");
  const [importNotice, setImportNotice] = useState(false);

  const detailIndex = route.startsWith("segmen-") ? Number(route.slice(7)) : -1;
  const pageIndex = detailIndex >= 0 ? 1 : Number(route.split("/")[1] || 0);

  useEffect(() => {
    setMenuOpen(false);
    if (pageIndex !== 0) setImportNotice(false);
  }, [route, pageIndex]);

  return (
    <div
      className={"workspace " + (preview ? "preview" : "full")}
      onKeyDown={(e) => e.key === "Escape" && setMenuOpen(false)}
    >
      {menuOpen && (
        <button
          type="button"
          aria-label="Tutup menu navigasi"
          className="scrim"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {!preview && (
        <aside className={"sidebar" + (menuOpen ? " open" : "")} aria-label="Navigasi utama">
          <Brand inverted />
          <div className="sidebar-label">MENU UTAMA</div>
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={`#demo/${idx}`}
                className={"nav-item" + (pageIndex === idx ? " active" : "")}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </a>
            );
          })}

          <div className="dataset-card">
            <div className="flex items-center gap-2 font-bold">
              <Database size={15} className="text-[#a78bfa]" />
              <span>Simulasi FMCG 2022</span>
            </div>
            <p>Snapshot: 1 Jan 2023 · {dataset.meta.totalCustomers} pel</p>
            <a href="#demo/3">
              <CloudUpload size={14} />
              Ganti / Impor CSV
            </a>
          </div>

          <a href="#beranda" className="nav-item mt-2">
            <Home size={16} />
            <span>Kembali ke Beranda</span>
          </a>
        </aside>
      )}

      <main className="min-w-0">
        <header className="topbar">
          {preview ? (
            <div className="flex items-center gap-2.5 font-extrabold text-[var(--ink)]">
              <ChartNoAxesCombined size={20} className="text-[var(--cobalt)]" />
              <span>Ringkasan Bisnis</span>
              <span className="rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400e]">
                Data Demo FMCG 2022
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Buka menu navigasi"
                aria-expanded={menuOpen}
                className="hamb-btn"
                onClick={() => setMenuOpen(true)}
              >
                <Menu size={18} />
              </button>
              <div className="flex items-center gap-2 text-sm text-[var(--gray)]">
                <LayoutDashboard size={16} className="text-[var(--cobalt)]" />
                <span>Workspace</span>
                <span>/</span>
                <strong className="text-[var(--ink)]">{navItems[pageIndex]?.label ?? "Ringkasan"}</strong>
              </div>
            </div>
          )}

          {(preview || pageIndex === 0) && (
            <div className="filters-bar" aria-label="Filter visualisasi outlet">
              <label className="control">
                <CalendarDays size={15} className="text-[var(--gray)]" />
                <select aria-label="Periode dataset" defaultValue="2022" disabled>
                  <option value="2022">Jan–Des 2022</option>
                </select>
                <ChevronDown size={14} className="text-[var(--gray)]" />
              </label>

              <label className="control">
                <Store size={15} className="text-[var(--gray)]" />
                <select
                  aria-label="Filter visualisasi berdasarkan outlet"
                  value={selectedStore}
                  onChange={(e) => setSelectedStore(e.target.value)}
                >
                  <option value="">Semua Outlet ({stores.length})</option>
                  {stores.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.id} · {s.name}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} className="text-[var(--gray)]" />
              </label>
              <span className="filter-scope">Filter hanya untuk tren &amp; peringkat outlet</span>
            </div>
          )}
        </header>

        <div className="content-area">
          {importNotice && (
            <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-[#a7f3d0] bg-[#ecfdf5] px-4 py-3 text-sm font-medium text-[#065f46]">
              <span>
                File CSV diperiksa secara lokal. Workspace tetap memakai data simulasi FMCG 2022; impor belum mengubah dashboard.
              </span>
              <button
                type="button"
                aria-label="Tutup notifikasi"
                onClick={() => setImportNotice(false)}
                className="rounded p-1 hover:bg-[#d1fae5]"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {!preview && detailIndex < 0 && (
            <div className="page-heading">
              <h1>{pageIndex === 0 ? "Ringkasan Bisnis" : navItems[pageIndex]?.label}</h1>
              {pageIndex === 0 && (
                <p>KPI dan segmentasi mencakup seluruh pelanggan. Filter outlet hanya memengaruhi visual penjualan per outlet.</p>
              )}
            </div>
          )}

          {detailIndex >= 0 ? (
            <SegmentDetailPage rows={customers} segmentIndex={detailIndex} />
          ) : pageIndex === 0 ? (
            <OverviewPage
              rows={customers}
              selectedStore={selectedStore}
            />
          ) : pageIndex === 1 ? (
            <SegmentsPage rows={customers} />
          ) : pageIndex === 2 ? (
            <CohortClvPage rows={customers} />
          ) : pageIndex === 3 ? (
            <ImporterPage
              onApply={() => {
                setSelectedStore("");
                setImportNotice(true);
                location.hash = "demo";
              }}
            />
          ) : (
            <SettingsPage />
          )}
        </div>
      </main>
    </div>
  );
}
