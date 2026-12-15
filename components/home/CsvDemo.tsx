"use client";

import { useState } from "react";
import { csvToJson } from "@/lib/converters/csvJson";

const START = "name,phone,years\nAda Lovelace,07700900123,5";

export default function CsvDemo() {
  const [csv, setCsv] = useState(START);
  let json: string;
  try {
    json = csvToJson(csv);
  } catch (err) {
    json = (err as Error).message;
  }

  return (
    <div className="min-w-0 rounded-2xl border border-[#14140F]/10 bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <label htmlFor="demo-csv" className="block text-sm font-medium text-[#14140F]">
        Try it: edit this CSV
      </label>
      <textarea
        id="demo-csv"
        rows={3}
        value={csv}
        onChange={(e) => setCsv(e.target.value)}
        spellCheck={false}
        className="mt-2 w-full resize-y rounded-lg border border-[#14140F]/15 bg-[#FAF9F5] p-3 font-mono text-[13px] leading-5 text-[#14140F]"
      />
      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="font-medium text-[#14140F]">JSON</span>
        <span className="flex items-center gap-2 text-[#0B6650]">
          <span className="h-2 w-2 rounded-sm bg-[#0E7A5F]" aria-hidden="true" />
          Stays on your device
        </span>
      </div>
      <pre className="mt-2 h-56 overflow-auto rounded-lg border border-[#14140F]/15 p-3 font-mono text-[13px] leading-5 text-[#14140F]">
        {json}
      </pre>
    </div>
  );
}
