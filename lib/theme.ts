// Site-wide design tokens. The chrome stays in ink-on-paper neutrals with a single accent;
// categories no longer get their own hues (they used to — five solid colours spread over
// every card, dot and chip, which is what made the site read as a template).
export const ink = "#14140F";
export const paper = "#FAF9F5";
/** The one accent: primary selection, links inside widgets, focus rings, "ok" states. */
export const accent = "#0E7A5F";

export const fonts = {
  display: { fontFamily: "var(--font-space-grotesk)" },
  body: { fontFamily: "var(--font-ibm-plex-sans)" },
  mono: { fontFamily: "var(--font-jetbrains-mono)" },
} as const;
