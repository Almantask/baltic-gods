import clsx from "clsx";

export type CosmicMotif =
  | "thunder"
  | "sun"
  | "fate"
  | "earth"
  | "water"
  | "fire"
  | "moon"
  | "creature"
  | "person";

interface IconProps {
  className?: string;
  "aria-hidden"?: boolean;
}

/** The site's mark: a plain sun with eight rays. */
export function SunMark({ className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="-16 -16 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden={rest["aria-hidden"] ?? true}
      className={clsx("h-5 w-5", className)}
    >
      <circle r="5" />
      <path d="M0-7V-14.5M0 7V14.5M-7 0H-14.5M7 0H14.5M-5-5l-5.3-5.3M5-5l5.3-5.3M-5 5l-5.3 5.3M5 5l5.3 5.3" />
    </svg>
  );
}

/**
 * Eight-pointed Baltic Morning Star (Auseklis / Žvaigždė) — traditional
 * Lithuanian & Latvian protective light motif.
 */
export function AuseklisMark({ className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={rest["aria-hidden"] ?? true}
      className={clsx("h-5 w-5", className)}
    >
      <polygon points="16,2 19.2,12.8 30,16 19.2,19.2 16,30 12.8,19.2 2,16 12.8,12.8" />
      <polygon points="6.5,6.5 14.2,12.2 16,10 17.8,12.2 25.5,6.5 19.8,14.2 22,16 19.8,17.8 25.5,25.5 17.8,19.8 16,22 14.2,19.8 6.5,25.5 12.2,17.8 10,16 12.2,14.2" opacity="0.55" />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Stylized Baltic World Tree / Tree of Dawn (Austras koks / Pasaulio medis).
 */
export function AustrasKoksMark({ className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={rest["aria-hidden"] ?? true}
      className={clsx("h-5 w-5", className)}
    >
      <line x1="16" y1="4" x2="16" y2="28" />
      <path d="M16 10 L9 5 M16 10 L23 5" />
      <path d="M16 16 L7 11 M16 16 L25 11" />
      <path d="M16 21 L10 18 M16 21 L22 18" />
      <path d="M16 28 L10 25 M16 28 L22 25" />
      <polygon points="16,2 18,4 16,6 14,4" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Repeating geometric Baltic woven-sash (juosta) divider rule.
 */
export function JuostaDivider({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={clsx("flex items-center gap-3 text-amber-200/45", className)}
      role="separator"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-200/25 to-amber-200/40" />
      <svg
        viewBox="0 0 88 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
        className="h-3 w-20 shrink-0"
      >
        <path d="M2 6 L10 6 M14 6 L20 2 L26 6 L20 10 Z" />
        <path d="M30 6 L34 6 M38 6 L44 1.5 L50 6 L44 10.5 Z" />
        <circle cx="44" cy="6" r="1.4" fill="currentColor" stroke="none" />
        <path d="M54 6 L58 6 M62 6 L68 2 L74 6 L68 10 Z M78 6 L86 6" />
      </svg>
      {label && (
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-amber-200/75">
          {label}
        </span>
      )}
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-amber-200/25 to-amber-200/40" />
    </div>
  );
}

/**
 * Geometric Baltic folk-art sigil representing a deity's cosmic sphere.
 * Inspired by traditional Lithuanian (Baltų ženklai) and Latvian (Latvju raksti) motifs.
 */
export function DeitySigil({
  motif,
  className,
}: {
  motif: CosmicMotif;
  className?: string;
}) {
  const common = clsx("h-5 w-5 shrink-0", className);

  switch (motif) {
    case "thunder":
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={common}>
          <polygon points="14,2 25,14 14,26 3,14" opacity="0.5" />
          <path d="M15.5 6.5 L10 14.5 L14.5 14.5 L12.5 21.5 L18 13.5 L13.5 13.5 Z" />
        </svg>
      );
    case "sun":
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" aria-hidden="true" className={common}>
          <circle cx="14" cy="14" r="5" />
          <circle cx="14" cy="14" r="1.5" fill="currentColor" stroke="none" />
          <path d="M14 2.5V6 M14 22V25.5 M2.5 14H6 M22 14H25.5 M5.9 5.9L8.4 8.4 M19.6 19.6L22.1 22.1 M22.1 5.9L19.6 8.4 M8.4 19.6L5.9 22.1" />
        </svg>
      );
    case "fate":
      // Laimas slotiņa (Laima's spruce-twig destiny chevron)
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={common}>
          <line x1="14" y1="3" x2="14" y2="25" />
          <path d="M7 9 L14 4 L21 9" />
          <path d="M6 15 L14 9.5 L22 15" />
          <path d="M7 21 L14 15.5 L21 21" />
          <circle cx="14" cy="25" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "earth":
      // Žemyna / Jumis twin grain-ear diamond
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={common}>
          <polygon points="14,5 22,14 14,23 6,14" />
          <path d="M10 9 L14 3 L18 9" />
          <path d="M10 19 L14 25 L18 19" />
          <circle cx="14" cy="14" r="2" />
        </svg>
      );
    case "water":
      // Woven Baltic wave / Žaltys serpent crest
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={common}>
          <path d="M3 10 C6.5 6.5, 10.5 6.5, 14 10 C17.5 13.5, 21.5 13.5, 25 10" />
          <path d="M3 16 C6.5 12.5, 10.5 12.5, 14 16 C17.5 19.5, 21.5 19.5, 25 16" />
          <path d="M6 22 C9.5 19.5, 18.5 19.5, 22 22" opacity="0.6" />
        </svg>
      );
    case "fire":
      // Gabija sacred hearth diamond-flame
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={common}>
          <path d="M14 3 C18 9, 21 12.5, 21 17 A7 7 0 0 1 7 17 C7 12.5, 10 9, 14 3 Z" />
          <polygon points="14,12 17,17 14,21 11,17" />
        </svg>
      );
    case "moon":
      // Mėnulis / Aušrinė crescent & star
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={common}>
          <path d="M18.5 6 A9 9 0 1 0 22 18.5 A7 7 0 1 1 18.5 6 Z" />
          <path d="M20 7 V11 M18 9 H22" />
        </svg>
      );
    case "creature":
      // Forest spirit / antler lozenge
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={common}>
          <path d="M8 5 L11 11 L14 8 L17 11 L20 5" />
          <polygon points="14,11 21,17.5 14,24 7,17.5" />
          <circle cx="14" cy="17.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "person":
      // Heroic woven shield
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={common}>
          <path d="M14 3 L23 7 V14 C23 19.5, 19 23.2, 14 25 C9 23.2, 5 19.5, 5 14 V7 Z" />
          <polygon points="14,9 18,14 14,19 10,14" />
        </svg>
      );
  }
}
