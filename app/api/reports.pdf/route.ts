import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Event } from "@/models/Event";

// Minimal PDF generation without external deps (very basic single-page PDF)
function createSimplePdf(textLines: string[]): Uint8Array {
  // This constructs a minimal PDF with text. For production, use a proper PDF library.
  const header = "%PDF-1.4\n";
  const objects: string[] = [];
  // 1. Catalog
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  // 2. Pages
  objects.push("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
  // 3. Page
  objects.push("3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n");
  // 5. Font
  objects.push("5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n");
  // 4. Content stream
  const contentLines = ["BT /F1 12 Tf 50 780 Td 14 TL"].concat(textLines.map((l) => `${l.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)")} Tj T*`)).concat(["ET"]);
  const contentStream = contentLines.join("\n");
  const content = `4 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`;
  objects.splice(3, 0, content); // ensure 4 0 obj is fourth
  // Build xref
  let offset = header.length;
  const xrefOffsets = [0];
  let body = "";
  for (const obj of objects) {
    xrefOffsets.push(offset);
    body += obj;
    offset += obj.length;
  }
  const xrefStart = offset;
  const xrefCount = objects.length + 1;
  let xref = `xref\n0 ${xrefCount}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    const off = String(xrefOffsets[i]).padStart(10, "0");
    xref += `${off} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size ${xrefCount} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  const pdfString = header + body + xref + trailer;
  return new TextEncoder().encode(pdfString);
}

export async function GET(req: NextRequest) {
  await connectToDatabase();
  const { searchParams } = new URL(req.url);
  const range = Math.max(1, Math.min(Number(searchParams.get("range") || 7), 365));
  const since = new Date(Date.now() - range * 24 * 60 * 60 * 1000);
  const events = await Event.find({ timestamp: { $gte: since } }).sort({ timestamp: -1 });
  const total = events.length;
  const unauthorized = events.filter((e) => e.status === "Unauthorized Exit").length;
  const lines = [
    `Anti-Theft Railway Accessories Report (${range} days)`,
    `Total Events: ${total}`,
    `Unauthorized Exits: ${unauthorized}`,
    "",
    "Recent Events:",
    ...events.slice(0, 20).map((e) => `${e.timestamp.toISOString()}  ${e.tagID}  ${e.coach ?? "-"}  ${e.status}`),
  ];
  const pdf = createSimplePdf(lines);
  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=report-${range}d.pdf`,
    },
  });
}


