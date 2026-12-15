"use client";

import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import { Check, Copy, Download, Upload, Wand2 } from "lucide-react";
import { downloadText } from "@/lib/download";

interface TextConverterWidgetProps {
  inputLabel: string;
  outputLabel: string;
  inputPlaceholder?: string;
  sample?: string;
  uploadAccept?: string;
  outputFilename: string;
  outputMime?: string;
  convert: (input: string) => string;
  options?: ReactNode;
}

// Above this size, converting on every keystroke would make typing stutter.
const LIVE_LIMIT = 500_000;

export default function TextConverterWidget({
  inputLabel,
  outputLabel,
  inputPlaceholder,
  sample,
  uploadAccept,
  outputFilename,
  outputMime = "text/plain",
  convert,
  options,
}: TextConverterWidgetProps) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);
  const deferred = useDeferredValue(input);
  const isLarge = input.length > LIVE_LIMIT;
  const [manual, setManual] = useState<{ input: string; convert: typeof convert } | null>(null);
  const manualInput = manual?.input === input && manual.convert === convert ? input : "";
  const source = isLarge ? manualInput : deferred;

  const { output, error } = useMemo(() => {
    if (!source.trim()) return { output: "", error: null };
    try {
      return { output: convert(source), error: null };
    } catch (err) {
      return { output: "", error: (err as Error).message };
    }
  }, [source, convert]);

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
      {options && <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2">{options}</div>}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-3">
            <label htmlFor="converter-input" className="text-sm font-medium text-[#14140F]/80">
              {inputLabel}
            </label>
            <div className="flex items-center gap-3">
              {sample && (
                <button
                  type="button"
                  className="min-h-9 px-1 text-sm font-medium text-[#0B6650] hover:text-[#14140F]"
                  onClick={() => setInput(sample)}
                >
                  Load sample
                </button>
              )}
              {uploadAccept && (
                <label className="flex min-h-9 cursor-pointer items-center gap-1 px-1 text-sm focus-within:outline-2 font-medium text-[#0B6650] hover:text-[#14140F]">
                  <Upload size={12} />
                  Upload file
                  <input
                    type="file"
                    accept={uploadAccept}
                    className="sr-only"
                    onChange={handleUpload}
                  />
                </label>
              )}
            </div>
          </div>
          <textarea
            id="converter-input"
            className="h-64 w-full resize-none rounded-lg border border-[#14140F]/15 bg-[#FAF9F5] p-3 font-mono text-sm text-[#14140F]/90 focus:border-[#0E7A5F] focus:outline-none focus:ring-1 focus:ring-[#0E7A5F]"
            placeholder={inputPlaceholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
          />
        </div>

        <div>
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-3">
            <label htmlFor="converter-output" className="text-sm font-medium text-[#14140F]/80">
              {outputLabel}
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
                onClick={() => downloadText(output, outputFilename, outputMime)}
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

      {isLarge && (
        <button
          type="button"
          onClick={() => setManual({ input, convert })}
          className="mt-4 flex items-center gap-2 rounded-lg bg-[#14140F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#14140F]/85"
        >
          <Wand2 size={16} />
          Convert large input
        </button>
      )}
    </div>
  );
}
