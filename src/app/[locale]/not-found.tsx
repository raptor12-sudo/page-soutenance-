"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, isLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

/** Page 404 aux couleurs de SaytuMbay : contour géant coupé par le bord, orbite à 16°, pastille capteur. */
export default function NotFound() {
  const seg = (usePathname() || "/fr").split("/")[1] || "fr";
  const locale: Locale = isLocale(seg) ? seg : "fr";
  const t = getDict(locale);
  const links = (["solution", "projets", "contact"] as const).map((k, i) => ({ k, label: [t.nav[1], t.nav[3], t.cta][i] }));
  return (
    <section className="relative m-2 flex min-h-[78vh] items-center overflow-hidden rounded-[24px] bg-foret text-sable sm:m-4 sm:rounded-[32px]">
      <div aria-hidden className="pointer-events-none absolute top-1/2 -right-[18vw] aspect-square w-[min(70vw,900px)] -translate-y-1/2">
        <div className="absolute inset-0 rounded-full border-[5px] border-sable/80" />
        <Image src="/assets/logo/saytumbay-symbole.webp" alt="" fill sizes="50vw" className="object-contain p-[18%] opacity-15 grayscale" />
        <span className="pulse-dot absolute top-[10%] left-[8%] aspect-square w-[8%] rounded-full bg-signal" />
      </div>
      <div aria-hidden className="pointer-events-none absolute top-[58%] left-[30vw] h-[20vw] w-[90vw] -rotate-[16deg] rounded-full border-2 border-signal" />
      <div className="wrap relative flex flex-col gap-6 py-[clamp(64px,8vw,110px)]">
        <span className="flex items-center gap-3 font-mono text-sm font-medium tracking-[0.16em] text-signal">
          <span className="size-2.5 rounded-full bg-signal" />
          {t.nfK}
        </span>
        <div aria-hidden className="text-[clamp(110px,22vw,300px)] leading-[0.8] font-bold tracking-[-0.06em] text-transparent [-webkit-text-stroke:2px_var(--color-sable)]">
          404
        </div>
        <h1 className="m-0 max-w-[620px] text-[clamp(32px,4.4vw,60px)] leading-[1.05] font-bold tracking-[-0.02em] text-balance">{t.nfT}</h1>
        <p className="m-0 max-w-[520px] text-lg leading-[1.55] text-pretty text-sable/85">{t.nfX}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Link href={href(locale, "accueil")} className="btn inline-flex min-h-14 items-center rounded-[28px] bg-signal px-7 font-bold text-nuit no-underline hover:bg-sable">
            ← {t.nfHome}
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[13px] tracking-[0.08em]">
          <span className="text-sable/60">{t.nfLinks}</span>
          {links.map((l) => (
            <Link key={l.k} href={href(locale, l.k)} className="border-b border-signal text-sable no-underline hover:text-signal">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
