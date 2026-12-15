"use client";

import { useState } from "react";
import { Check, Copy, Download, Minimize2, Sparkles, Upload } from "lucide-react";
import { downloadText } from "@/lib/download";
import { formatJson, minifyJson } from "@/lib/converters/jsonFormat";

const SAMPLE = `{"name":"web-app","version":"1.0.0","dependencies":{"next":"latest"}}`;

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function run(action: (text: string) => string) {
    try {
      setOutput(action(input));
      setError(null);
    } catch (err) {
      setError((err as Error).message);
      setOutput("");
    }
  }

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setInput(String(reader.result ?? ""));
    reader.readAsText(file);
    e.target.value = "";
  }

  async function handleCopy() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="rounded-xl border border-[#14140F]/10 bg-white p-4 sm:p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-3">
            <label htmlFor="converter-input" className="text-sm font-medium text-[#14140F]/80">
              JSON input
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="min-h-9 px-1 text-sm font-medium text-[#0B6650] hover:text-[#14140F]"
                onClick={() => setInput(SAMPLE)}
              >
                Load sample
              </button>
              <label className="flex min-h-9 cursor-pointer items-center gap-1 px-1 text-sm focus-within:outline-2 font-medium text-[#0B6650] hover:text-[#14140F]">
                <Upload size={12} />
                Upload file
                <input
                  type="file"
                  accept=".json,application/json"
                  className="sr-only"
                  onChange={handleUpload}
                />
              </label>
            </div>
          </div>
          <textarea
            id="converter-input"
            className="h-64 w-full resize-none rounded-lg border border-[#14140F]/15 bg-[#FAF9F5] p-3 font-mono text-sm text-[#14140F]/90 focus:border-[#0E7A5F] focus:outline-none focus:ring-1 focus:ring-[#0E7A5F]"
            placeholder='{"name": "web-app"}'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
          />
        </div>

        <div>
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-3">
            <label htmlFor="converter-output" className="text-sm font-medium text-[#14140F]/80">
              Formatted output
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={!output}
                onClick={handleCopy}
                className="flex min-h-9 items-center gap-1 px-1 text-sm font-medium text-[#0B6650] hover:text-[#14140F] disabled:cursor-not-allowed disabled:text-[#14140F]/45"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                type="button"
                disabled={!output}
                onClick={() => downloadText(output, "formatted.json", "application/json")}
                className="flex min-h-9 items-center gap-1 px-1 text-sm font-medium text-[#0B6650] hover:text-[#14140F] disabled:cursor-not-allowed disabled:text-[#14140F]/45"
              >
                <Download size={12} />
                Download
              </button>
            </div>
          </div>
          <textarea
            id="converter-output"
            readOnly
            className="h-64 w-full resize-none rounded-lg border border-[#14140F]/15 bg-[#FAF9F5] p-3 font-mono text-sm text-[#14140F]/90 focus:outline-none"
            value={output}
            placeholder="Output will appear here"
            spellCheck={false}
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => run((text) => formatJson(text))}
          disabled={!input.trim()}
          className="flex items-center gap-2 rounded-lg bg-[#14140F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#14140F]/85 disabled:cursor-not-allowed disabled:bg-[#14140F]/20"
        >
          <Sparkles size={16} />
          Format
        </button>
        <button
          type="button"
          onClick={() => run((text) => minifyJson(text))}
          disabled={!input.trim()}
          className="flex items-center gap-2 rounded-lg border border-[#14140F]/15 px-5 py-2.5 text-sm font-medium text-[#14140F]/80 hover:bg-[#14140F]/[0.03] disabled:cursor-not-allowed disabled:text-[#14140F]/30"
        >
          <Minimize2 size={16} />
          Minify
        </button>
      </div>
    </div>
  );
}
