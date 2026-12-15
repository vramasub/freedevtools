"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { fonts } from "@/lib/theme";
import { useSidebar } from "./SidebarContext";
import LogoMark from "./LogoMark";
import ToolSearch from "./ToolSearch";

const links = [
  { href: "/tools", label: "All tools" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const { setMobileOpen } = useSidebar();

  return (
    <header className="sticky top-0 z-40 border-b border-[#14140F]/10 bg-[#FAF9F5]/90 backdrop-blur">
      <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-6" style={fonts.body}>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="-ml-2 inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#14140F]/70 transition-colors hover:bg-[#14140F]/5 lg:hidden"
            aria-label="Open tools menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={18} strokeWidth={1.75} />
          </button>
          <Link href="/" className="flex items-center gap-2 text-[#14140F]">
            <LogoMark size={18} />
            <span className="text-[17px] font-medium tracking-tight" style={fonts.display}>
              {siteConfig.name}
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-[#14140F]/65 transition-colors hover:text-[#14140F]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <ToolSearch />
        </div>
      </div>
    </header>
  );
}
