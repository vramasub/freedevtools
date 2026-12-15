import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/guides-registry";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Guides",
  description:
    "Plain-English explanations of the formats and concepts behind our tools — CSV vs JSON, Base64, UUIDs, and more.",
  path: "/guides",
});

export default function GuidesIndexPage() {
  const displayFont = { fontFamily: "var(--font-space-grotesk)" };
  const bodyFont = { fontFamily: "var(--font-ibm-plex-sans)" };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6" style={bodyFont}>
      <h1 className="text-3xl font-medium tracking-tight text-[#14140F]" style={displayFont}>
        Guides
      </h1>
      <p className="mt-2 text-[#14140F]/70">
        Plain-English explanations of the formats and concepts behind our tools — not marketing
        copy, just what you actually need to know to make the right call.
      </p>

      <ul className="mt-10 border-t border-[#14140F]/10">
        {guides.map((guide) => (
          <li key={guide.slug} className="border-b border-[#14140F]/10">
            <Link
              href={`/guides/${guide.slug}`}
              className="group -mx-3 block rounded-lg px-3 py-5 transition-colors hover:bg-white"
            >
              <h2 className="text-lg font-medium text-[#14140F] transition-colors group-hover:text-[#0E7A5F]" style={displayFont}>
                {guide.title}
              </h2>
              <p className="mt-1 text-sm leading-6 text-[#14140F]/65">{guide.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
