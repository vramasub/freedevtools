"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import FileDropzone from "@/components/tools/FileDropzone";
import { downloadBlob } from "@/lib/download";
import { docxToPdf } from "@/lib/converters/docxToPdf";

export default function DocxToPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [done, setDone] = useState(false);

  function handleFiles(files: File[]) {
    const selected = files[0];
    if (!selected) return;
    setFile(selected);
    setError(null);
    setDone(false);
  }

  async function handleConvert() {
    if (!file) return;
    setIsProcessing(true);
    setError(null);
    setDone(false);
    try {
      const bytes = await docxToPdf(file);
      const base = file.name.replace(/\.docx$/i, "");
      downloadBlob(new Blob([new Uint8Array(bytes)], { type: "application/pdf" }), `${base}.pdf`);
      setDone(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <div className="rounded-xl border border-[#14140F]/10 bg-white p-4 sm:p-6">
      <FileDropzone
        accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onFiles={handleFiles}
        label="Drop a .docx file here, or click to browse"
        hint="Processed locally — never uploaded."
      />

      {file && (
        <p className="mt-4 text-sm text-[#14140F]/70">
          Selected: <span className="font-medium text-[#14140F]">{file.name}</span>
        </p>
      )}

      {error && (
        <p role="alert" className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      {done && !error && (
        <p className="mt-4 text-sm text-[#0B6650]">Converted and downloaded as a PDF.</p>
      )}

      <button
        type="button"
        onClick={handleConvert}
        disabled={!file || isProcessing}
        className="mt-4 flex items-center gap-2 rounded-lg bg-[#14140F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#14140F]/85 disabled:cursor-not-allowed disabled:bg-[#14140F]/20"
      >
        {isProcessing ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
        Convert to PDF
      </button>
    </div>
  );
}
