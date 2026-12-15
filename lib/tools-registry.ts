export type ToolCategory = "data" | "text" | "image" | "pdf" | "utility";

export interface ToolMeta {
  slug: string;
  title: string;
  shortTitle: string;
  /** Short mono label for the formats a tool works on, e.g. "csv → json". */
  tag: string;
  description: string;
  /** One plain line, used above the tool, on the homepage and in search. */
  summary: string;
  category: ToolCategory;
  icon: string;
}

export const categoryLabels: Record<ToolCategory, string> = {
  data: "Data",
  text: "Text",
  image: "Images",
  pdf: "PDF",
  utility: "Developer utilities",
};

// Single source of truth for the order categories appear in the homepage, tools index,
// sidebar, and footer — imported by all of them so a new category can't be missed in one.
export const categoryOrder: ToolCategory[] = ["data", "text", "image", "pdf", "utility"];

export const tools: ToolMeta[] = [
  {
    slug: "csv-to-json",
    summary: "Turn spreadsheet rows into a JSON array",
    title: "CSV to JSON Converter",
    shortTitle: "CSV to JSON",
    tag: "csv → json",
    description:
      "Free CSV to JSON converter — convert CSV to JSON online instantly, with no upload and no signup. Runs entirely in your browser.",
    category: "data",
    icon: "table",
  },
  {
    slug: "json-to-csv",
    summary: "Turn a JSON array into a spreadsheet file",
    title: "JSON to CSV Converter",
    shortTitle: "JSON to CSV",
    tag: "json → csv",
    description:
      "Free JSON to CSV converter online. Turn a JSON array into a CSV file for Excel or Google Sheets — no upload, no signup required.",
    category: "data",
    icon: "table",
  },
  {
    slug: "json-to-yaml",
    summary: "Rewrite JSON as readable YAML",
    title: "JSON to YAML Converter",
    shortTitle: "JSON to YAML",
    tag: "json → yaml",
    description:
      "Free JSON to YAML converter online. Convert JSON to clean YAML for Kubernetes configs and config files, entirely in your browser.",
    category: "data",
    icon: "braces",
  },
  {
    slug: "yaml-to-json",
    summary: "Turn YAML config into JSON",
    title: "YAML to JSON Converter",
    shortTitle: "YAML to JSON",
    tag: "yaml → json",
    description:
      "Free YAML to JSON converter online. Convert YAML config files to JSON for scripts and APIs — no upload, processed in your browser.",
    category: "data",
    icon: "braces",
  },
  {
    slug: "xml-to-json",
    summary: "Turn XML documents into JSON",
    title: "XML to JSON Converter",
    shortTitle: "XML to JSON",
    tag: "xml → json",
    description:
      "Free XML to JSON converter online, with attributes preserved. No upload required — conversion happens entirely in your browser.",
    category: "data",
    icon: "code",
  },
  {
    slug: "json-to-xml",
    summary: "Turn JSON objects into XML",
    title: "JSON to XML Converter",
    shortTitle: "JSON to XML",
    tag: "json → xml",
    description:
      "Free JSON to XML converter online. Turn JSON objects into well-formed XML documents instantly, entirely client-side.",
    category: "data",
    icon: "code",
  },
  {
    slug: "json-formatter",
    summary: "Tidy, minify and check JSON",
    title: "JSON Formatter & Validator",
    shortTitle: "JSON Formatter",
    tag: "json",
    description:
      "Free online JSON formatter and validator. Format, beautify, and minify JSON with syntax highlighting and instant error detection.",
    category: "data",
    icon: "braces",
  },
  {
    slug: "compress-png",
    summary: "Make PNG screenshots and icons smaller",
    title: "Compress PNG",
    shortTitle: "Compress PNG",
    tag: "png ↓",
    description:
      "Compress PNG online for free without losing quality. Shrink PNG file size instantly in your browser — no upload required.",
    category: "image",
    icon: "image",
  },
  {
    slug: "compress-jpg",
    summary: "Make JPG photos smaller",
    title: "Compress JPG",
    shortTitle: "Compress JPG",
    tag: "jpg ↓",
    description:
      "Compress JPG online for free. Reduce JPG/JPEG file size for faster websites and smaller uploads — processed entirely on your device.",
    category: "image",
    icon: "image",
  },
  {
    slug: "resize-image",
    summary: "Change the width and height of an image",
    title: "Resize Image",
    shortTitle: "Resize Image",
    tag: "w × h",
    description:
      "Resize images online for free — PNG, JPG, or WebP. Set exact dimensions or a scale percentage, right in your browser.",
    category: "image",
    icon: "image",
  },
  {
    slug: "png-to-webp",
    summary: "Convert PNG images to WebP",
    title: "PNG to WebP Converter",
    shortTitle: "PNG to WebP",
    tag: "png → webp",
    description:
      "Free PNG to WebP converter online. Convert PNG images to the smaller WebP format without losing transparency.",
    category: "image",
    icon: "image",
  },
  {
    slug: "jpg-to-webp",
    summary: "Convert JPG images to WebP",
    title: "JPG to WebP Converter",
    shortTitle: "JPG to WebP",
    tag: "jpg → webp",
    description:
      "Free JPG to WebP converter online. Convert JPG/JPEG photos to WebP for smaller file sizes and faster page loads.",
    category: "image",
    icon: "image",
  },
  {
    slug: "webp-to-png",
    summary: "Convert WebP images to PNG",
    title: "WebP to PNG Converter",
    shortTitle: "WebP to PNG",
    tag: "webp → png",
    description:
      "Free WebP to PNG converter online. Convert WebP images back to universally-supported PNG format instantly.",
    category: "image",
    icon: "image",
  },
  {
    slug: "image-converter",
    summary: "Switch images between common formats",
    title: "Image Format Converter",
    shortTitle: "Image Converter",
    tag: "png · jpg · webp",
    description:
      "Free online image converter — PNG, JPG, and WebP, any direction. Convert images instantly in your browser, no upload needed.",
    category: "image",
    icon: "image",
  },
  {
    slug: "merge-pdf",
    summary: "Combine several PDFs into one",
    title: "Merge PDF Files",
    shortTitle: "Merge PDF",
    tag: "pdf + pdf",
    description:
      "Merge PDF files online for free, no watermark. Combine multiple PDFs into one document in your chosen order — no upload required.",
    category: "pdf",
    icon: "file-text",
  },
  {
    slug: "split-pdf",
    summary: "Pull pages out of a PDF",
    title: "Split PDF",
    shortTitle: "Split PDF",
    tag: "pdf → pages",
    description:
      "Split PDF online for free. Extract pages or split a PDF into individual files, downloaded as a zip — no upload required.",
    category: "pdf",
    icon: "file-text",
  },
  {
    slug: "images-to-pdf",
    summary: "Put images into a single PDF",
    title: "Images to PDF",
    shortTitle: "Images to PDF",
    tag: "jpg → pdf",
    description:
      "Free images to PDF converter online. Combine JPG or PNG images into a single PDF document in your chosen order.",
    category: "pdf",
    icon: "file-text",
  },
  {
    slug: "word-to-pdf",
    summary: "Turn a Word document into a PDF",
    title: "Word to PDF Converter",
    shortTitle: "Word to PDF",
    tag: "docx → pdf",
    description:
      "Free Word to PDF converter, no signup. Convert .docx to PDF with real selectable text, formatting, tables, and images.",
    category: "pdf",
    icon: "file-text",
  },
  {
    slug: "pdf-to-word",
    summary: "Turn a PDF into an editable Word file",
    title: "PDF to Word Converter",
    shortTitle: "PDF to Word",
    tag: "pdf → docx",
    description:
      "Free PDF to Word converter online. Convert PDF to an editable .docx document with headings, tables, and images reconstructed.",
    category: "pdf",
    icon: "file-text",
  },
  {
    slug: "uuid-generator",
    summary: "Create unique identifiers",
    title: "UUID Generator",
    shortTitle: "UUID Generator",
    tag: "uuid v4",
    description:
      "Free UUID generator online. Generate random v4 UUIDs instantly, one or many at a time, right in your browser.",
    category: "utility",
    icon: "fingerprint",
  },
  {
    slug: "hash-generator",
    summary: "Calculate checksums for text and files",
    title: "Hash Generator",
    shortTitle: "Hash Generator",
    tag: "sha-256",
    description:
      "Free online hash generator — MD5, SHA-1, SHA-256, and SHA-512. Generate a file checksum or text hash instantly in your browser.",
    category: "utility",
    icon: "hash",
  },
  {
    slug: "base64-encode-decode",
    summary: "Convert text to Base64 and back",
    title: "Base64 Encode / Decode",
    shortTitle: "Base64 Encode/Decode",
    tag: "base64",
    description:
      "Free Base64 encoder and decoder online. Encode text to Base64 or decode Base64 to plain text, entirely client-side.",
    category: "utility",
    icon: "binary",
  },
  {
    slug: "jwt-decoder",
    summary: "Read the contents of a token",
    title: "JWT Decoder",
    shortTitle: "JWT Decoder",
    tag: "jwt",
    description:
      "Free JWT decoder online, no server required. Decode a JSON Web Token to inspect its header and payload instantly.",
    category: "utility",
    icon: "key-round",
  },
  {
    slug: "regex-tester",
    summary: "Try a regular expression against sample text",
    title: "Regex Tester",
    shortTitle: "Regex Tester",
    tag: "/regex/",
    description:
      "Free online regex tester. Test JavaScript regular expressions against sample text with live match highlighting and capture groups.",
    category: "utility",
    icon: "regex",
  },
  {
    slug: "log-analyzer",
    summary: "Find patterns and errors in log files",
    title: "Log Analyzer",
    shortTitle: "Log Analyzer",
    tag: ".log",
    description:
      "Free online log analyzer — search log files or stack traces for keywords, entirely in your browser. No upload, no signup.",
    category: "utility",
    icon: "file-search",
  },
  {
    slug: "word-counter",
    summary: "Count words and characters",
    title: "Word & Character Counter",
    shortTitle: "Word Counter",
    tag: "words",
    description:
      "Free online word and character counter. Count words, characters, sentences, and paragraphs instantly as you type — no signup, runs in your browser.",
    category: "text",
    icon: "type",
  },
  {
    slug: "case-converter",
    summary: "Change text between upper, lower and other cases",
    title: "Case Converter",
    shortTitle: "Case Converter",
    tag: "Aa → aa",
    description:
      "Free online case converter. Convert text to UPPERCASE, lowercase, Title Case, camelCase, snake_case, and more — instantly in your browser.",
    category: "text",
    icon: "case-sensitive",
  },
  {
    slug: "lorem-ipsum-generator",
    summary: "Create placeholder text",
    title: "Lorem Ipsum Generator",
    shortTitle: "Lorem Ipsum",
    tag: "lorem",
    description:
      "Free Lorem Ipsum generator. Create placeholder text by paragraphs, sentences, or words for mockups and designs — copy with one click.",
    category: "text",
    icon: "pilcrow",
  },
  {
    slug: "password-generator",
    summary: "Create strong random passwords",
    title: "Password Generator",
    shortTitle: "Password Generator",
    tag: "••••",
    description:
      "Free secure password generator. Create strong random passwords with custom length and character sets — generated in your browser, never sent anywhere.",
    category: "utility",
    icon: "lock",
  },
  {
    slug: "color-picker",
    summary: "Pick a colour and copy its codes",
    title: "Color Picker & HEX to RGB Converter",
    shortTitle: "Color Picker",
    tag: "#hex",
    description:
      "Free color picker and HEX to RGB converter. Pick a color and get its HEX, RGB, and HSL values instantly — great for design and CSS.",
    category: "utility",
    icon: "palette",
  },
  {
    slug: "unix-timestamp-converter",
    summary: "Convert timestamps to dates and back",
    title: "Unix Timestamp Converter",
    shortTitle: "Unix Timestamp",
    tag: "epoch",
    description:
      "Free Unix timestamp converter. Convert epoch time to a human-readable date and back, in local time or UTC — instant, runs in your browser.",
    category: "utility",
    icon: "clock",
  },
  {
    slug: "time-zone-converter",
    summary: "Compare times across time zones",
    title: "Time Zone Converter & Meeting Planner",
    shortTitle: "Time Zone Converter",
    tag: "utc ±",
    description:
      "Free time zone converter and meeting planner. Drag a timeline to convert time between cities, see everyone's working hours at a glance — handles daylight saving automatically.",
    category: "utility",
    icon: "globe",
  },
  {
    slug: "qr-code-generator",
    summary: "Make a QR code from a link or text",
    title: "QR Code Generator",
    shortTitle: "QR Code Generator",
    tag: "qr",
    description:
      "Free QR code generator online. Turn any URL or text into a downloadable QR code — PNG or SVG, custom colors and size, entirely in your browser.",
    category: "utility",
    icon: "qr-code",
  },
  {
    slug: "url-encoder-decoder",
    summary: "Encode or decode text for web addresses",
    title: "URL Encoder / Decoder",
    shortTitle: "URL Encode/Decode",
    tag: "%20",
    description:
      "Free online URL encoder and decoder. Percent-encode text for safe use in URLs, or decode an encoded URL back to plain text — entirely client-side.",
    category: "utility",
    icon: "link",
  },
];

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function getToolsByCategory(category: ToolCategory): ToolMeta[] {
  return tools.filter((tool) => tool.category === category);
}

export function getRelatedTools(slug: string, limit = 4): ToolMeta[] {
  const current = getToolBySlug(slug);
  if (!current) return [];
  return tools
    .filter((tool) => tool.category === current.category && tool.slug !== slug)
    .slice(0, limit);
}
