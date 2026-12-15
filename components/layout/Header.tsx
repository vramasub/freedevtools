"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { useSidebar } from "./SidebarContext";
import Logo from "./Logo";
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
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-[#14140F] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 sm:px-6 lg:h-16 lg:flex-nowrap">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#14140F] hover:bg-[#14140F]/5 lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} />
          </button>
          <Link href="/" aria-label={`${siteConfig.name} home`} className="flex min-h-11 items-center">
            <Logo />
          </Link>
        </div>

        <div className="order-last w-full lg:order-none lg:max-w-md">
          <ToolSearch />
        </div>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-[#14140F]/80 hover:text-[#14140F]">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
