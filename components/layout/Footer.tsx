import Link from "next/link";
import { categoryLabels, categoryOrder, getToolsByCategory } from "@/lib/tools-registry";
import { siteConfig } from "@/lib/site-config";
import { fonts } from "@/lib/theme";
import LogoMark from "./LogoMark";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/guides", label: "Guides" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms-of-service", label: "Terms of service" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#14140F]/10 bg-[#FAF9F5]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6" style={fonts.body}>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {categoryOrder.map((category) => (
            <div key={category}>
              <h3 className="text-sm font-medium text-[#14140F]">{categoryLabels[category]}</h3>
              <ul className="mt-3 space-y-2">
                {getToolsByCategory(category).map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="text-sm text-[#14140F]/55 transition-colors hover:text-[#14140F]"
                    >
                      {tool.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-medium text-[#14140F]">{siteConfig.name}</h3>
            <ul className="mt-3 space-y-2">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-[#14140F]/55 transition-colors hover:text-[#14140F]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex items-center gap-2 border-t border-[#14140F]/10 pt-6 text-sm text-[#14140F]/45">
          <LogoMark size={14} />
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
