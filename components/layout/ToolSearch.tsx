"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { categoryLabels, tools } from "@/lib/tools-registry";
import { fonts } from "@/lib/theme";

function score(query: string, haystack: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  const h = haystack.toLowerCase();
  if (h.startsWith(q)) return 3;
  if (h.includes(q)) return 2;
  // Every word of the query appears somewhere ("pdf word" → PDF to Word).
  return q.split(/\s+/).every((w) => h.includes(w)) ? 1 : 0;
}

export default function ToolSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return tools;
    return tools
      .map((tool) => ({
        tool,
        // A hit on the tool's name outranks a hit only in its tag or description.
        s: Math.max(
          score(query, tool.shortTitle) * 2,
          score(query, `${tool.shortTitle} ${tool.tag} ${tool.title} ${tool.blurb}`)
        ),
      }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((r) => r.tool);
  }, [query]);

  // Opening always starts from a blank query; the input focuses itself via autoFocus.
  const openSearch = () => {
    setQuery("");
    setActive(0);
    setOpen(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) setOpen(false);
        else openSearch();
      } else if (e.key === "/" && !open) {
        const t = e.target as HTMLElement;
        if (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return;
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (slug: string) => {
    setOpen(false);
    router.push(`/tools/${slug}`);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active].slug);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openSearch}
        className="flex h-9 items-center gap-2 rounded-lg border border-[#14140F]/10 bg-white px-3 text-sm text-[#14140F]/55 transition-colors hover:border-[#14140F]/20 hover:text-[#14140F]/80 sm:w-64"
        aria-label="Search tools"
      >
        <Search size={16} strokeWidth={1.75} className="shrink-0" />
        <span className="hidden flex-1 text-left sm:block">Search tools</span>
        <kbd
          className="hidden rounded border border-[#14140F]/15 bg-[#FAF9F5] px-1.5 py-0.5 text-[11px] leading-none text-[#14140F]/55 sm:block"
          style={fonts.mono}
        >
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search tools">
          <div className="absolute inset-0 bg-[#14140F]/25" onClick={() => setOpen(false)} aria-hidden="true" />
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#14140F]/10 bg-white shadow-[0_24px_48px_-24px_rgba(20,20,15,0.35)]"
            style={fonts.body}
          >
            <div className="flex items-center gap-3 border-b border-[#14140F]/10 px-4">
              <Search size={16} strokeWidth={1.75} className="shrink-0 text-[#14140F]/45" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                autoFocus
                onKeyDown={onInputKey}
                placeholder="Search tools"
                className="h-12 flex-1 bg-transparent text-[15px] text-[#14140F] placeholder:text-[#14140F]/40 focus:outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls="tool-search-results"
                aria-activedescendant={results[active] ? `tool-search-${results[active].slug}` : undefined}
              />
              <kbd
                className="rounded border border-[#14140F]/15 bg-[#FAF9F5] px-1.5 py-0.5 text-[11px] leading-none text-[#14140F]/55"
                style={fonts.mono}
              >
                Esc
              </kbd>
            </div>
            <ul ref={listRef} id="tool-search-results" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-[#14140F]/55">No tool matches “{query}”</li>
              )}
              {results.map((tool, i) => (
                <li
                  key={tool.slug}
                  id={`tool-search-${tool.slug}`}
                  data-index={i}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setActive(i)}
                  onClick={() => go(tool.slug)}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 ${
                    i === active ? "bg-[#14140F]/5" : ""
                  }`}
                >
                  <span className="w-28 shrink-0 truncate text-xs text-[#14140F]/55" style={fonts.mono}>
                    {tool.tag}
                  </span>
                  <span className="flex-1 truncate text-sm text-[#14140F]">{tool.shortTitle}</span>
                  <span className="text-xs text-[#14140F]/40">{categoryLabels[tool.category]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
