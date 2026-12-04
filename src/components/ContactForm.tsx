"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import { contactTypesFr, type Dict } from "@/i18n/dictionaries";
import { contact as co } from "@/lib/content";

const field =
  "h-[52px] w-full rounded-md border border-nuit/25 bg-white px-4 text-base text-nuit outline-none focus:border-foret focus:ring-2 focus:ring-foret/15 aria-[invalid=true]:border-critique";

export function ContactForm({ locale, t }: { locale: Locale; t: Dict }) {
  const params = useSearchParams();
  const initialType = Number(params.get("type"));
  const [type, setType] = useState<number | null>(Number.isInteger(initialType) && initialType >= 0 && initialType < 6 && params.has("type") ? initialType : null);
  const [f, setF] = useState({ nom: "", org: "", contact: "", msg: "", website: "" });
  const [err, setErr] = useState<{ field?: "nom" | "contact"; text: string } | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [fallback, setFallback] = useState(false);
  const id = useId();

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setF((s) => ({ ...s, [k]: e.target.value }));
    setErr(null);
    setFallback(false);
  };

  const summary = [
    `${t.fNom} : ${f.nom}`,
    f.org && `${t.fOrg} : ${f.org}`,
    type != null && `${t.fType} ${t.types[type]}`,
    `${t.fContact} : ${f.contact}`,
    f.msg && `\n${f.msg}`,
  ]
    .filter(Boolean)
    .join("\n");
  const waHref = `https://wa.me/${co.phone.replace("+", "")}?text=${encodeURIComponent(`SaytuMbay — ${summary}`)}`;
  const mailHref = `mailto:${co.email}?subject=${encodeURIComponent(`Contact site · ${f.nom}`)}&body=${encodeURIComponent(summary)}`;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    if (!f.nom.trim()) return setErr({ field: "nom", text: t.eNom });
    if (f.contact.trim().length < 6) return setErr({ field: "contact", text: t.eContact });
    setState("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...f, type: type != null ? contactTypesFr[type] : null, langue: locale }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setState("sent");
    } catch {
      setFallback(true);
      setState("idle");
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state !== "sent" ? (
        <motion.form
          key="form"
          noValidate
          onSubmit={submit}
          exit={{ opacity: 0, y: -12 }}
          className="flex flex-col gap-[18px] rounded-[4px] bg-white p-[clamp(24px,3vw,40px)]"
        >
          <fieldset className="m-0 flex flex-col gap-[18px] border-0 p-0">
            <legend className="mb-[18px] p-0 text-sm font-semibold">{t.fType}</legend>
            <div className="flex flex-wrap gap-2">
              {t.types.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={type === i}
                  onClick={() => setType(type === i ? null : i)}
                  className={`min-h-[42px] cursor-pointer rounded-[21px] border-[1.5px] border-nuit px-4 text-sm font-semibold ${
                    type === i ? "bg-nuit text-sable" : "bg-transparent text-nuit hover:bg-nuit/5"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="sr-only" htmlFor={`${id}-nom`}>{t.fNom}</label>
          <input id={`${id}-nom`} className={field} value={f.nom} onChange={set("nom")} autoComplete="name" required placeholder={t.fNom} aria-invalid={err?.field === "nom"} aria-describedby={err ? `${id}-err` : undefined} />
          <label className="sr-only" htmlFor={`${id}-org`}>{t.fOrg}</label>
          <input id={`${id}-org`} className={field} value={f.org} onChange={set("org")} autoComplete="organization" placeholder={t.fOrg} />
          <label className="sr-only" htmlFor={`${id}-contact`}>{t.fContact}</label>
          <input id={`${id}-contact`} className={field} value={f.contact} onChange={set("contact")} autoComplete="email" inputMode="email" required placeholder={t.fContact} aria-invalid={err?.field === "contact"} aria-describedby={err ? `${id}-err` : undefined} />
          <label className="sr-only" htmlFor={`${id}-msg`}>{t.fMsg}</label>
          <textarea id={`${id}-msg`} value={f.msg} onChange={set("msg")} placeholder={t.fMsg} rows={4} className="w-full resize-y rounded-md border border-nuit/25 bg-white px-4 py-[14px] text-base text-nuit outline-none focus:border-foret focus:ring-2 focus:ring-foret/15" />

          {/* Pot de miel anti-robot */}
          <input type="text" name="website" value={f.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />

          <div id={`${id}-err`} role="alert" aria-live="polite" className="min-h-0 text-sm text-[#B8420F] empty:hidden">
            {err?.text}
          </div>

          {fallback && (
            <div role="alert" className="flex flex-col gap-3 rounded-md border border-signal/60 bg-signal/10 p-4">
              <p className="m-0 text-sm leading-normal text-nuit">{t.fFail}</p>
              <div className="flex flex-wrap gap-2">
                <a href={waHref} target="_blank" rel="noopener" className="btn inline-flex min-h-11 items-center rounded-[22px] bg-[#25D366] px-4 text-sm font-bold text-nuit no-underline hover:bg-nuit hover:text-sable">
                  {t.fWa}
                </a>
                <a href={mailHref} className="btn inline-flex min-h-11 items-center rounded-[22px] border-[1.5px] border-nuit px-4 text-sm font-bold text-nuit no-underline hover:bg-nuit hover:text-sable">
                  {t.fMail}
                </a>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={state === "sending"}
            className="min-h-14 cursor-pointer rounded-[28px] border-0 bg-foret text-base font-bold text-sable hover:bg-nuit disabled:cursor-wait disabled:opacity-60"
          >
            {state === "sending" ? t.fSending : t.fSend}
          </button>
          <p className="m-0 text-xs leading-normal text-ardoise">{t.fNote} <a href={`/${locale}/mentions-legales#donnees`} className="text-ardoise">{t.fPrivacy}</a></p>
        </motion.form>
      ) : (
        <motion.div
          key="thanks"
          role="status"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
          className="flex flex-col gap-4 rounded-[4px] bg-foret p-10 text-sable"
        >
          <span className="pulse-dot size-10 rounded-full bg-signal" />
          <div className="text-[28px] leading-[1.2] font-bold">{t.thT}</div>
          <p className="m-0 text-base leading-[1.6]">{t.thX}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
