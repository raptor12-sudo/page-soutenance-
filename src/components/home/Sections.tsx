import Image from "next/image";
import { href, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { photos } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "../motion";
import { Photo } from "../Photo";
import { ForWhoStack, HowScrub, Scrub } from "../scrub";
import { ButtonLink, Dot, SectionHead } from "../ui";

/** Bandeau défilant : Capter · Transmettre · Alerter · Prouver */
export function StepsMarquee({ t }: { t: Dict }) {
  const row = [...t.steps, ...t.steps, ...t.steps];
  return (
    <section aria-label={t.howT} className="overflow-hidden bg-nuit text-sable">
      <div className="marquee flex w-max gap-9 py-[18px] font-mono text-[clamp(14px,1.4vw,18px)] font-medium tracking-[0.16em] whitespace-nowrap uppercase">
        {[0, 1].map((k) => (
          <div key={k} aria-hidden={k === 1} className="flex gap-9">
            {row.map((s, i) => (
              <span key={i} className="flex items-center gap-9">
                {s.t}
                <Dot size={8} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Saytu + Mbay : la signification du nom */
export function Meaning({ t }: { t: Dict }) {
  return (
    <section className="overflow-hidden border-b border-pierre bg-sable">
      <Reveal className="wrap flex flex-wrap items-center gap-x-8 gap-y-[14px] py-[clamp(24px,3vw,36px)]">
        <Scrub x={[-36, 36]} className="flex min-w-0 flex-wrap items-center gap-4">
          <Image src="/assets/logo/saytumbay-symbole.webp" alt="" width={56} height={56} className="h-auto w-14" />
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="text-[clamp(30px,3.4vw,48px)] leading-none font-bold tracking-[-0.02em] text-foret">saytu</span>
            <span className="font-mono text-[13px] text-ardoise">{t.mf1}</span>
          </div>
          <span className="text-[clamp(24px,2.4vw,34px)] leading-none text-signal">+</span>
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="text-[clamp(30px,3.4vw,48px)] leading-none font-bold tracking-[-0.02em] text-foret">mbay</span>
            <span className="font-mono text-[13px] text-ardoise">{t.mf2}</span>
          </div>
        </Scrub>
        <p className="m-0 max-w-[460px] flex-[1_1_300px] border-l-2 border-signal pl-6 text-[17px] leading-[1.55] text-pretty">{t.mfX}</p>
      </Reveal>
    </section>
  );
}

function Reading({ label, value, status, ok, className }: { label: string; value: string; status: string; ok?: boolean; className: string }) {
  return (
    <div className={`pointer-events-none absolute flex min-w-[170px] flex-col gap-1.5 rounded-[18px] bg-nuit px-[18px] py-4 text-sable shadow-[0_20px_40px_-20px_rgba(11,46,36,.6)] ${className}`}>
      <span className="font-mono text-xs font-medium tracking-[0.06em] text-sable/70">{label}</span>
      <span className="font-mono text-[26px] font-medium">{value}</span>
      <span className={`flex items-center gap-2 font-mono text-xs font-medium ${ok ? "text-normal" : "text-signal"}`}>
        <span className={`size-[9px] rounded-full ${ok ? "bg-normal" : "pulse-dot bg-signal"}`} />
        {status}
      </span>
    </div>
  );
}

/** Le problème : photo + relevés d'exemple + cas d'usage */
export function Problem({ t }: { t: Dict }) {
  return (
    <section className="relative overflow-hidden bg-sable">
      <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-center gap-[clamp(48px,6vw,96px)] py-[clamp(72px,9vw,130px)]">
        <div className="relative min-w-0 pb-10">
          <Scrub y={[50, -50]} className="relative aspect-[4/5]">
            <Photo photo={photos.recolte} alt="Oignons fraîchement récoltés" />
          </Scrub>
          <Scrub rotate={[-10, 8]} scale={[0.92, 1.06]} className="pointer-events-none absolute top-[30%] -left-[20%] h-[34%] w-[140%]">
            <Reveal delay={0.5} className="h-full w-full -rotate-[16deg] rounded-full border-2 border-signal">
              <span />
            </Reveal>
          </Scrub>
          <Reveal delay={0.6}>
            <Reading label="TAS B · OIGNON" value="HR 86 %" status={t.rdAlert} className="top-[8%] -right-[4%]" />
          </Reveal>
          <Reveal delay={0.75}>
            <Reading label="CHAMBRE 1" value="4,1 °C" status={t.rdOk} ok className="bottom-0 left-[6%]" />
          </Reveal>
          <div className="absolute right-0 bottom-1.5 font-mono text-xs text-ardoise">{t.rdNote}</div>
        </div>
        <div className="flex min-w-0 flex-col gap-[22px]">
          <SectionHead kicker={t.pbK} title={t.pbT} kickerClass="text-critique" titleClass="text-[clamp(32px,3.8vw,56px)] leading-[1.08] tracking-[-0.02em]" />
          <Reveal as="p" delay={0.2} className="m-0 max-w-[520px] text-[17px] leading-[1.6] text-pretty">
            {t.pbX}
          </Reveal>
          <Stagger className="mt-2.5 flex flex-col border-t-2 border-nuit" step={0.08}>
            {t.uc.map((u) => (
              <StaggerItem key={u.t} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 border-b border-pierre py-4">
                <span className="flex items-center gap-3 text-lg font-semibold">
                  <span className="size-2.5 rotate-45 bg-foret" aria-hidden />
                  {u.t}
                </span>
                <span className="font-mono text-[13px] font-medium text-foret">{u.m}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/** Comment ça marche : 4 étapes */
export function How({ locale, t }: { locale: Locale; t: Dict }) {
  return <HowScrub kicker={t.howK} title={t.howT} steps={t.steps} moreHref={href(locale, "solution")} moreLabel={t.more} />;
}

/** Cartes « Pour qui » : image à gauche, texte à droite */
export function ForWhoCards({ t }: { t: Dict }) {
  return (
    <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-4" step={0.1}>
      {t.forL.map((f, i) => (
        <StaggerItem key={f.n} className="group flex flex-col overflow-hidden rounded-[4px] bg-white transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgba(11,46,36,.45)] min-[480px]:flex-row">
          <div className="relative min-h-[220px] flex-none overflow-hidden min-[480px]:w-[42%]">
            <Photo photo={photos.pourQui[i]} alt={t.forPh[i]} sizes="(max-width: 480px) 100vw, 260px" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-6">
            <span className="font-mono text-[13px] font-medium text-signal">{f.n}</span>
            <h3 className="m-0 text-xl leading-[1.25] font-bold">{f.t}</h3>
            <p className="m-0 text-[15px] leading-[1.55] text-pretty text-ardoise">{f.d}</p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function ForWho({ t }: { t: Dict }) {
  return (
    <ForWhoStack
      kicker={t.forK}
      title={t.forT}
      items={t.forL.map((f, i) => ({ ...f, photo: photos.pourQui[i], alt: t.forPh[i] }))}
    />
  );
}

/** Services SaytuMbay (de l'étude à la maintenance) et mise en avant de la solution AgriSens. */
export function AgriSensService({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <section className="relative overflow-hidden bg-foret text-sable">
      <Scrub rotate={[-8, 8]} scale={[0.9, 1.1]} className="pointer-events-none absolute -top-[12vw] -right-[14vw] size-[44vw] rounded-full border-[3px] border-sable/40">
        <span />
      </Scrub>
      <div className="wrap relative flex flex-col gap-12 py-[clamp(64px,8vw,110px)]">
        <div className="flex max-w-[720px] flex-col gap-5">
          <SectionHead kicker={t.svK} title={t.svT} kickerClass="text-signal" />
          <Reveal as="p" delay={0.2} className="m-0 text-[17px] leading-[1.6] text-pretty text-sable/85">
            {t.svX}
          </Reveal>
        </div>
        <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-0.5 bg-sable/20" step={0.08}>
          {t.svL.map((a, i) => (
            <StaggerItem key={a.k} className="flex flex-col gap-3 bg-foret p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full border-[1.5px] border-sable font-mono text-xs">0{i + 1}</span>
                <span className="h-px flex-1 bg-sable/25" />
                {i === t.svL.length - 1 && <Dot />}
              </div>
              <h3 className="m-0 text-[15px] font-bold tracking-[0.06em]">{a.k}</h3>
              <p className="m-0 text-[15px] leading-[1.55] text-pretty text-sable/80">{a.v}</p>
            </StaggerItem>
          ))}
        </Stagger>

        {/* AgriSens : la solution */}
        <Reveal className="relative grid gap-8 overflow-hidden rounded-[24px] bg-sable p-[clamp(24px,4vw,48px)] text-nuit lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
          <div aria-hidden className="pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full border-2 border-signal" />
          <div className="relative flex flex-col gap-4">
            <span className="kicker text-signal">{t.agK}</span>
            <h3 className="m-0 text-[clamp(26px,3vw,40px)] leading-[1.1] font-bold tracking-[-0.02em] text-balance">{t.agT}</h3>
            <p className="m-0 text-base leading-[1.6] text-pretty text-encre">{t.agX}</p>
            <ButtonLink href={`${href(locale, "solution")}#agrisens`} variant="foret" className="mt-2 self-start">
              {t.svCta} →
            </ButtonLink>
          </div>
          <ul className="relative m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
            {t.agL.map((b) => (
              <li key={b.k} className="flex flex-col gap-2 rounded-[16px] bg-white p-5">
                <span className="flex items-center gap-2 font-mono text-xs font-medium tracking-[0.1em] text-foret">
                  <span aria-hidden className="size-2 rotate-45 bg-signal" />
                  {b.k}
                </span>
                <span className="text-[15px] leading-[1.5] text-pretty">{b.v}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
