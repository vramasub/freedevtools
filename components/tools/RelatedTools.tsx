import Link from "next/link";
import { getRelatedTools, getToolBySlug } from "@/lib/tools-registry";
import { fonts } from "@/lib/theme";

export default function RelatedTools({ slug }: { slug: string }) {
  const related = getRelatedTools(slug);
  const current = getToolBySlug(slug);
  if (related.length === 0 || !current) return null;

  return (
    <section aria-labelledby="related-heading" className="mt-12">
      <h2 id="related-heading" className="text-xl font-medium text-[#14140F]" style={fonts.display}>
        Related tools
      </h2>
      <ul className="mt-4 grid border-t border-[#14140F]/10 sm:grid-cols-2 sm:gap-x-8" style={fonts.body}>
        {related.map((tool) => (
          <li key={tool.slug} className="border-b border-[#14140F]/10">
            <Link
              href={`/tools/${tool.slug}`}
              className="group -mx-3 flex items-baseline justify-between gap-3 rounded-lg px-3 py-3 text-sm transition-colors hover:bg-white"
            >
              <span className="font-medium text-[#14140F]">{tool.shortTitle}</span>
              <span className="text-xs text-[#14140F]/45 transition-colors group-hover:text-[#0E7A5F]" style={fonts.mono}>
                {tool.tag}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
