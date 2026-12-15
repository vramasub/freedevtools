"use client";

import { useCallback, useState } from "react";
import TextConverterWidget from "@/components/tools/TextConverterWidget";
import { csvToJson, jsonToCsv, type CsvOptions } from "@/lib/converters/csvJson";

const SAMPLE_CSV = `id,name,phone,years\n007,Ada Lovelace,07700900123,5\n008,Grace Hopper,07700900456,8`;
const SAMPLE_JSON = `[\n  { "name": "Ada Lovelace", "role": "Engineer", "years": 5 },\n  { "name": "Grace Hopper", "role": "Engineer", "years": 8 }\n]`;

function CsvToJson() {
  const [delimiter, setDelimiter] = useState<NonNullable<CsvOptions["delimiter"]>>("");
  const [detectTypes, setDetectTypes] = useState(true);
  const convert = useCallback(
    (text: string) => csvToJson(text, { delimiter, detectTypes }),
    [delimiter, detectTypes]
  );

  return (
    <TextConverterWidget
      inputLabel="CSV input"
      outputLabel="JSON output"
      inputPlaceholder={"name,role,years\nAda Lovelace,Engineer,5"}
      sample={SAMPLE_CSV}
      uploadAccept=".csv,.tsv,text/csv"
      outputFilename="converted.json"
      outputMime="application/json"
      convert={convert}
      options={
        <>
          <label className="flex min-h-9 items-center gap-2 text-sm text-[#14140F]/80">
            Delimiter
            <select
              value={delimiter}
              onChange={(e) => setDelimiter(e.target.value as NonNullable<CsvOptions["delimiter"]>)}
              className="rounded-lg border border-[#14140F]/15 bg-white px-2 py-1.5"
            >
              <option value="">Auto</option>
              <option value=",">Comma</option>
              <option value=";">Semicolon</option>
              <option value={"\t"}>Tab</option>
            </select>
          </label>
          <label className="flex min-h-9 items-center gap-2 text-sm text-[#14140F]/80">
            <input
              type="checkbox"
              checked={detectTypes}
              onChange={(e) => setDetectTypes(e.target.checked)}
              className="h-4 w-4 accent-[#0E7A5F]"
            />
            Detect numbers and true/false
          </label>
        </>
      }
    />
  );
}

export default function CsvJsonConverter({ mode }: { mode: "csv-to-json" | "json-to-csv" }) {
  if (mode === "csv-to-json") return <CsvToJson />;

  return (
    <TextConverterWidget
      inputLabel="JSON input"
      outputLabel="CSV output"
      inputPlaceholder='[{"name":"Ada Lovelace","role":"Engineer"}]'
      sample={SAMPLE_JSON}
      uploadAccept=".json,application/json"
      outputFilename="converted.csv"
      outputMime="text/csv"
      convert={jsonToCsv}
    />
  );
}
