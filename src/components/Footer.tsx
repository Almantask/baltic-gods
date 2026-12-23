'use client';

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";
import { SUPPORTED_LANGUAGES } from "@/lib/constants";
import { AustrasKoksMark, JuostaDivider } from "@/components/BalticMotifs";

const footerLinks = [
  { href: "/pantheon", key: "pantheon" },
  { href: "/stories", key: "stories" },
  { href: "/festivals", key: "festivals" },
  { href: "/map", key: "map" },
  { href: "/field-report", key: "field" },
] as const;

export function Footer() {
  const { language, setLanguage, strings } = useTranslation();

  return (
    <footer className="mt-20 border-t border-[var(--border-warm)] bg-gradient-to-b from-[#080c0a]/80 to-[#040606]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <JuostaDivider className="mb-10" />

        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr_auto] md:items-start">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-serif text-lg font-semibold tracking-[0.2em] text-amber-200 transition hover:text-amber-100"
            >
              <AustrasKoksMark className="h-5 w-5 text-amber-200/80" />
              <span>BALTIC GODS</span>
            </Link>
            <p className="max-w-md text-sm italic text-[var(--sand-muted)]">
              {strings.footer.closing}
            </p>
            <p className="text-xs text-zinc-500">
              {strings.footer.sourcesNote}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-[0.18em] text-zinc-300/85">
            {footerLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className="transition-colors hover:text-amber-200"
              >
                {strings.nav[link.key]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 text-xs tracking-wider">
            {SUPPORTED_LANGUAGES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                className={
                  language === code
                    ? "rounded border border-amber-200/40 bg-amber-200/10 px-2.5 py-1 uppercase text-amber-200"
                    : "rounded border border-transparent px-2.5 py-1 uppercase text-zinc-400 transition hover:text-amber-100"
                }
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
