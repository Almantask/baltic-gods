'use client';

import { Link } from "@/components/Link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useTranslation } from "@/lib/i18n";
import { SUPPORTED_LANGUAGES } from "@/lib/constants";
import { SunMark } from "@/components/BalticMotifs";

const footerLinks = [
  { href: "/pantheon", key: "pantheon" },
  { href: "/stories", key: "stories" },
  { href: "/festivals", key: "festivals" },
  { href: "/map", key: "map" },
  { href: "/field-report", key: "field" },
] as const;

/** The ground under every page: earth, then embers. */
export function Footer() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const { language, setLanguage, strings } = useTranslation();

  return (
    <footer
      className={clsx(
        "text-[#ecd2bd]",
        onHome
          ? "bg-gradient-to-b from-[#240e06] to-[#2d1006]"
          : "mt-20 bg-[linear-gradient(transparent,#170d14_30%,#1c0c06_60%,#2d1006)] pt-16",
      )}
    >
      <div className={clsx("mx-auto pb-12 pt-10", onHome ? "px-[max(6vw,20px)]" : "max-w-6xl px-6")}>
        <p className="max-w-3xl text-balance font-serif text-4xl leading-tight text-[#ffd9a8] sm:text-5xl">
          {strings.footer.closing}
        </p>
        <p className="mt-4 max-w-2xl">{strings.footer.sourcesNote}</p>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-[#ffd9a8]/20 pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-serif text-xl text-[#ffd9a8] transition-colors hover:text-amber-100"
          >
            <SunMark className="h-6 w-6" />
            <span>Baltic Gods</span>
          </Link>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-1">
            {footerLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className="py-1.5 underline-offset-4 transition-colors hover:text-amber-100 hover:underline"
              >
                {strings.nav[link.key]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center">
            {SUPPORTED_LANGUAGES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                className={clsx(
                  "h-10 min-w-9 px-2 uppercase transition-colors",
                  language === code
                    ? "border-b-2 border-[#ffd9a8] text-[#ffd9a8]"
                    : "border-b-2 border-transparent opacity-80 hover:text-amber-100 hover:opacity-100",
                )}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
