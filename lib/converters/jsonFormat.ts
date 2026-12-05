function describeError(text: string, message: string): string {
  // Newer engines already include the line and column.
  if (/line \d+/i.test(message)) return message;
  const match = message.match(/position (\d+)/i);
  if (!match) return message;
  const pos = Number(match[1]);
  const upToPos = text.slice(0, pos);
  const line = upToPos.split("\n").length;
  const column = pos - upToPos.lastIndexOf("\n");
  return `${message} (line ${line}, column ${column})`;
}

function validate(jsonText: string): string {
  const trimmed = jsonText.trim();
  if (!trimmed) {
    throw new Error("Paste or upload some JSON first.");
  }
  try {
    JSON.parse(trimmed);
  } catch (err) {
    throw new Error(describeError(trimmed, (err as Error).message));
  }
  return trimmed;
}

// Rewrites only the whitespace between tokens. Re-serialising parsed values would round
// large integers (12345678901234567890) and rewrite numbers such as 1.50 or 1e3.
function reflow(json: string, indent: number): string {
  const tokens = json.match(/"(?:\\.|[^"\\])*"|[{}\[\],:]|[^\s{}\[\],:"]+/g) ?? [];
  const pretty = indent > 0;
  const newline = (depth: number) => (pretty ? "\n" + " ".repeat(depth * indent) : "");
  const out: string[] = [];
  let depth = 0;

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === "{" || t === "[") {
      const close = t === "{" ? "}" : "]";
      if (tokens[i + 1] === close) {
        out.push(t, close);
        i++;
      } else {
        out.push(t, newline(++depth));
      }
    } else if (t === "}" || t === "]") {
      out.push(newline(--depth), t);
    } else if (t === ",") {
      out.push(t, newline(depth));
    } else if (t === ":") {
      out.push(pretty ? ": " : ":");
    } else {
      out.push(t);
    }
  }
  return out.join("");
}

export function formatJson(jsonText: string, indent = 2): string {
  return reflow(validate(jsonText), indent);
}

export function minifyJson(jsonText: string): string {
  return reflow(validate(jsonText), 0);
}
