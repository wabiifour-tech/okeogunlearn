import katex from "katex";

/**
 * Renders text that may contain $...$ inline math using KaTeX (server-side,
 * no client JS). Used across CBT questions, explanations and Memory Box.
 */
export function MathText({ text, className }: { text: string; className?: string }) {
  const segments = text.split(/(\$[^$]+\$)/g);
  const html = segments
    .map((seg) => {
      if (seg.startsWith("$") && seg.endsWith("$") && seg.length > 2) {
        try {
          return katex.renderToString(seg.slice(1, -1), { throwOnError: false, output: "html" });
        } catch {
          return seg.replace(/\$/g, "");
        }
      }
      return seg.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    })
    .join("");
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
