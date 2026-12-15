import { useState } from "react";
import { CheckCircle, CircleX, CloudUpload, TriangleAlert } from "lucide-react";

const schemaFields = [
  "CustomerID",
  "TransactionID",
  "TransactionDate",
  "SalesAmount",
  "StoreID",
  "StoreType",
];

const requiredFieldCount = 5;
const headerAliases = [
  ["CustomerID", "Customer Id"],
  ["TransactionID", "Transaction Id"],
  ["TransactionDate", "Date", "Tanggal"],
  ["SalesAmount", "TotalAmount", "Total Amount", "Amount"],
  ["StoreID", "Store Id", "OutletID"],
  ["StoreType", "Type"],
];

const sampleRows = [
  ["TR11369", "328", "01/01/2022", "30000", "12"],
  ["TR11370", "115", "02/01/2022", "49000", "9"],
  ["TR11371", "142", "03/01/2022", "25000", "1"],
];

const sampleHeaders = ["TransactionID", "CustomerID", "Date", "TotalAmount", "StoreID"];

function parseDelimited(text: string): { headers: string[]; rows: string[][] } | null {
  const firstLine = text.split(/\r?\n/, 1)[0] ?? "";
  let commas = 0;
  let semicolons = 0;
  let quoted = false;
  for (let i = 0; i < firstLine.length; i += 1) {
    if (firstLine[i] === '"' && firstLine[i + 1] === '"') {
      i += 1;
    } else if (firstLine[i] === '"') {
      quoted = !quoted;
    } else if (!quoted && firstLine[i] === ",") {
      commas += 1;
    } else if (!quoted && firstLine[i] === ";") {
      semicolons += 1;
    }
  }
  const delimiter = semicolons >= commas ? ";" : ",";
  const parsedRows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === '"' && quoted && text[i + 1] === '"') {
      cell += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (!quoted && char === delimiter) {
      row.push(cell.trim());
      cell = "";
    } else if (!quoted && (char === "\n" || char === "\r")) {
      if (char === "\r" && text[i + 1] === "\n") i += 1;
      row.push(cell.trim());
      if (row.some((value) => value.length > 0)) parsedRows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (quoted) return null;
  row.push(cell.trim());
  if (row.some((value) => value.length > 0)) parsedRows.push(row);
  if (parsedRows.length < 2) return null;

  const headers = parsedRows[0].map((header) => header.replace(/^\uFEFF/, ""));
  return { headers, rows: parsedRows.slice(1) };
}

function parseAmount(value: string): number {
  let normalized = value.trim().replace(/Rp/gi, "").replace(/\s/g, "");
  const lastComma = normalized.lastIndexOf(",");
  const lastDot = normalized.lastIndexOf(".");

  if (lastComma >= 0 && lastDot >= 0) {
    normalized =
      lastComma > lastDot
        ? normalized.replace(/\./g, "").replace(",", ".")
        : normalized.replace(/,/g, "");
  } else if (lastComma >= 0) {
    normalized = /,\d{1,2}$/.test(normalized)
      ? normalized.replace(",", ".")
      : normalized.replace(/,/g, "");
  } else if (lastDot >= 0 && /\.\d{3}$/.test(normalized)) {
    normalized = normalized.replace(/\./g, "");
  }

  return Number(normalized);
}

function normalizeDate(value: string): string | null {
  const input = value.trim();
  let year: number;
  let month: number;
  let day: number;

  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(input);
  const local = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(input);
  if (iso) {
    year = Number(iso[1]);
    month = Number(iso[2]);
    day = Number(iso[3]);
  } else if (local) {
    day = Number(local[1]);
    month = Number(local[2]);
    year = Number(local[3]);
  } else {
    return null;
  }

  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return `${year.toString().padStart(4, "0")}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
}

export function ImporterPage({ onApply }: { onApply: () => void }) {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [headers, setHeaders] = useState<string[]>([]);
  const [mapping, setMapping] = useState<number[]>([]);
  const [rows, setRows] = useState<string[][]>([]);
  const [fileError, setFileError] = useState("");
  const [autoCleaned, setAutoCleaned] = useState(false);

  function loadDataset(h: string[], r: string[][]) {
    setHeaders(h);
    setMapping(
      headerAliases.map((aliases) =>
        h.findIndex((header) =>
          aliases.some((alias) => header.trim().toLowerCase() === alias.toLowerCase()),
        ),
      ),
    );
    setRows(r);
    setAutoCleaned(false);
    setFileError("");
    setStep(1);
  }

  async function handleFileUpload(file?: File) {
    if (!file) return;
    if (!/\.csv$/i.test(file.name) || file.size > 5_000_000) {
      setFileError("Pilih file CSV valid dengan ukuran maksimal 5 MB.");
      return;
    }
    try {
      const parsed = parseDelimited(await file.text());
      if (!parsed || parsed.headers.length < 2) {
        setFileError("Gunakan CSV dengan header dan minimal satu baris data. Pastikan kutip kolom berpasangan.");
        return;
      }
      if (parsed.rows.some((row) => row.length !== parsed.headers.length)) {
        setFileError("Jumlah kolom pada sebagian baris tidak cocok dengan header. Periksa pemisah dan tanda kutip CSV.");
        return;
      }
      loadDataset(parsed.headers, parsed.rows);
    } catch {
      setFileError("File CSV tidak dapat dibaca di browser. Coba pilih file lain.");
    }
  }

  const missingFieldIdx = mapping.slice(0, requiredFieldCount).indexOf(-1);
  const mappedRequiredFields = mapping.slice(0, requiredFieldCount);
  const validationError =
    missingFieldIdx >= 0
      ? missingFieldIdx === 4
        ? "Kolom wajib 'StoreID' tidak ditemukan. Pastikan ekspor POS menyertakan kode cabang."
        : `Kolom wajib '${schemaFields[missingFieldIdx]}' tidak ditemukan. Periksa pemetaan kolom.`
      : new Set(mappedRequiredFields).size !== requiredFieldCount
        ? "Setiap kolom wajib harus dipetakan ke kolom CSV yang berbeda."
        : rows.some(
              (row) =>
                mappedRequiredFields.some((idx) => !row[idx]) ||
                !Number.isFinite(parseAmount(row[mapping[3]])) ||
                parseAmount(row[mapping[3]]) < 0,
            )
          ? "Ditemukan nilai wajib kosong atau SalesAmount bukan angka/nilai yang valid. Periksa data dan pemetaan."
          : rows.some((row) => !normalizeDate(row[mapping[2]]))
            ? "Ada tanggal yang tidak valid. Gunakan YYYY-MM-DD atau DD/MM/YYYY dan periksa tanggal kalender."
            : "";

  const nonIsoDateCount = mapping[2] >= 0
    ? rows.filter((row) => {
        const normalized = normalizeDate(row[mapping[2]]);
        return normalized !== null && normalized !== row[mapping[2]];
      }).length
    : 0;
  const hasWarning = !validationError && !autoCleaned && nonIsoDateCount > 0;

  function normalizeDates() {
    const dateColumn = mapping[2];
    setRows((currentRows) =>
      currentRows.map((row) => {
        const next = [...row];
        next[dateColumn] = normalizeDate(next[dateColumn]) ?? next[dateColumn];
        return next;
      }),
    );
    setAutoCleaned(true);
  }

  return (
    <article className="card space-y-6">
      <div className="flex flex-wrap items-center gap-4 border-b border-[var(--line)] pb-4">
        {["1. Unggah File", "2. Pemetaan Kolom", "3. Hasil Validasi"].map((label, idx) => (
          <span
            key={label}
            className={`text-sm font-bold ${
              idx === step
                ? "text-[var(--cobalt)] underline underline-offset-8 decoration-2"
                : idx < step
                  ? "text-[var(--emerald)]"
                  : "text-[var(--gray)]"
            }`}
          >
            {label}
          </span>
        ))}
      </div>

      {step === 0 && (
        <div className="space-y-5">
          <label
            className="drop flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[var(--line)] bg-[var(--canvas)] p-8 text-center hover:border-[var(--cobalt)] cursor-pointer"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFileUpload(e.dataTransfer.files[0]);
            }}
          >
            <CloudUpload size={36} className="text-[var(--cobalt)]" />
            <strong className="text-sm text-[var(--ink)]">Tarik CSV ke sini atau klik untuk memilih file</strong>
            <span className="text-xs text-[var(--gray)]">
              Belum ada data diunggah · Pratinjau lokal di browser, maks. 5 MB
            </span>
            <input
              type="file"
              accept=".csv"
              className="sr-only"
              onChange={(e) => {
                handleFileUpload(e.target.files?.[0]);
                e.currentTarget.value = "";
              }}
            />
          </label>

          {fileError && (
            <div className="rounded-xl border border-[#fecaca] bg-[#fef2f2] p-3 text-sm font-medium text-[#991b1b]">
              {fileError}
            </div>
          )}

          <div className="rounded-xl border border-[var(--line)] bg-[var(--canvas)] p-4 text-xs text-[var(--gray)]">
            <strong className="text-[var(--ink)]">Format ekspor POS:</strong> Kolom wajib{" "}
            <code className="font-mono text-[var(--ink)]">CustomerID, TransactionID, Date/TransactionDate, TotalAmount/SalesAmount, StoreID</code>.
            {" "}StoreType bersifat opsional. Format ini juga mengenali header transaksi proyek seperti{" "}
            <code className="font-mono text-[var(--ink)]">Date</code> dan{" "}
            <code className="font-mono text-[var(--ink)]">TotalAmount</code>.
          </div>

          <div>
            <h3 className="text-sm mb-3">Skenario Simulasi Cepat (untuk Pengujian & Demo)</h3>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                className="control hover:border-[var(--emerald)]"
                onClick={() =>
                  loadDataset(
                    sampleHeaders,
                    sampleRows.map((row) => [row[0], row[1], "2022-01-01", row[3], row[4]]),
                  )
                }
              >
                Muat Contoh CSV Valid (3 baris)
              </button>
              <button
                type="button"
                className="control hover:border-[var(--amber)]"
                onClick={() =>
                  loadDataset(
                    sampleHeaders,
                    sampleRows.map((r, j) => (j === 2 ? r.map((v, k) => (k === 2 ? "02/01/2022" : v)) : r)),
                  )
                }
              >
                Simulasi Peringatan (Tanggal Lokal)
              </button>
              <button
                type="button"
                className="control hover:border-[var(--crimson)]"
                onClick={() =>
                  loadDataset(
                    sampleHeaders.filter((f) => f !== "StoreID"),
                    sampleRows.map((r) => r.filter((_, k) => k !== 4)),
                  )
                }
              >
                Simulasi Error (Kolom StoreID Hilang)
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#bfdbfe] bg-[#eff6ff] p-3.5 text-xs text-[#1e3a8a]">
            <strong>Catatan:</strong> <code>TransactionID</code> dapat berulang pada data proyek. Simulasi ini memeriksa
            pemetaan dan format dasar saja; belum menghitung ulang metrik atau mengganti data workspace.
          </div>

          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Skema NAYAKA</th>
                  <th>Kolom CSV Anda</th>
                  <th>Pratinjau Baris 1</th>
                  <th>Pratinjau Baris 2</th>
                  <th>Pratinjau Baris 3</th>
                </tr>
              </thead>
              <tbody>
                {schemaFields.map((field, fIdx) => (
                  <tr key={field}>
                    <td className="font-bold text-[var(--ink)]">
                      {field}
                      {fIdx >= requiredFieldCount && <span className="ml-1 text-[var(--gray)]">(opsional)</span>}
                    </td>
                    <td>
                      <select
                        className="control py-1 px-2 text-xs"
                        aria-label={`Pemetaan untuk ${field}`}
                        value={mapping[fIdx] ?? -1}
                        onChange={(e) => {
                          const next = [...mapping];
                          next[fIdx] = Number(e.target.value);
                          setMapping(next);
                          setAutoCleaned(false);
                        }}
                      >
                        <option value={-1}>— Tidak ditemukan —</option>
                        {headers.map((h, hIdx) => (
                          <option key={h} value={hIdx}>
                            {h}
                          </option>
                        ))}
                      </select>
                    </td>
                    {[0, 1, 2].map((rIdx) => (
                      <td key={rIdx} className="text-xs text-[var(--gray)]">
                        {mapping[fIdx] >= 0 ? rows[rIdx]?.[mapping[fIdx]] ?? "—" : "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn btn-outline" onClick={() => setStep(0)}>
              Kembali
            </button>
            <button type="button" className="btn" onClick={() => setStep(2)}>
              Jalankan Validasi
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          {validationError ? (
            <div className="flex items-start gap-3 rounded-xl border border-[#fecaca] bg-[#fef2f2] p-4 text-[#991b1b]">
              <CircleX size={20} className="mt-0.5 shrink-0" />
              <div className="text-sm">
                <strong className="block mb-1">Validasi Gagal (Perlu Perbaikan)</strong>
                {validationError}
              </div>
            </div>
          ) : hasWarning ? (
            <div className="flex items-start justify-between gap-3 flex-wrap rounded-xl border border-[#fde68a] bg-[#fffbeb] p-4 text-[#92400e]">
              <div className="flex items-start gap-3 text-sm">
                <TriangleAlert size={20} className="mt-0.5 shrink-0" />
                <div>
                  <strong className="block mb-1">Perlu Diperiksa ({nonIsoDateCount} baris)</strong>
                  Ada {nonIsoDateCount} tanggal valid yang belum berformat ISO. Normalisasikan ke{" "}
                  <code>YYYY-MM-DD</code> sebelum melanjutkan.
                </div>
              </div>
              <button
                type="button"
                className="btn bg-[var(--amber)] hover:bg-[#b45309]"
                onClick={normalizeDates}
              >
                Normalisasi Format Tanggal
              </button>
            </div>
          ) : (
            <div className="flex items-start gap-3 rounded-xl border border-[#a7f3d0] bg-[#ecfdf5] p-4 text-[#065f46]">
              <CheckCircle size={20} className="mt-0.5 shrink-0" />
              <div className="text-sm">
                <strong className="block mb-1">Validasi Berhasil</strong>
                {`Pemeriksaan lokal selesai: ${rows.length} baris CSV valid pada pratinjau. File tidak diunggah atau disimpan ke server; dashboard tetap memakai data simulasi FMCG 2022.`}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
              Kembali ke Pemetaan
            </button>
            {!validationError && (
              <button type="button" className="btn" onClick={onApply}>
                Selesai — Kembali ke Ringkasan
              </button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
