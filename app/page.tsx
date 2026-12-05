import type { Metadata } from "next";
import Link from "next/link";
import { categoryLabels, categoryOrder, getToolBySlug, getToolsByCategory, tools } from "@/lib/tools-registry";
import { categoryTheme } from "@/lib/theme";
import { buildOrganizationSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import AdSlot from "@/components/layout/AdSlot";
import CsvDemo from "@/components/home/CsvDemo";

export const metadata: Metadata = { alternates: { canonical: siteConfig.url } };

const popular = [
  "csv-to-json",
  "json-formatter",
  "compress-png",
  "merge-pdf",
  "jwt-decoder",
  "base64-encode-decode",
].map((slug) => getToolBySlug(slug)!);

const displayFont = { fontFamily: "var(--font-space-grotesk)" };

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
              className="inline-flex h-12 items-center rounded-lg bg-[#14140F] px-5 text-sm font-semibold text-white hover:bg-[#14140F]/85"
            >
              Convert a CSV
            </Link>
            <span className="flex items-center gap-2 text-sm text-[#0B6650]">
              <span className="h-2 w-2 rounded-sm bg-[#0E7A5F]" aria-hidden="true" />
              Stays on your device
            </span>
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
                  className="block h-full rounded-xl border border-[#14140F]/10 bg-white px-5 py-4 hover:border-[#0E7A5F]"
                >
                  <span className="block font-semibold">{tool.shortTitle}</span>
                  <span className="mt-1 block text-sm text-[#5C5B54]">{tool.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-medium" style={displayFont}>All {tools.length} tools</h2>
          {categoryOrder.map((category) => (
            <div key={category} className="mt-4 border-t border-[#14140F]/10 pt-4">
              <h3 className="flex items-center gap-2.5 text-sm font-semibold">
                <span className={`h-1.5 w-1.5 rounded-full ${categoryTheme[category].gradient}`} />
                {categoryLabels[category]}
              </h3>
              <ul className="mt-2 grid grid-cols-2 gap-1 sm:grid-cols-3 xl:grid-cols-5">
                {getToolsByCategory(category).map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/tools/${tool.slug}`}
                      title={tool.summary}
                      className="flex min-h-11 items-center rounded-lg px-3 text-sm hover:bg-[#14140F]/5"
                    >
                      {tool.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <AdSlot slotId="homepage-bottom" className="mt-10" />
      </div>
    </div>
  );
}
