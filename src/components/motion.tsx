"use client";

import { motion, MotionConfig, type Variants } from "motion/react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

/** Instance du défilement fluide, accessible pour la mettre en pause (menu mobile ouvert). */
export const smoothScroll: { lenis: Lenis | null } = { lenis: null };

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Les trois animations de la maquette : su (montée), tr (titre flou), ir (image zoom + recadrage). */
const variants = {
  up: {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  },
  title: {
    hidden: { opacity: 0, y: 36, filter: "blur(8px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.1, ease } },
  },
  image: {
    hidden: { opacity: 0, scale: 1.08, clipPath: "inset(10% 10% 10% 10% round 18px)" },
    show: { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 0px)", transition: { duration: 1.3, ease } },
  },
} satisfies Record<string, Variants>;

type Kind = keyof typeof variants;
type Tag = "div" | "section" | "h1" | "h2" | "p" | "article" | "li" | "span";

export function Reveal({
  children,
  kind = "up",
  delay = 0,
  as = "div",
  className,
  style,
}: {
  children: ReactNode;
  kind?: Kind;
  delay?: number;
  as?: Tag;
  className?: string;
  style?: React.CSSProperties;
}) {
  const M = motion[as] as typeof motion.div;
  const v = variants[kind];
  return (
    <M
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={{
        hidden: v.hidden,
        show: { ...v.show, transition: { ...v.show.transition, delay } },
      }}
    >
      {children}
    </M>
  );
}

/** Conteneur qui décale l'apparition de ses enfants <StaggerItem/>. */
export function Stagger({ children, className, step = 0.12 }: { children: ReactNode; className?: string; step?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: step } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className} variants={variants.up}>
      {children}
    </M>
  );
}

/** Anime les images selon la position du curseur (variables CSS --mx / --my). */
export function MotionProvider({ children }: { children: ReactNode }) {
  const path = usePathname();

  // Défilement fluide (Lenis) : rend le scroll scrubbing plus doux. Désactivé si « réduire les animations ».
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: { offset: -90 }, autoRaf: true });
    smoothScroll.lenis = lenis;
    return () => {
      lenis.destroy();
      smoothScroll.lenis = null;
    };
  }, []);

  // Nouvelle page : on repart du haut, sans glissement.
  useEffect(() => {
    if (!location.hash) smoothScroll.lenis?.scrollTo(0, { immediate: true });
  }, [path]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const root = document.documentElement.style;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / innerWidth - 0.5;
        const y = e.clientY / innerHeight - 0.5;
        root.setProperty("--mx", `${(x * -12).toFixed(1)}px`);
        root.setProperty("--my", `${(y * -12).toFixed(1)}px`);
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
