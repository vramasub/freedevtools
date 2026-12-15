import Link from "next/link";
import { categoryLabels, categoryOrder, getToolsByCategory } from "@/lib/tools-registry";
import { fonts } from "@/lib/theme";

// The catalogue of every tool, used by the homepage and /tools. Rows, not cards: with 34
// tools an index scans faster than a wall of equal tiles, and uneven category sizes don't
// leave orphaned cards at the end of a grid.
export default function ToolIndex({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <div className="space-y-12" style={fonts.body}>
      {categoryOrder.map((category) => {
        const items = getToolsByCategory(category);
        return (
          <section key={category} className="grid gap-4 lg:grid-cols-[200px_1fr] lg:gap-8">
            <div className="flex items-baseline gap-3 lg:block">
              <Heading className="text-lg font-medium text-[#14140F]" style={fonts.display}>
                {categoryLabels[category]}
              </Heading>
              <p className="text-xs tabular-nums text-[#14140F]/45 lg:mt-1" style={fonts.mono}>
                {items.length} tools
              </p>
            </div>
            <ul className="grid border-t border-[#14140F]/10 sm:grid-cols-2 sm:gap-x-8">
              {items.map((tool) => (
                <li key={tool.slug} className="border-b border-[#14140F]/10">
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="group -mx-3 flex h-full flex-col gap-1 rounded-lg px-3 py-4 transition-colors hover:bg-white"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-medium text-[#14140F]">{tool.shortTitle}</span>
                      <span className="shrink-0 text-xs text-[#14140F]/45 transition-colors group-hover:text-[#0E7A5F]" style={fonts.mono}>
                        {tool.tag}
                      </span>
                    </span>
                    <span className="text-sm leading-6 text-[#14140F]/60">{tool.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
