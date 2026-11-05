import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./motion";

type Variant = "signal" | "foret" | "ghost-light" | "nuit";

const variants: Record<Variant, string> = {
  signal: "bg-signal text-nuit hover:bg-sable",
  foret: "bg-foret text-sable hover:bg-nuit",
  nuit: "bg-nuit text-sable hover:bg-sable hover:text-nuit",
  "ghost-light": "border-[1.5px] border-sable text-sable hover:bg-sable hover:text-nuit",
};

export function ButtonLink({
  href,
  children,
  variant = "signal",
  size = "lg",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  className?: string;
}) {
  const sz = size === "lg" ? "min-h-14 px-7 text-base rounded-[28px]" : "min-h-12 px-[22px] text-[15px] rounded-3xl";
  return (
    <Link
      href={href}
      className={`btn inline-flex items-center justify-center font-bold no-underline whitespace-nowrap ${sz} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

/** Sur-titre + titre de section. */
export function SectionHead({
  kicker,
  title,
  kickerClass = "text-foret",
  as = "h2",
  titleClass = "text-[clamp(30px,3.6vw,48px)] leading-[1.1]",
  children,
}: {
  kicker: string;
  title: string;
  kickerClass?: string;
  as?: "h1" | "h2";
  titleClass?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex max-w-[900px] flex-col gap-[14px]">
      <Reveal className={`kicker ${kickerClass}`}>{kicker}</Reveal>
      <Reveal as={as} kind="title" delay={0.15} className={`m-0 font-bold text-balance ${titleClass}`}>
        {title}
      </Reveal>
      {children}
    </div>
  );
}

/** En-tête des pages intérieures (Terrain, Projets, À propos, Contact). */
export function PageHero({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <SectionHead kicker={kicker} title={title} as="h1" titleClass="text-[clamp(36px,5vw,68px)] leading-[1.05] tracking-[-0.02em]">
      {children}
    </SectionHead>
  );
}

export const Dot = ({ className = "bg-signal", size = 10 }: { className?: string; size?: number }) => (
  <span aria-hidden className={`inline-block shrink-0 rounded-full ${className}`} style={{ width: size, height: size }} />
);
