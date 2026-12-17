/**
 * Phase 4 — Certificate PDF generator.
 * A self-contained, dependency-free PDF writer (PDF 1.4, base-14 fonts,
 * landscape A4 842×595pt). Produces a branded OKE OGUN LEARN certificate:
 * double border, title band, student name, course, completion %, serial,
 * issue date, verification code and signature line.
 * All text is Latin-1 (WinAnsiEncoding) — no font embedding required.
 */

// Brand palette (matches Tailwind tokens in globals.css)
const NAVY = "0.043 0.122 0.302"; // #0B1F4D
const TEAL = "0.031 0.651 0.651"; // #08A6A6
const GOLD = "0.961 0.620 0.043"; // #F59E0B
const SLATE = "0.28 0.33 0.41";

function esc(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

type TextOpts = {
  x: number;
  y: number;
  size: number;
  font?: "F1" | "F2" | "F3"; // Helvetica | Helvetica-Bold | Times-Italic
  color?: string;
  align?: "left" | "center";
};

function text(t: string, o: TextOpts): string {
  const font = o.font ?? "F1";
  const color = o.color ?? "0 0 0";
  const body = esc(t);
  if (o.align === "center") {
    // centered: approximate width = 0.5 * size * char-count * 0.55 (Helvetica avg)
    // We instead use Tf/TJ with a computed translate — simplest correct approach
    // is to compute approximate width and shift x. Helvetica avg glyph ≈ 0.5em.
    const approxW = t.length * o.size * 0.5;
    const cx = o.x - approxW / 2;
    return `BT /${font} ${o.size} Tf ${color} rg 1 0 0 1 ${cx.toFixed(2)} ${o.y.toFixed(2)} Tm (${body}) Tj ET\n`;
  }
  return `BT /${font} ${o.size} Tf ${color} rg 1 0 0 1 ${o.x.toFixed(2)} ${o.y.toFixed(2)} Tm (${body}) Tj ET\n`;
}

function rect(x: number, y: number, w: number, h: number, color: string, lineWidth = 1, stroke = false): string {
  const op = stroke ? "S" : "f";
  return `${stroke ? `${color} RG` : `${color} rg`} ${lineWidth} w ${x} ${y} ${w} ${h} re ${op}\n`;
}

function line(x1: number, y1: number, x2: number, y2: number, color: string, lw = 1): string {
  return `${color} RG ${lw} w ${x1} ${y1} m ${x2} ${y2} l S\n`;
}

export type CertificateData = {
  studentName: string;
  courseName: string;
  completionPct: number;
  serial: string;
  verifyCode: string;
  issuedAt: Date;
};

export function buildCertificatePdf(d: CertificateData): Buffer {
  // Page: landscape A4
  const W = 842, H = 595;
  const M = 40; // outer margin

  const dateStr = d.issuedAt.toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" });

  let c = "";
  // Background
  c += rect(0, 0, W, H, "1 1 1");
  // Outer navy border + inner gold keyline
  c += rect(M, M, W - 2 * M, H - 2 * M, NAVY, 3, true);
  c += rect(M + 8, M + 8, W - 2 * M - 16, H - 2 * M - 16, GOLD, 1, true);
  c += rect(M + 14, M + 14, W - 2 * M - 28, H - 2 * M - 28, NAVY, 0.75, true);

  // Header band
  c += text("OKE OGUN LEARN", { x: W / 2, y: H - 118, size: 30, font: "F2", color: NAVY, align: "center" });
  c += text("WAEC  ·  NECO  ·  SS1-SS3 EXAMINATION PREPARATION", { x: W / 2, y: H - 138, size: 9.5, font: "F1", color: TEAL, align: "center" });
  c += line(W / 2 - 170, H - 150, W / 2 + 170, H - 150, GOLD, 2);

  // Title
  c += text("CERTIFICATE OF COMPLETION", { x: W / 2, y: H - 200, size: 23, font: "F2", color: NAVY, align: "center" });
  c += text("This is to certify that", { x: W / 2, y: H - 238, size: 13, font: "F3", color: SLATE, align: "center" });

  // Student name
  c += text(d.studentName.toUpperCase(), { x: W / 2, y: H - 292, size: 34, font: "F2", color: NAVY, align: "center" });
  c += line(W / 2 - 200, H - 304, W / 2 + 200, H - 304, SLATE, 1);

  // Body
  c += text("has successfully completed the course of study", { x: W / 2, y: H - 338, size: 13, font: "F1", color: SLATE, align: "center" });
  c += text(d.courseName, { x: W / 2, y: H - 372, size: 19, font: "F2", color: "0 0 0", align: "center" });
  c += text(
    `with an overall completion score of ${Math.round(d.completionPct)}%`,
    { x: W / 2, y: H - 400, size: 12.5, font: "F1", color: SLATE, align: "center" },
  );

  // Footer: signature + serial + verification
  c += line(120, 150, 300, 150, SLATE, 1);
  c += text("Director of Studies", { x: 210, y: 132, size: 10.5, font: "F1", color: SLATE, align: "center" });
  c += text("OKE OGUN LEARN", { x: 210, y: 116, size: 9, font: "F3", color: TEAL, align: "center" });

  c += text("Awarded on", { x: W - 240, y: 168, size: 10, font: "F1", color: SLATE, align: "center" });
  c += text(dateStr, { x: W - 240, y: 148, size: 13, font: "F2", color: NAVY, align: "center" });

  c += rect(280, 88, 282, 34, "0.965 0.976 0.992");
  c += text(`SERIAL: ${d.serial}   ·   VERIFY: ${d.verifyCode}`, { x: W / 2, y: 99, size: 10.5, font: "F2", color: NAVY, align: "center" });
  c += text("This certificate can be verified on the OKE OGUN LEARN platform, /verify", { x: W / 2, y: 66, size: 8.5, font: "F1", color: SLATE, align: "center" });

  // ── Assemble the PDF ──
  const objects: string[] = [];
  // 1 catalog, 2 pages, 3 page, 4 contents, 5..7 fonts
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = "<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
  objects[3] =
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] ` +
    `/Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> /Contents 4 0 R >>`;
  objects[4] = `<< /Length ${Buffer.byteLength(c, "latin1")} >>\nstream\n${c}endstream`;
  objects[5] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objects[6] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
  objects[7] = "<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic /Encoding /WinAnsiEncoding >>";

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  for (let i = 1; i <= 7; i++) {
    offsets[i] = Buffer.byteLength(pdf, "latin1");
    pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefPos = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 8\n0000000000 65535 f \n`;
  for (let i = 1; i <= 7; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size 8 /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  return Buffer.from(pdf, "latin1");
}
