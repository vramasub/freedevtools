import type { Metadata } from "next";
import Link from "next/link";
import { getToolBySlug, tools } from "@/lib/tools-registry";
import { fonts } from "@/lib/theme";
import { buildOrganizationSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import AdSlot from "@/components/layout/AdSlot";
import CsvDemo from "@/components/home/CsvDemo";
import ToolIndex from "@/components/tools/ToolIndex";

export const metadata: Metadata = { alternates: { canonical: siteConfig.url } };

const popular = [
  "csv-to-json",
  "json-formatter",
  "compress-png",
  "merge-pdf",
  "jwt-decoder",
  "base64-encode-decode",
].map((slug) => getToolBySlug(slug)!);

const displayFont = fonts.display;

export default function Home() {
  return (
    <div className="bg-[#FAF9F5] text-[#14140F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildOrganizationSchema()) }}
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 xl:grid-cols-2 xl:items-center">
        <div>
          <h1 className="text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl" style={displayFont}>
            Convert your files. Upload nothing
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-7 text-[#14140F]/75">
            {tools.length} free tools for CSV, JSON, images and PDF that run in your browser
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/tools/csv-to-json"
              className="inline-flex h-12 items-center rounded-lg bg-[#14140F] px-5 text-sm font-medium text-[#FAF9F5] transition-colors hover:bg-[#14140F]/85"
            >
              Convert a CSV
            </Link>
          </div>
        </div>
        <CsvDemo />
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <section>
          <h2 className="text-xl font-medium" style={displayFont}>Popular tools</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {popular.map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="group block h-full rounded-xl border border-[#14140F]/10 bg-white px-5 py-4 transition-colors hover:border-[#14140F]/25"
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-medium">{tool.shortTitle}</span>
                    <span className="shrink-0 text-xs text-[#14140F]/45 transition-colors group-hover:text-[#0E7A5F]" style={fonts.mono}>
                      {tool.tag}
                    </span>
                  </span>
                  <span className="mt-1 block text-sm text-[#5C5B54]">{tool.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="text-xl font-medium" style={displayFont}>All {tools.length} tools</h2>
          <div className="mt-8">
            <ToolIndex headingLevel="h3" />
          </div>
        </section>

        <AdSlot slotId="homepage-bottom" className="mt-10" />
      </div>
    </div>
  );
}
