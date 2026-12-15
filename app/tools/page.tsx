import type { Metadata } from "next";
import { tools } from "@/lib/tools-registry";
import { buildPageMetadata } from "@/lib/seo";
import { fonts } from "@/lib/theme";
import ToolIndex from "@/components/tools/ToolIndex";

export const metadata: Metadata = buildPageMetadata({
  title: "All Tools",
  description: "Browse every free, browser-based developer tool: data converters, image tools, and PDF tools.",
  path: "/tools",
});

export default function ToolsIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-medium tracking-tight text-[#14140F]" style={fonts.display}>
        All tools
      </h1>
      <p className="mt-3 max-w-2xl text-[#14140F]/70" style={fonts.body}>
        {tools.length} tools, each running entirely in your browser. Nothing you open here is sent
        to a server.
      </p>
      <div className="mt-12">
        <ToolIndex />
      </div>
    </div>
  );
}
