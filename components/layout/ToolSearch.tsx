"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { categoryLabels, tools } from "@/lib/tools-registry";

export default function ToolSearch() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length
    ? tools.filter((t) => {
        const hay = `${t.title} ${t.shortTitle} ${t.tag} ${t.summary} ${categoryLabels[t.category]}`.toLowerCase();
        return words.every((word) => hay.includes(word));
      }).slice(0, 8)
    : [];

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const typing = target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
      const shortcut = (e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing);
      if (!shortcut) return;
      e.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function go(slug: string) {
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
    router.push(`/tools/${slug}`);
  }

  const expanded = open && words.length > 0;

  return (
    <div className="relative w-full">
      <Search size={16} className="pointer-events-none absolute left-3 top-3 text-[#5C5B54]" aria-hidden="true" />
      <input
        ref={inputRef}
        type="search"
        role="combobox"
        aria-label="Search tools"
        aria-expanded={expanded}
        aria-controls="tool-search-results"
        aria-activedescendant={expanded && results[active] ? `search-${results[active].slug}` : undefined}
        autoComplete="off"
        placeholder={`Search ${tools.length} tools`}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (!results.length) return;
            const step = e.key === "ArrowDown" ? 1 : -1;
            setActive((i) => (i + step + results.length) % results.length);
          } else if (e.key === "Enter" && results[active]) {
            e.preventDefault();
            go(results[active].slug);
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }}
        className="h-10 w-full rounded-lg border border-[#14140F]/15 bg-[#FAF9F5] pl-9 pr-3 text-sm text-[#14140F]"
      />
      {expanded && (
        <ul
          id="tool-search-results"
          role="listbox"
          className="absolute inset-x-0 top-12 z-50 rounded-xl border border-[#14140F]/10 bg-white p-1 shadow-lg"
        >
          {results.map((tool, i) => (
            <li
              key={tool.slug}
              id={`search-${tool.slug}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(tool.slug)}
              className={`cursor-pointer rounded-lg px-3 py-2 ${i === active ? "bg-[#14140F]/5" : ""}`}
            >
              <span className="block text-sm font-medium text-[#14140F]">{tool.shortTitle}</span>
              <span className="block text-xs text-[#5C5B54]">{tool.summary}</span>
            </li>
          ))}
          {results.length === 0 && (
            <li className="px-3 py-2 text-sm text-[#5C5B54]">No tool matches that search</li>
          )}
        </ul>
      )}
    </div>
  );
}
