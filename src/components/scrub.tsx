"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import Link from "next/link";
import { useRef, type ReactNode } from "react";

/**
 * Scroll scrubbing : les animations suivent la position du défilement
 * (elles avancent quand on descend, reculent quand on remonte).
 * Toutes se désactivent si l'utilisateur a demandé moins d'animations.
 */

const useSmooth = (v: MotionValue<number>) => useSpring(v, { stiffness: 140, damping: 30, mass: 0.4 });

/** Fine barre orange sous l'en-tête : avancement dans la page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSmooth(scrollYProgress);
  const reduce = useReducedMotion();
  if (reduce) return null;
  return <motion.div aria-hidden style={{ scaleX }} className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-signal" />;
}

type Range = [number, number];

/**
 * Élément piloté par le défilement de son propre bloc (de son entrée à sa sortie de l'écran).
 * y / x en px, rotate en degrés, scale et opacity en valeurs.
 */
export function Scrub({
  children,
  className,
  y,
  x,
  rotate,
  scale,
  opacity,
  offset = ["start end", "end start"],
}: {
  children?: ReactNode;
  className?: string;
  y?: Range;
  x?: Range;
  rotate?: Range;
  scale?: Range;
  opacity?: Range;
  offset?: NonNullable<Parameters<typeof useScroll>[0]>["offset"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const p = useSmooth(scrollYProgress);
  const ty = useTransform(p, [0, 1], y ?? [0, 0]);
  const tx = useTransform(p, [0, 1], x ?? [0, 0]);
  const tr = useTransform(p, [0, 1], rotate ?? [0, 0]);
  const ts = useTransform(p, [0, 1], scale ?? [1, 1]);
  const to = useTransform(p, [0, 1], opacity ?? [1, 1]);
  return (
    <motion.div
      ref={ref}
      className={className}
      style={
        reduce
          ? undefined
          : { y: y && ty, x: x && tx, rotate: rotate && tr, scale: scale && ts, opacity: opacity && to }
      }
    >
      {children}
    </motion.div>
  );
}

type Step = { n: string; t: string; d: string };

function StepCard({ s, i, total, progress }: { s: Step; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const lit = useTransform(progress, [start - 0.02, start + 0.12], [0, 1]);
  const opacity = useTransform(lit, [0, 1], [0.32, 1]);
  const y = useTransform(lit, [0, 1], [28, 0]);
  const dotScale = useTransform(lit, [0, 1], [0.4, 1]);
  const ringBg = useTransform(lit, (v) => (v > 0.6 ? "var(--color-signal)" : "transparent"));
  const ringFg = useTransform(lit, (v) => (v > 0.6 ? "var(--color-nuit)" : "var(--color-sable)"));
  const ringBd = useTransform(lit, (v) => (v > 0.6 ? "var(--color-signal)" : "var(--color-sable)"));
  return (
    <div className="bg-nuit px-6 pt-7 pb-8">
    <motion.div style={{ opacity, y }} className="flex flex-col gap-[14px]">
      <div className="flex items-center gap-3">
        <motion.span
          style={{ backgroundColor: ringBg, color: ringFg, borderColor: ringBd }}
          className="flex size-11 items-center justify-center rounded-full border-[1.5px] font-mono text-sm font-medium"
        >
          {s.n}
        </motion.span>
        <span className="h-px flex-1 bg-sable/25" />
        <motion.span style={{ scale: dotScale }} className="size-2.5 rounded-full bg-signal" />
      </div>
      <h3 className="m-0 text-[22px] font-bold">{s.t}</h3>
      <p className="m-0 text-[15px] leading-[1.55] text-pretty text-sable/80">{s.d}</p>
    </motion.div>
    </div>
  );
}

/**
 * « Comment ça marche » : sur grand écran la section reste fixe pendant le défilement,
 * une ligne orange se remplit et les 4 étapes s'allument tour à tour.
 */
export function HowScrub({
  kicker,
  title,
  steps,
  moreHref,
  moreLabel,
}: {
  kicker: string;
  title: string;
  steps: Step[];
  moreHref: string;
  moreLabel: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSmooth(scrollYProgress);
  const line = useTransform(p, [0.02, 0.92], [0, 1]);
  const full = useMotionValue(1);
  const progress = reduce ? full : p;
  const pct = useTransform(p, (v) => `${String(Math.round(Math.min(1, Math.max(0, v / 0.92)) * 100)).padStart(2, "0")} %`);

  return (
    <section ref={ref} className={`relative bg-nuit text-sable ${reduce ? "" : "lg:h-[260vh]"}`}>
      <div className={`${reduce ? "" : "lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center"} overflow-hidden`}>
        <div className="wrap flex flex-col gap-12 py-[clamp(64px,8vw,110px)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex max-w-[760px] flex-col gap-[14px]">
              <div className="kicker text-signal">{kicker}</div>
              <h2 className="m-0 text-[clamp(30px,3.6vw,48px)] leading-[1.1] font-bold text-balance">{title}</h2>
            </div>
            {!reduce && <motion.span className="hidden font-mono text-sm tracking-[0.12em] text-sable/60 lg:block">{pct}</motion.span>}
          </div>

          <div className="flex flex-col gap-0.5">
            <div className="relative h-0.5 bg-sable/15">
              <motion.div style={{ scaleX: reduce ? 1 : line }} className="absolute inset-0 origin-left bg-signal" />
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-0.5 bg-sable/15">
              {steps.map((s, i) => (
                <StepCard key={s.n} s={s} i={i} total={steps.length} progress={progress} />
              ))}
            </div>
          </div>

          <Link
            href={moreHref}
            className="inline-flex min-h-11 items-center self-start border-b border-signal font-mono text-[13px] font-medium tracking-[0.1em] text-sable no-underline hover:text-signal"
          >
            {moreLabel} →
          </Link>
        </div>
      </div>
    </section>
  );
}
