import { siteConfig } from "@/lib/site-config";

export default function Logo() {
  const [stem, ...suffix] = siteConfig.name.split(".");
  return (
    <span className="flex items-center gap-2.5 text-[#14140F]">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8 4H4v16h4M16 4h4v16h-4" stroke="currentColor" strokeWidth="2.2" />
        <rect x="9" y="9" width="6" height="6" rx="1" fill="#0E7A5F" />
      </svg>
      <span className="text-lg font-semibold tracking-tight" style={{ fontFamily: "var(--font-space-grotesk)" }}>
        {stem}
        <span className="font-normal text-[#5C5B54]">.{suffix.join(".")}</span>
      </span>
    </span>
  );
}
