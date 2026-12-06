import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

function normalize(value: unknown, max = 160) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const lead = {
      name: normalize(body.name),
      whatsapp: normalize(body.whatsapp, 40),
      email: normalize(body.email, 160).toLowerCase(),
      interest: normalize(body.interest, 30),
      source: normalize(body.source, 40) || "instagram",
      medium: normalize(body.medium, 40) || "direct",
      campaign: normalize(body.campaign, 80) || "alistamento-2027",
      keyword: normalize(body.keyword, 30) || "GUIA",
      consent: body.consent === true,
      createdAt: new Date().toISOString(),
    };
    if (!lead.name || !lead.whatsapp || !lead.email || !lead.interest || !lead.consent || !/^\S+@\S+\.\S+$/.test(lead.email)) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
    const dataDir = process.env.LEADS_DATA_DIR || path.join(process.cwd(), "data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(path.join(dataDir, "leads.ndjson"), `${JSON.stringify(lead)}\n`, "utf8");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Não foi possível registrar o lead" }, { status: 500 });
  }
}
