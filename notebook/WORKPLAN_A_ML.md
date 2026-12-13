# Workplan A — Data & ML (RFM, K-Means, CLV)

**Pemilik:** A (Data & Analytics Lead)
**Tujuan:** menghasilkan `mart_final.csv` yang siap dipakai B, plus bahan insight untuk C.
**Prinsip:** RFM dan CLV adalah **prioritas**; K-Means adalah **bonus**. Dashboard B tidak boleh menunggu ML.

---

## 0. Ringkasan prioritas

| Prioritas | Pekerjaan | Ini ML? | Estimasi | Dibutuhkan |
|---|---|---|---|---|
| **P0** | Cleaning + dimensi/fakta | ❌ | 3 jam | B (Halaman 1) |
| **P0** | RFM + segmentasi rule-based | ❌ | 2 jam | B (Halaman 2) |
| **P0** | Export `mart_rfm_v1.csv` + validasi | ❌ | 1 jam | B |
| **P1** | CLV + sensitivitas | ❌ | 2 jam | B (Halaman 2), C (deck) |
| **P1** | K-Means + evaluasi | ✅ | 3 jam | Nilai tambah metode |
| **P2** | Cohort retention | ❌ | 2 jam | Slide pendukung |
| **P2** | Churn deskriptif 90 hari | ❌ | 1 jam | Slide pendukung |
| **P3** | Insight + Q&A + slide metode | ❌ | 3 jam | Deck |

**Aturan:** kalau waktu mepet, kerjakan P0 → P1 CLV → stop. K-Means dan cohort boleh dipotong.
Jangan pernah memotong P0.

---

## 1. Output yang harus dihasilkan

| File | Isi | Untuk |
|---|---|---|
| `mart/dim_customer.csv` | 447 baris + flag imputasi + band | B |
| `mart/dim_product.csv` | 10 baris + category | B |
| `mart/dim_store.csv` | 14 baris + koordinat | B |
| `mart/fact_transaction.csv` | 5.020 baris + `transaction_key` | B |
| `mart/mart_rfm_v1.csv` | 447 baris, R/F/M + skor + segmen | B (Handoff 1) |
| `mart/mart_final.csv` | `mart_rfm_v1` + cluster + CLV | B (Handoff 2) |
| `mart/cohort_retention.csv` | cohort × bulan | B/C (opsional) |
| `mart/clv_sensitivity.csv` | CLV per margin × horizon | C (deck) |
| `notebook/01_cleaning.ipynb` | cleaning + ekspor dimensi/fakta | — |
| `notebook/02_rfm_kmeans.ipynb` | RFM, segmen, K-Means, evaluasi | — |
| `notebook/03_clv_cohort.ipynb` | CLV, sensitivitas, cohort, churn | — |
| `notebook/04_insight.ipynb` | tabel & grafik untuk deck | C |

**Kolom wajib** mengikuti `docs/DATA_DICTIONARY.md` bagian 4. Jangan rename setelah Handoff 1.

---

## 2. Alur pipeline

```
raw CSV
  ↓ 01_cleaning
dim_* + fact_transaction
  ↓ 02_rfm_kmeans
RFM → skor → segmen → K-Means → evaluasi
  ↓ 03_clv_cohort
CLV + sensitivitas + cohort + churn
  ↓ 04_insight
tabel & grafik untuk deck
  ↓
mart_final.csv → B
```

---

## 3. Step 0 — Setup & definisi (30 menit)

```python
import pandas as pd, numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score, davies_bouldin_score, adjusted_rand_score

RAW = "raw"
SNAPSHOT = pd.Timestamp("2023-01-01")
RANDOM_STATE = 42
```

Checklist:
- [ ] Snapshot **2023-01-01**, bukan `today()`
- [ ] Delimiter `;`, desimal koma
- [ ] `transaction_key` surrogate, `TransactionID` tetap disimpan
- [ ] Tidak menghapus 111 ID duplikat

---

## 4. Step 1 — Cleaning (P0, 3 jam)

Lima isu wajib (detail: `docs/DATA_DICTIONARY.md` bagian 3):

| Isu | Aksi | Flag |
|---|---|---|
| 111 TransactionID duplikat | jangan dedupe; buat `transaction_key` | — |
| 3 marital kosong | imputasi modus | `marital_imputed` |
| 16 income = 0 | imputasi median (7,89) | `income_imputed` |
| 3 age ≤ 3 | imputasi median (39) | `age_imputed` |
| Koma desimal + tanggal | parse eksplisit | — |

Validasi sebelum lanjut:

```python
assert len(fact) == 5020
assert fact.transaction_key.is_unique
assert fact.TotalAmount.sum() == 162_043_000
assert fact.Qty.sum() == 18_296
assert len(dim_customer) == 447
```

**Jangan** memakai `df.drop_duplicates("TransactionID")` — menghapus 2,15% revenue.

---

## 5. Step 2 — RFM + segmen (P0, 2 jam)

```python
rfm = tr.groupby("CustomerID").agg(
    recency=("Date", lambda s: (SNAPSHOT - s.max()).days),
    frequency=("Date", "size"),          # baris, bukan nunique ID
    monetary=("TotalAmount", "sum"),
).reset_index()
rfm["aov"] = rfm.monetary / rfm.frequency
```

Skor kuartil (1 = terbaik, tangani ties):

```python
rfm["r_score"] = pd.qcut(rfm.recency.rank(method="first"), 4, labels=[1,2,3,4]).astype(int)
rfm["f_score"] = pd.qcut(rfm.frequency.rank(method="first"), 4, labels=[4,3,2,1]).astype(int)
rfm["m_score"] = pd.qcut(rfm.aov.rank(method="first"), 4, labels=[4,3,2,1]).astype(int)
rfm["rfm_score"] = rfm[["r_score","f_score","m_score"]].astype(str).agg("".join, axis=1)
rfm["rfm_sum"] = rfm[["r_score","f_score","m_score"]].sum(axis=1)
```

Segmentasi (salin persis dari kamus data):

```python
def segment(row):
    r, f, m = row.r_score, row.f_score, row.m_score
    if r <= 2 and f <= 2 and m <= 2: return "Champions"
    if r <= 2 and f <= 2:            return "Loyal"
    if r <= 2:                       return "Potential Loyalist"
    if r == 3 and f <= 2:            return "At Risk"
    if (r == 3 and f >= 3) or (r == 4 and f <= 3): return "Hibernating"
    return "Lost"

rfm["segment"] = rfm.apply(segment, axis=1)
```

**Validasi distribusi (harus mendekati):**

| Segmen | Pelanggan | Share revenue |
|---|---|---|
| Champions | 63 | 19,9% |
| Loyal | 67 | 16,1% |
| Potential Loyalist | 94 | 16,5% |
| At Risk | 52 | 14,4% |
| Hibernating | 133 | 28,0% |
| Lost | 38 | 5,2% |
| **Total** | **447** | **100%** |

Kalau ada yang jatuh ke `None` atau total ≠ 447 → bug aturan segmen.

**Export Handoff 1:**
`mart/dim_customer.csv`, `dim_product`, `dim_store`, `fact_transaction`, `mart_rfm_v1.csv`.

---

## 6. Step 3 — K-Means (P1, 3 jam)

**Fitur:** `log1p(recency, frequency, monetary)` → `StandardScaler`.
Alasan: Monetary jauh lebih besar dari Recency/Frequency; tanpa log + scale, cluster hanya
mengikuti Monetary.

```python
X = np.log1p(rfm[["recency","frequency","monetary"]])
Xs = StandardScaler().fit_transform(X)

hasil = []
for k in range(3, 7):
    km = KMeans(n_clusters=k, n_init=20, random_state=RANDOM_STATE).fit(Xs)
    hasil.append({
        "k": k,
        "inertia": km.inertia_,
        "silhouette": silhouette_score(Xs, km.labels_),
        "davies_bouldin": davies_bouldin_score(Xs, km.labels_),
    })
pd.DataFrame(hasil)
```

**Acuan hasil saat ini:**

| k | Silhouette | Davies-Bouldin | Ukuran cluster |
|---|---|---|---|
| 3 | 0,334 | 1,055 | 117 / 199 / 131 |
| **4** | **0,350** | **0,879** | **161 / 79 / 99 / 108** |
| 5 | 0,319 | 0,944 | 83 / 139 / 76 / 77 / 72 |
| 6 | 0,300 | 1,011 | 121 / 33 / 84 / 75 / 67 / 67 |

Pilih **k=4**: silhouette tertinggi **dan** Davies-Bouldin terendah (makin kecil makin baik).

```python
km = KMeans(n_clusters=4, n_init=20, random_state=RANDOM_STATE).fit(Xs)
rfm["cluster"] = km.labels_

# Beri label C1..C4 urut monetary rata-rata (C1 = tertinggi)
order = rfm.groupby("cluster").monetary.mean().sort_values(ascending=False).index
mapping = {old: f"C{i+1}" for i, old in enumerate(order)}
rfm["cluster"] = rfm.cluster.map(mapping)
```

**Uji stabilitas** (opsional tapi kuat untuk Q&A):

```python
labels = [KMeans(4, n_init=20, random_state=s).fit(Xs).labels_ for s in range(10)]
ari = [adjusted_rand_score(labels[0], l) for l in labels[1:]]
print("ARI rata-rata:", np.mean(ari))   # hasil uji saat ini: 0,991
```

**Profil cluster** (untuk deck):

```python
profil = rfm.groupby("cluster").agg(
    n=("CustomerID","size"),
    recency=("recency","mean"),
    frequency=("frequency","mean"),
    monetary=("monetary","mean"),
    aov=("aov","mean"),
).round(1)
```

**Aturan interpretasi:** cluster bukan pengganti segmen. Jangan menamai cluster
"Champions" — cukup C1–C4 + deskripsi. Bandingkan dengan segmen lewat crosstab:

```python
pd.crosstab(rfm.segment, rfm.cluster)
```

---

## 7. Step 4 — CLV (P1, 2 jam)

```python
MARGIN, HORIZON = 0.25, 2
rfm["clv"] = rfm.aov * rfm.frequency * MARGIN * HORIZON
# ekuivalen: monetary * MARGIN * HORIZON
```

Sensitivitas (untuk menunjukkan asumsi tidak disembunyikan):

```python
rows = []
for m in [0.15, 0.25, 0.35]:
    for h in [1, 2, 3]:
        rows.append({
            "margin": m, "horizon": h,
            "clv_total": (rfm.monetary * m * h).sum(),
            "clv_mean": (rfm.monetary * m * h).mean(),
        })
pd.DataFrame(rows).to_csv("mart/clv_sensitivity.csv", index=False)
```

CLV per segmen:

```python
clv_seg = rfm.groupby("segment").agg(
    n=("CustomerID","size"),
    clv_mean=("clv","mean"),
    clv_total=("clv","sum"),
    revenue=("monetary","sum"),
).sort_values("clv_total", ascending=False)
```

**Angka acuan saat ini:** CLV total **Rp81.021.500**, rata-rata **Rp181.256** per pelanggan.

| Segmen | Pelanggan | CLV rata-rata | Revenue |
|---|---|---|---|
| Champions | 63 | 255.907 | 32.244.300 |
| At Risk | 52 | 223.639 | 23.258.500 |
| Loyal | 67 | 194.355 | 26.043.600 |
| Hibernating | 133 | 170.304 | 45.300.900 |
| Potential Loyalist | 94 | 142.405 | 26.772.200 |
| Lost | 38 | 110.836 | 8.423.500 |

**Insight penting:** CLV rata-rata **At Risk** (Rp223.639) lebih tinggi daripada **Loyal**
(Rp194.355) — artinya pelanggan bernilai sedang berisiko pergi. Ini alasan kuat untuk
prioritas win-back, bukan diskon massal.

**Jangan** memakai BG/NBD atau prediksi lifetime — data hanya 12 bulan dan tidak ada
riwayat pembelian antar-tahun. Sebut CLV di sini sebagai **proxy**, bukan valuasi.

---

## 8. Step 5 — Cohort & churn deskriptif (P2, 3 jam)

**Cohort retention:**

```python
tr["cohort"] = tr.groupby("CustomerID").Date.transform("min").dt.to_period("M")
tr["order_month"] = tr.Date.dt.to_period("M")
tr["month_index"] = (tr.order_month.dt.year - tr.cohort.dt.year) * 12 + \
                    (tr.order_month.dt.month - tr.cohort.dt.month)
cohort = tr.groupby(["cohort","month_index"]).CustomerID.nunique().unstack()
base = cohort[0]
retention = cohort.div(base, axis=0)
```

Batas: bulan ke-11 hanya terisi untuk cohort Januari. Tulis di slide.

**Churn deskriptif:**

```python
last = tr.groupby("CustomerID").Date.max()
churn = (last < SNAPSHOT - pd.Timedelta(days=90)).astype(int)
```

Hasil: 30 dari 447 (6,7%). **Bukan model.** Jangan membuat klasifikasi, SMOTE, atau
train/test — jumlah positif terlalu kecil dan tidak ada sinyal demografis.

---

## 9. Step 6 — Export & validasi (P0, 1 jam)

```python
rfm.to_csv("mart/mart_final.csv", index=False)
```

Checklist final:

- [ ] 447 baris, `CustomerID` unik
- [ ] Tidak ada `NaN` di R/F/M/score/segment/cluster/clv
- [ ] Total per segmen = 447
- [ ] Total revenue per segmen = 162.043.000
- [ ] 6 segmen terisi semua
- [ ] `cluster` hanya C1–C4
- [ ] Kolom persis sesuai kontrak (B tidak boleh rename)
- [ ] Notebook jalan ulang dari atas tanpa error

---

## 10. Step 7 — Insight & handoff (P3, 3 jam)

**5 insight yang wajib ada** (isi angkanya dari hasil):

1. Segmen mana yang menyumbang revenue terbesar vs jumlah pelanggan.
2. Segmen mana yang paling berisiko (At Risk/Hibernating) dan nilainya.
3. Profil demografi segmen teratas (income band, marital, gender).
4. Temuan CLV: segmen dengan CLV rata-rata tertinggi.
5. Rekomendasi aksi per segmen + KPI yang dipantau.

**Ke B:**
- `mart_rfm_v1.csv` (Handoff 1) dan `mart_final.csv` (Handoff 2)
- Konfirmasi definisi segmen & snapshot
- Angka acuan distribusi

**Ke C:**
- `clv_sensitivity.csv`
- 3 grafik PNG: distribusi segmen, revenue per segmen, heatmap R×F
- 5 insight + rekomendasi
- Asumsi CLV (margin 25%, horizon 2 tahun)

---

## 11. Timeline

### Fast track (2 hari, kalau deadline mepet)

| Hari | Pagi | Siang | Malam |
|---|---|---|---|
| D1 | Cleaning + dims/fact | RFM + segmen + export v1 | CLV + validasi |
| D2 | K-Means + evaluasi | Cohort/churn (opsional) | Insight + handoff |

### Ideal (4 hari)

| Hari | Target |
|---|---|
| D1 | Cleaning + dimensi/fakta + validasi |
| D2 | RFM + segmen + Handoff 1 |
| D3 | K-Means + CLV + sensitivitas |
| D4 | Cohort/churn + insight + Handoff 2 |

**Milestone wajib:** `mart_rfm_v1.csv` keluar **paling lambat D2**, karena B memblokir di situ.

---

## 12. Risiko ML & mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Recency pakai `today()` | Recency ~1.400 hari, tidak valid | Snapshot konstan 2023-01-01 |
| `qcut` error ties | Notebook gagal | `rank(method="first")` sebelum qcut |
| Dedupe TransactionID | Revenue hilang 2,15% | Jangan dedupe; surrogate key |
| Tanpa log/scale | Cluster hanya ikut Monetary | log1p + StandardScaler |
| K terlalu dipaksakan | Cluster tidak stabil | Uji k=3–6 + silhouette + ARI |
| Menamai cluster seperti segmen | Bingung, overlap | C1–C4 + deskripsi, bukan label bisnis |
| CLV dianggap prediksi | Overclaim | Sebut proxy + sensitivitas |
| Churn dipaksa jadi model | Hasil tidak valid | Deskriptif saja, 6,7% positif |
| Data leakage | Mustahil di clustering, tapi jangan masukan `monetary` sebagai fitur segmentasi berulang | Fitur hanya R/F/M |

---

## 13. Yang TIDAK dikerjakan

- ❌ Churn prediction (logistic regression, random forest, SMOTE)
- ❌ Sales forecasting (ARIMA/Prophet) — pola datar
- ❌ Market basket / association rules — 97,7% transaksi satu item
- ❌ Deep learning, autoencoder, anomaly detection
- ❌ Segmentasi tambahan di luar 6 segmen (kecuali K-Means sebagai pembanding)
- ❌ Menambah dataset eksternal

Fokus waktu ke RFM + CLV yang rapi dan bisa dipertanggungjawabkan.

---

## 14. Q&A khusus ML

1. **Kenapa K=4?** Silhouette tertinggi (0,350) dan semua cluster > 75 pelanggan.
2. **Kenapa log1p?** Monetary berskala puluhan ribu–ratusan ribu; log menyeimbangkan pengaruh.
3. **Apakah cluster stabil?** Uji 10 seed, laporkan ARI. Target > 0,8.
4. **Apa beda cluster dan segmen?** Segmen = aturan bisnis; cluster = pola statistik. Dipakai sebagai validasi silang.
5. **Kenapa tidak ada churn model?** 30 kasus (6,7%), tidak ada sinyal demografis; model akan tidak stabil.
6. **Kenapa CLV bukan BG/NBD?** Hanya 12 bulan, tidak ada repeat lintas tahun; asumsi model tidak terpenuhi.
7. **Apakah hasil bisa berubah?** Ya, `random_state=42` + `n_init=20` memastikan reproducible.
8. **Apa keterbatasan?** Data simulasi, 1 tahun, tanpa HPP riil dan riwayat kampanye.

---

## 15. Pemetaan rubrik

| Rubrik | Bobot | Bukti dari A |
|---|---|---|
| Data cleaning | 10% | `01_cleaning.ipynb` + tabel sebelum/sesudah |
| Ketepatan metode | 15% | RFM + K-Means + evaluasi + CLV |
| Kedalaman insight | 10% | 5 insight + rekomendasi per segmen |
| Pemahaman dataset | 5% | `DATA_DICTIONARY.md` + slide 3 |
