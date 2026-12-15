"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import { categoryLabels, categoryOrder, getToolsByCategory, type ToolCategory } from "@/lib/tools-registry";
import { fonts } from "@/lib/theme";
import { toolIcons } from "@/lib/tool-icons";
import { useSidebar } from "./SidebarContext";

const categories = categoryOrder;

function activeCategoryFor(pathname: string): ToolCategory | null {
  if (!pathname.startsWith("/tools/")) return null;
  const slug = pathname.split("/")[2];
  return categories.find((category) => getToolsByCategory(category).some((t) => t.slug === slug)) ?? null;
}

export default function Sidebar() {
  const pathname = usePathname();
  const { mobileOpen, setMobileOpen } = useSidebar();
  const activeCategory = activeCategoryFor(pathname);
  // Only the category containing the current tool starts expanded, keeping the panel
  // compact — that's the whole point of making the headings collapsible.
  const [openCategories, setOpenCategories] = useState<Set<ToolCategory>>(
    () => new Set(activeCategory ? [activeCategory] : [])
  );

  const toggleCategory = (category: ToolCategory) => {
    setOpenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });
  };

  const nav = (
    <nav className="space-y-1 p-3" style={fonts.body}>
      {categories.map((category) => {
        const isOpen = openCategories.has(category);
        return (
          <div key={category}>
            <button
              type="button"
              onClick={() => toggleCategory(category)}
              aria-expanded={isOpen}
              className="flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2 text-left text-sm font-medium text-[#14140F] transition-colors hover:bg-[#14140F]/5"
            >
              <span>{categoryLabels[category]}</span>
              <span className="flex items-center gap-2">
                <span className="text-xs tabular-nums text-[#14140F]/40" style={fonts.mono}>
                  {getToolsByCategory(category).length}
                </span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.75}
                  className={`shrink-0 text-[#14140F]/40 transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </span>
            </button>
            {isOpen && (
              <ul className="space-y-0.5 pb-2 pt-0.5">
                {getToolsByCategory(category).map((tool) => {
                  const Icon = toolIcons[tool.icon];
                  const isActive = pathname === `/tools/${tool.slug}`;
                  return (
                    <li key={tool.slug}>
                      <Link
                        href={`/tools/${tool.slug}`}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex h-8 items-center gap-2.5 rounded-lg px-2 text-sm transition-colors ${
                          isActive
                            ? "bg-white font-medium text-[#14140F] shadow-[inset_0_0_0_1px_rgba(20,20,15,0.08)]"
                            : "text-[#14140F]/65 hover:bg-[#14140F]/5 hover:text-[#14140F]"
                        }`}
                      >
                        <Icon size={16} strokeWidth={1.5} className={`shrink-0 ${isActive ? "text-[#0E7A5F]" : "text-[#14140F]/40"}`} />
                        {tool.shortTitle}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}

      <div className="mt-3 space-y-0.5 border-t border-[#14140F]/10 pt-3">
        {[
          { href: "/tools", label: "All tools" },
          { href: "/guides", label: "Guides" },
          { href: "/about", label: "About" },
          { href: "/contact", label: "Contact" },
          { href: "/privacy-policy", label: "Privacy policy" },
          { href: "/terms-of-service", label: "Terms of service" },
        ].map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setMobileOpen(false)}
            className="flex h-8 items-center rounded-lg px-2 text-sm text-[#14140F]/65 transition-colors hover:bg-[#14140F]/5 hover:text-[#14140F]"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );

  return (
    <>
      {/* The homepage lists every tool in its own index, so the sidebar would only repeat it. */}
      {pathname !== "/" && (
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r border-[#14140F]/10 lg:block">
          {nav}
        </aside>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#14140F]/25"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-[#FAF9F5] shadow-[0_0_48px_rgba(20,20,15,0.18)]">
            <div className="flex items-center justify-between border-b border-[#14140F]/10 p-4">
              <span className="text-sm font-medium text-[#14140F]" style={fonts.display}>
                Tools
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#14140F]/60 transition-colors hover:bg-[#14140F]/5"
              >
                <X size={18} strokeWidth={1.75} />
              </button>
            </div>
            {nav}
          </aside>
        </div>
      )}
    </>
  );
}
