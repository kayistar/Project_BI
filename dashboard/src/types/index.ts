export type StoreType = "Modern Trade" | "General Trade";

export interface CustomerRecord {
  key: string;
  s: number;
  store: string;
  storeName: string;
  storeType: StoreType;
  spend: number;
  freq: number;
  recency: number;
  score: string;
  date: string;
  firstMonth: number;
}

export interface StoreRecord {
  id: string;
  storeId: number;
  name: string;
  group: string;
  type: StoreType;
  revenue: number;
  lines: number;
  uniqueCust: number;
}

export interface ProductRecord {
  id: string;
  name: string;
  price: number;
  revenue: number;
  qty: number;
  lines: number;
}

export interface MonthlyMetric {
  m: number;
  rev: number;
  cust: number;
  lines: number;
}

export interface CohortRow {
  month: number;
  n: number;
  rates: (number | null)[];
}

export interface NayakaDataset {
  meta: {
    snapshotDate: string;
    period: string;
    totalLines: number;
    uniqueTransactions: number;
    totalCustomers: number;
    totalStores: number;
    totalSkus: number;
    totalRevenue: number;
    churn90d: number;
  };
  stores: StoreRecord[];
  products: ProductRecord[];
  monthlyAll: MonthlyMetric[];
  monthlyByStore: Record<string, MonthlyMetric[]>;
  cohort: CohortRow[];
  customers: CustomerRecord[];
}

export interface SegmentDefinition {
  id: number;
  name: string;
  ruleLabel: string;
  badgeClass: "emerald" | "iris" | "sky" | "amber" | "crimson" | "slate";
  color: string;
  description: string;
  action: string;
}
