import rawData from "./nayakaData.json";
import type { CustomerRecord, NayakaDataset, SegmentDefinition, StoreType } from "@/types";

export const dataset = rawData as NayakaDataset;
export const customers = dataset.customers;
export const stores = dataset.stores;
export const products = dataset.products;
export const storeTypes: StoreType[] = ["Modern Trade", "General Trade"];
export const months = "Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des".split(" ");

export const segmentDefinitions: SegmentDefinition[] = [
  {
    id: 0,
    name: "Champions",
    ruleLabel: "R: 1–2, F: 1–2, M: 1–2",
    badgeClass: "emerald",
    color: "#059669",
    description: "Baru saja berbelanja, sangat sering berkunjung, dengan nilai belanja tertinggi.",
    action: "Berikan akses awal produk baru, bundling premium, dan program VIP eksklusif.",
  },
  {
    id: 1,
    name: "Loyal",
    ruleLabel: "R: 1–2, F: 1–2, M: 3–4",
    badgeClass: "iris",
    color: "#6544e8",
    description: "Sering kembali dan konsisten berbelanja dengan nilai transaksi menengah.",
    action: "Tawarkan program referral, bonus poin loyalitas, dan upsell ukuran kemasan.",
  },
  {
    id: 2,
    name: "Potential Loyalist",
    ruleLabel: "R: 1–2, F: 3–4",
    badgeClass: "sky",
    color: "#2563eb",
    description: "Baru berbelanja belakangan ini namun frekuensi kunjungan masih rendah.",
    action: "Berikan insentif voucher pembelian ke-2 atau edukasi varian produk pelengkap.",
  },
  {
    id: 3,
    name: "At Risk",
    ruleLabel: "R: 3, F: 1–2",
    badgeClass: "amber",
    color: "#d97706",
    description: "Dulu rutin berbelanja, tetapi mulai jarang kembali dalam beberapa bulan terakhir.",
    action: "Tawarkan voucher berbatas waktu untuk SKU favorit melalui kanal WhatsApp/CRM.",
  },
  {
    id: 4,
    name: "Hibernating",
    ruleLabel: "R: 3–4, F: 3–4 (non-Lost)",
    badgeClass: "crimson",
    color: "#dc2626",
    description: "Lama tidak berkunjung dan frekuensi rendah, namun menyumbang 28,0% pendapatan.",
    action: "Kirim penawaran bundling SKU populer melalui kanal WhatsApp/CRM untuk memicu kunjungan ulang.",
  },
  {
    id: 5,
    name: "Lost",
    ruleLabel: "R: 4, F: 4",
    badgeClass: "slate",
    color: "#64748b",
    description: "Paling lama tidak bertransaksi dengan frekuensi dan nilai belanja paling rendah.",
    action: "Uji kampanye win-back berbiaya rendah pada sampel kecil atau keluarkan dari iklan berbayar.",
  },
];

export const fmt = (x: number): string => Math.round(x).toLocaleString("id-ID");
export const rp = (x: number): string => "Rp" + fmt(x);
export const pct = (x: number): string => x.toFixed(1).replace(".", ",") + "%";

export const sumSpend = (rows: CustomerRecord[]): number =>
  rows.reduce((acc, row) => acc + row.spend, 0);

export const sumFreq = (rows: CustomerRecord[]): number =>
  rows.reduce((acc, row) => acc + row.freq, 0);

export function getSegmentStats(rows: CustomerRecord[], segmentId: number) {
  const list = rows.filter((r) => r.s === segmentId);
  const totalCustomers = rows.length || 1;
  const totalRevenue = sumSpend(rows) || 1;
  const segRevenue = sumSpend(list);
  return {
    list,
    count: list.length,
    revenue: segRevenue,
    customerShare: pct((list.length * 100) / totalCustomers),
    revenueShare: pct((segRevenue * 100) / totalRevenue),
  };
}

export function estimateClvProxy(rows: CustomerRecord[]): number {
  if (!rows.length) return 0;
  // CLV = AOV × Frekuensi Tahunan × 25% (Margin) × 2 Tahun (Horizon) = Monetary × 0.5
  return (sumSpend(rows) / rows.length) * 0.5;
}
