import Link from "next/link";
import { getToolBySlug } from "@/lib/tools-registry";

const popular = ["csv-to-json", "json-formatter", "compress-png", "merge-pdf"].map(
  (slug) => getToolBySlug(slug)!
);

export default function NotFound() {
  return (
    <div className="bg-[#FAF9F5] px-4 py-16 text-[#14140F] sm:px-6">
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-medium tracking-tight" style={{ fontFamily: "var(--font-space-grotesk)" }}>
          Page not found
        </h1>
        <p className="mt-2 text-[#5C5B54]">Search for a tool above, or start with one of these</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {popular.map((tool) => (
            <li key={tool.slug}>
              <Link
                href={`/tools/${tool.slug}`}
                className="flex min-h-11 items-center rounded-lg border border-[#14140F]/15 bg-white px-4 text-sm font-medium"
              >
                {tool.shortTitle}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/" className="font-medium text-[#0B6650] underline">Go to the homepage</Link>
        </p>
      </div>
    </div>
  );
}
