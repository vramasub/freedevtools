import type { ReactNode } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import type { ToolMeta } from "@/lib/tools-registry";
import { categoryLabels } from "@/lib/tools-registry";
import { fonts } from "@/lib/theme";
import { buildBreadcrumbSchema, buildSoftwareApplicationSchema } from "@/lib/seo";
import FAQSection, { type FAQItem } from "@/components/tools/FAQSection";
import RelatedTools from "@/components/tools/RelatedTools";
import AdSlot from "@/components/layout/AdSlot";

interface ToolPageTemplateProps {
  tool: ToolMeta;
  intro: string;
  steps: string[];
  faq: FAQItem[];
  children: ReactNode;
}

// The tool comes first: title, one line of context, then the widget. The longer intro
// (kept for readers and search) moves below the tool under "About this tool".
export default function ToolPageTemplate({ tool, intro, steps, faq, children }: ToolPageTemplateProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSoftwareApplicationSchema(tool)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(tool)) }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#14140F]/50" style={fonts.mono}>
        <Link href="/tools" className="transition-colors hover:text-[#14140F]">
          {categoryLabels[tool.category]}
        </Link>
        <span aria-hidden="true">/</span>
        <span>{tool.tag}</span>
      </nav>
      <h1 className="mt-2 text-3xl font-medium tracking-tight text-[#14140F]" style={fonts.display}>
        {tool.title}
      </h1>
      <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#14140F]/65" style={fonts.body}>
        <span>{tool.blurb}</span>
        <span aria-hidden="true" className="text-[#14140F]/25">
          ·
        </span>
        <span className="flex items-center gap-1.5">
          <Lock size={14} strokeWidth={1.75} className="text-[#0E7A5F]" />
          Runs in your browser, nothing is uploaded
        </span>
      </p>

      <div className="mt-6">{children}</div>

      <div className="mt-16 max-w-3xl" style={fonts.body}>
        <section aria-labelledby="about-heading">
          <h2 id="about-heading" className="text-xl font-medium text-[#14140F]" style={fonts.display}>
            About this tool
          </h2>
          <p className="mt-3 text-base leading-7 text-[#14140F]/75">{intro}</p>
        </section>

        <AdSlot slotId="tool-page-mid" className="my-10" />

        {steps.length > 0 && (
          <section aria-labelledby="how-it-works-heading" className="mt-12">
            <h2 id="how-it-works-heading" className="text-xl font-medium text-[#14140F]" style={fonts.display}>
              How to use it
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-[#14140F]/75 marker:text-[#14140F]/40">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        )}

        <FAQSection items={faq} />
        <RelatedTools slug={tool.slug} />

        <AdSlot slotId="tool-page-bottom" className="mt-10" />
      </div>
    </div>
  );
}
