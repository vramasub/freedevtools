import Link from "next/link";
import { tools } from "@/lib/tools-registry";
import { buildOrganizationSchema } from "@/lib/seo";
import { fonts } from "@/lib/theme";
import AdSlot from "@/components/layout/AdSlot";
import HeroDemo from "@/components/home/HeroDemo";
import ToolIndex from "@/components/tools/ToolIndex";

export default function Home() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildOrganizationSchema()) }}
      />
      <section className="border-b border-[#14140F]/10">
        <div className="mx-auto grid min-h-[calc(100svh-3.5rem-120px)] max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div>
            <h1
              className="text-4xl font-medium leading-[1.05] tracking-tight text-[#14140F] sm:text-6xl"
              style={fonts.display}
            >
              Convert anything.
              <br />
              Upload nothing.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-7 text-[#14140F]/70" style={fonts.body}>
              {tools.length} free tools for CSV, JSON, images and PDF that run in your browser. No
              server ever sees your file.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6" style={fonts.body}>
              <Link
                href="#tools"
                className="inline-flex h-11 items-center rounded-lg bg-[#14140F] px-5 text-sm font-medium text-[#FAF9F5] transition-colors hover:bg-[#14140F]/85"
              >
                Browse the tools
              </Link>
              <Link
                href="/guides"
                className="text-sm text-[#14140F]/65 underline decoration-[#14140F]/20 underline-offset-4 transition-colors hover:text-[#14140F] hover:decoration-[#14140F]/50"
              >
                Read the guides
              </Link>
            </div>
          </div>
          <HeroDemo />
        </div>
      </section>

      <div id="tools" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <ToolIndex />
        <AdSlot slotId="homepage-bottom" className="mt-12" />
      </div>
    </div>
  );
}
