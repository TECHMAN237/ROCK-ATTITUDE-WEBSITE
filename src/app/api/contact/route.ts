import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { LIMITS, summarize, validateContact, type ContactPayload } from "@/lib/contact-schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Limite de débit simple par adresse IP (au mieux, par instance serverless). */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let raw: Partial<ContactPayload>;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: "invalid" }, { status: 400 });
  }

  const data = {
    nom: clip(raw.nom, LIMITS.nom),
    telephone: clip(raw.telephone, LIMITS.telephone),
    email: clip(raw.email, LIMITS.email),
    ville: clip(raw.ville, LIMITS.ville),
    prestation: clip(raw.prestation, LIMITS.prestation),
    message: clip(raw.message, LIMITS.message + 1),
    consentement: raw.consentement === true,
  };

  // Robots : champ piège rempli ou envoi en moins de 3 s. On répond « ok » sans rien envoyer.
  const openedAt = Number(raw.ouvert_a);
  if (clip(raw.site_web, 200) || (Number.isFinite(openedAt) && Date.now() - openedAt < 3000)) {
    return NextResponse.json({ ok: true });
  }

  const errors = validateContact(data);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, code: "invalid", errors }, { status: 422 });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "inconnue";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, code: "rate_limited" }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
  }

  const text = summarize(data);
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#13201a">
<h2 style="color:#00804f;margin:0 0 12px">Nouvelle demande depuis le site</h2>
<table cellpadding="6" style="border-collapse:collapse">
${[
  ["Nom", data.nom],
  ["Téléphone", data.telephone],
  ["E-mail", data.email],
  ["Ville", data.ville],
  ["Prestation", data.prestation],
]
  .filter(([, v]) => v)
  .map(([k, v]) => `<tr><td style="color:#525a56">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`)
  .join("")}
</table>
<p style="white-space:pre-wrap;border-left:3px solid #aa8962;padding-left:12px">${escapeHtml(data.message)}</p>
</div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Rock Atitude <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || site.email],
        reply_to: data.email || undefined,
        subject: `Demande de devis${data.prestation ? ` : ${data.prestation}` : ""} (${data.nom})`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Resend a refusé l'envoi", res.status, await res.text().catch(() => ""));
      return NextResponse.json({ ok: false, code: "send_failed" }, { status: 502 });
    }
  } catch (error) {
    console.error("[contact] Échec réseau vers Resend", error);
    return NextResponse.json({ ok: false, code: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
