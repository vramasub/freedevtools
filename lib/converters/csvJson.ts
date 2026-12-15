import Papa from "papaparse";

export interface CsvOptions {
  /** Empty string lets the parser detect the delimiter. */
  delimiter?: "" | "," | ";" | "\t";
  detectTypes?: boolean;
}

// Only convert a value when doing so loses nothing: the number must print back exactly
// as written. That keeps leading zeros (007, phone numbers, postcodes), long IDs and
// values such as 1.50 as text.
function detectType(value: string): string | number | boolean {
  if (value === "true" || value === "TRUE") return true;
  if (value === "false" || value === "FALSE") return false;
  const n = Number(value);
  const exact =
    value !== "" &&
    Number.isFinite(n) &&
    String(n) === value &&
    (!Number.isInteger(n) || Number.isSafeInteger(n));
  return exact ? n : value;
}

export function csvToJson(csvText: string, options: CsvOptions = {}): string {
  const { delimiter = "", detectTypes = true } = options;
  // Strip only the byte order mark and surrounding blank lines. A full trim() would eat
  // trailing tabs, which are empty cells in tab-separated data.
  const text = csvText.replace(/^\uFEFF/, "").replace(/^(\s*\n)+|[\r\n]+$/g, "");
  if (!text.trim()) {
    throw new Error("Paste or upload some CSV first.");
  }

  const result = Papa.parse<Record<string, string>>(text, {
    header: true,
    skipEmptyLines: "greedy",
    delimiter,
    transform: detectTypes ? undefined : (value) => value,
  });

  // A short row simply omits its missing keys, and a single-column file has no
  // delimiter to detect. Neither is a failure.
  const fatal = result.errors.find(
    (e) => e.code !== "TooFewFields" && e.code !== "UndetectableDelimiter"
  );
  if (fatal) {
    // Number rows as a spreadsheet does (header = row 1). Papa counts field errors
    // from the first data row, but quote errors from the header.
    const offset = fatal.type === "Quotes" ? 1 : 2;
    const where = fatal.row === undefined ? "" : `Row ${fatal.row + offset}: `;
    throw new Error(`${where}${fatal.message}`);
  }

  const rows = detectTypes
    ? result.data.map((row) =>
        Object.fromEntries(
          Object.entries(row).map(([k, v]) => [k, typeof v === "string" ? detectType(v) : v])
        )
      )
    : result.data;

  return JSON.stringify(rows, null, 2);
}

export function jsonToCsv(jsonText: string): string {
  const trimmed = jsonText.trim();
  if (!trimmed) {
    throw new Error("Paste or upload some JSON first.");
  }

  let data: unknown;
  try {
    data = JSON.parse(trimmed);
  } catch (err) {
    throw new Error(`Invalid JSON: ${(err as Error).message}`);
  }

  const rows = Array.isArray(data) ? data : [data];
  if (rows.length === 0) {
    throw new Error("JSON array is empty — nothing to convert.");
  }

  return Papa.unparse(rows as Record<string, unknown>[]);
}
