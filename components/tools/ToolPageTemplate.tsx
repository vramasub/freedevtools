import type { ReactNode } from "react";
import Link from "next/link";
import { guides } from "@/lib/guides-registry";
import type { ToolMeta } from "@/lib/tools-registry";
import { categoryLabels } from "@/lib/tools-registry";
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

export default function ToolPageTemplate({
  tool,
  intro,
  steps,
  faq,
  children,
}: ToolPageTemplateProps) {
  const relatedGuides = guides.filter((guide) => guide.relatedTools.includes(tool.slug));
  const bodyFont = { fontFamily: "var(--font-ibm-plex-sans)" };
  const displayFont = { fontFamily: "var(--font-space-grotesk)" };

  return (
    <div>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSoftwareApplicationSchema(tool)) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(tool)) }}
        />
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-[#14140F]/50"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          <Link href="/tools" className="transition-colors hover:text-[#14140F]">
            {categoryLabels[tool.category]}
          </Link>
          <span aria-hidden="true">/</span>
          <span>{tool.tag}</span>
        </nav>
        <h1 className="mt-2 text-3xl font-medium tracking-tight text-[#14140F]" style={displayFont}>
          {tool.title}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1" style={bodyFont}>
          <p className="text-base text-[#14140F]/80">{tool.summary}</p>
          <p className="flex items-center gap-2 text-sm text-[#0B6650]">
            <span className="h-2 w-2 rounded-sm bg-[#0E7A5F]" aria-hidden="true" />
            Stays on your device
          </p>
        </div>

        <div className="mt-6">{children}</div>

        <AdSlot slotId="tool-page-mid" className="my-10" />

        <section aria-labelledby="about-heading" className="mt-4 max-w-3xl">
          <h2 id="about-heading" className="text-xl font-medium text-[#14140F]" style={displayFont}>
            About this tool
          </h2>
          <p className="mt-3 text-base leading-7 text-[#14140F]/75" style={bodyFont}>
            {intro}
          </p>
          {relatedGuides.map((guide) => (
            <p key={guide.slug} className="mt-3 text-sm" style={bodyFont}>
              Read the guide:{" "}
              <Link href={`/guides/${guide.slug}`} className="font-medium text-[#0B6650] underline">
                {guide.title}
              </Link>
            </p>
          ))}
        </section>

        {steps.length > 0 && (
          <section aria-labelledby="how-it-works-heading" className="mt-10">
            <h2 id="how-it-works-heading" className="text-xl font-medium text-[#14140F]" style={displayFont}>
              How to use it
            </h2>
            <ol
              className="mt-4 max-w-3xl list-decimal space-y-2 pl-5 text-sm leading-6 text-[#14140F]/75 marker:text-[#14140F]/40"
              style={bodyFont}
            >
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
