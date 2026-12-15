import { useEffect, useState } from "react";
import {
  CheckCircle2,
  CloudUpload,
  FileDown,
  FileOutput,
  FlaskConical,
  Lightbulb,
  Menu,
  Play,
  ScanLine,
  Sparkles,
  TriangleAlert,
  X,
} from "lucide-react";
import { Brand, DemoButton } from "@/components/Brand";
import { WorkspaceShell } from "@/components/WorkspaceShell";

const steps = [
  { icon: FileDown, title: "1. Ekspor dari POS", desc: "Unduh laporan transaksi CSV dari kasir cabang Anda." },
  { icon: CloudUpload, title: "2. Unggah & Petakan CSV", desc: "Cocokkan kolom CustomerID, tanggal, omzet, dan StoreID." },
  { icon: ScanLine, title: "3. Tinjau Insight RFM & Outlet", desc: "Pahami segmen pelanggan dan bandingkan pendapatan antar-outlet." },
  { icon: FileOutput, title: "4. Ekspor Segmen untuk Aktivasi", desc: "Unduh daftar ID pelanggan untuk ditinjau dan diaktifkan manual melalui kanal bisnis." },
];

const plans = [
  { name: "Starter", price: "Rp499.000", unit: "/bulan", limit: "Hingga 5 outlet", popular: false },
  { name: "Growth", price: "Rp999.000", unit: "/bulan", limit: "Hingga 20 outlet", popular: true },
  { name: "Scale", price: "Rp1.999.000", unit: "/bulan", limit: "Hingga 50 outlet", popular: false },
  { name: "Enterprise", price: "Konsultasi harga", unit: "", limit: ">50 outlet", popular: false },
];

export function LandingPage() {
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.documentElement.classList.add("reveal-ready");
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  return (
    <div id="beranda">
      <div className="skyline">
        <header>
          <nav className="wrap landing-nav" onKeyDown={(e) => e.key === "Escape" && setNavOpen(false)}>
            <Brand />
            <div className={"nav-links" + (navOpen ? " expanded" : "")} onClick={() => setNavOpen(false)}>
              <a href="#beranda">Beranda</a>
              <a href="#masalah-solusi">Masalah & Solusi</a>
              <a href="#cara-kerja">Cara Kerja</a>
              <a href="#paket-harga">Paket Harga</a>
            </div>
            <div className="flex items-center gap-2">
              <DemoButton small />
              <button
                type="button"
                className="hamb-btn"
                aria-label="Menu navigasi"
                aria-expanded={navOpen}
                onClick={() => setNavOpen((prev) => !prev)}
              >
                {navOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </header>

        <section className="hero-intro" data-reveal>
          <span className="hero-pill">
            <Sparkles size={14} /> Analitik Retensi Pelanggan Ritel Multi-Cabang
          </span>
          <h1>
            NAYAKA — Lead Your Business <span>Forward.</span>
          </h1>
          <p>
            Ubah ekspor data transaksi POS dari seluruh cabang menjadi peta retensi pelanggan berbasis
            RFM & estimasi CLV—tanpa mengganti sistem kasir Anda.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <DemoButton />
            <a className="btn btn-outline" href="#cara-kerja">
              <Play size={15} />
              Pelajari Cara Kerja
            </a>
          </div>
        </section>

        <div className="wrap">
          <div className="browser-frame" data-reveal>
            <WorkspaceShell preview />
          </div>
        </div>
      </div>

      <div className="wrap py-12 space-y-14">
        <div className="flex items-center justify-center gap-2 rounded-xl border border-[#fde68a] bg-[#fef3c7] px-4 py-3 text-xs font-medium text-[#92400e]">
          <FlaskConical size={16} />
          <span>
            Mode Simulasi: Seluruh data yang ditampilkan bersumber dari Data Simulasi FMCG 2022 (5.020 baris transaksi, 447 pelanggan) — bukan data riil dan tidak terhubung ke POS langsung.
          </span>
        </div>

        <section id="masalah-solusi" className="grid md:grid-cols-2 gap-5" data-reveal>
          <article className="card">
            <div className="flex items-center gap-2.5 text-[var(--amber)] font-bold mb-3">
              <TriangleAlert size={20} />
              <span>Masalah Operasional Ritel</span>
            </div>
            <h2 className="text-xl mb-2">Omzet total naik, tapi pelanggan lama diam-diam menghilang?</h2>
            <p className="text-sm leading-relaxed">
              Laporan transaksi saja belum tentu menunjukkan pelanggan bernilai tinggi yang mulai pasif. Pada dataset
              simulasi ini, 29,8% pelanggan masuk segmen Hibernating.
            </p>
          </article>

          <article className="card bg-[var(--plum)] text-white border-transparent">
            <div className="flex items-center gap-2.5 text-[#a78bfa] font-bold mb-3">
              <Lightbulb size={20} />
              <span>Solusi Lapisan Analitik NAYAKA</span>
            </div>
            <h2 className="text-xl mb-2 text-white">Pahami segmen pelanggan dan kinerja outlet dengan lebih jelas</h2>
            <p className="text-sm leading-relaxed text-[#e5e7eb]">
              NAYAKA menyatukan ekspor CSV POS menjadi enam segmen RFM, estimasi CLV proxy, dan rekomendasi taktis.
              Daftar pelanggan dapat ditinjau lalu diekspor untuk aktivasi manual melalui kanal bisnis yang sudah digunakan.
            </p>
          </article>
        </section>

        <section id="cara-kerja" data-reveal>
          <h2 className="text-center mb-6">Cara Kerja (4 Langkah Linear)</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <article key={s.title} className="card">
                  <div className="w-10 h-10 rounded-xl bg-[#eff6ff] text-[var(--cobalt)] flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <strong className="block text-[var(--ink)] mb-1.5">{s.title}</strong>
                  <p className="text-xs leading-relaxed">{s.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="paket-harga" data-reveal>
          <div className="text-center mb-6">
            <span className="inline-block rounded-full bg-[#e0e7ff] px-3 py-1 text-xs font-bold text-[var(--plum)] mb-2">
              Simulasi Paket Komersial (Hipotesis Validasi Konsep)
            </span>
            <h2>Paket Langganan NAYAKA</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plans.map((p) => (
              <article
                key={p.name}
                className={`card flex flex-col justify-between ${
                  p.popular ? "bg-[var(--plum)] text-white border-[var(--plum)] ring-2 ring-[var(--cobalt)]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <strong className={p.popular ? "text-white" : "text-[var(--ink)]"}>{p.name}</strong>
                    {p.popular && (
                      <span className="rounded-full bg-[var(--cobalt)] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Populer
                      </span>
                    )}
                  </div>
                  <div className="text-2xl font-extrabold my-3">
                    {p.price}
                    {p.unit && (
                      <span className={`text-xs font-medium ${p.popular ? "text-[#d1d5db]" : "text-[var(--gray)]"}`}>
                        {p.unit}
                      </span>
                    )}
                  </div>
                  <p className={`text-xs flex items-center gap-1.5 ${p.popular ? "text-[#e5e7eb]" : ""}`}>
                    <CheckCircle2 size={14} className={p.popular ? "text-[#34d399]" : "text-[var(--emerald)]"} />
                    {p.limit}
                  </p>
                </div>
                <a
                  href="#demo"
                  className={`mt-5 btn w-full ${p.popular ? "" : "btn-outline"}`}
                >
                  Coba Demo
                </a>
              </article>
            ))}
          </div>
          <p className="text-xs text-center mt-4 max-w-3xl mx-auto">
            Catatan kaki (Pendapatan Tambahan Opsional/Hipotesis): Layanan tambahan opsional meliputi onboarding
            dan pembersihan data khusus, integrasi POS khusus, serta pendampingan analitik tambahan (tidak wajib
            dibeli dan belum tersedia secara komersial).
          </p>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-8 pb-4">
          <Brand />
          <div className="flex items-center gap-4">
            <span className="text-xs text-[var(--gray)]">Proyek Bisnis Intelijen · NAYAKA SaaS Mockup</span>
            <DemoButton label="Buka Demo Interaktif" />
          </div>
        </footer>
      </div>
    </div>
  );
}
