import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

/**
 * Réception du formulaire « Devenir partenaire ».
 * Livraison : CONTACT_WEBHOOK_URL (POST JSON) et/ou Resend (RESEND_API_KEY + CONTACT_TO).
 */
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "json" }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    // Le pot de miel rempli = robot : on répond « ok » sans rien transmettre.
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: "invalid", fields: parsed.error.issues.map((i) => i.path[0]) }, { status: 422 });
  }

  const { website: _hp, ...data } = parsed.data;
  void _hp;
  const lead = { ...data, source: "site", date: new Date().toISOString() };

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO || "contact@saytumbay.com";
  const jobs: Promise<Response>[] = [];

  if (webhook) {
    jobs.push(fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }));
  }
  if (resendKey) {
    const rows = Object.entries(lead)
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5B6660">${esc(k)}</td><td>${esc(String(v ?? ""))}</td></tr>`)
      .join("");
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM || "SaytuMbay Site <onboarding@resend.dev>",
          to: [to],
          reply_to: data.contact.includes("@") ? data.contact : undefined,
          subject: `Nouveau contact site · ${data.type || "—"} · ${data.nom}`,
          html: `<h2 style="font-family:sans-serif;color:#0F5A44">Nouvelle demande depuis saytumbay.com</h2><table style="font-family:sans-serif;font-size:14px">${rows}</table>`,
        }),
      }),
    );
  }

  if (!jobs.length) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] aucun canal configuré — demande reçue :", lead);
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[contact] CONTACT_WEBHOOK_URL ou RESEND_API_KEY manquant");
    return NextResponse.json({ ok: false, error: "unconfigured" }, { status: 503 });
  }

  const results = await Promise.allSettled(jobs);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    const details = await Promise.all(
      results.map(async (r) => (r.status === "rejected" ? String(r.reason) : `${r.value.status} ${await r.value.text().catch(() => "")}`)),
    );
    console.error("[contact] échec de livraison :", details.join(" | "));
    return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
