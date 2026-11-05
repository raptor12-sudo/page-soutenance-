import Image from "next/image";
import { Reveal } from "./motion";
import { unsplashProfile, type Photo as P } from "@/lib/content";

/**
 * Image de la charte : remplit son conteneur (position relative requise),
 * apparition « zoom + recadrage », parallaxe souris, crédit Unsplash en bas à gauche.
 */
export function Photo({
  photo,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  round = false,
  className = "",
  animate = true,
}: {
  photo: P;
  alt: string;
  sizes?: string;
  priority?: boolean;
  round?: boolean;
  className?: string;
  animate?: boolean;
}) {
  const inner = (
    <div className={`parallax absolute inset-0 overflow-hidden bg-lin ${round ? "rounded-full" : ""}`}>
      <Image src={photo.src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      {photo.credit && (
        <span
          className={`absolute z-10 max-w-[calc(100%-12px)] truncate rounded bg-nuit/55 px-1.5 py-0.5 font-mono text-[10px] leading-4 text-sable/90 backdrop-blur-sm ${
            round ? "bottom-[16%] left-1/2 -translate-x-1/2" : "bottom-1.5 left-1.5"
          }`}
        >
          Photo{" "}
          <a href={unsplashProfile(photo.credit.handle)} target="_blank" rel="noopener" className="text-inherit no-underline hover:underline">
            {photo.credit.name}
          </a>{" "}
          ·{" "}
          <a href="https://unsplash.com/?utm_source=saytumbay&utm_medium=referral" target="_blank" rel="noopener" className="text-inherit no-underline hover:underline">
            Unsplash
          </a>
        </span>
      )}
    </div>
  );
  if (!animate) return <div className={`absolute inset-0 ${className}`}>{inner}</div>;
  return (
    <Reveal kind="image" delay={0.25} className={`absolute inset-0 ${className}`}>
      {inner}
    </Reveal>
  );
}
