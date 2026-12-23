'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useTranslation } from "@/lib/i18n";
import { SUPPORTED_LANGUAGES } from "@/lib/constants";
import { AuseklisMark } from "@/components/BalticMotifs";
import { GlobalSearchModal } from "@/components/GlobalSearchModal";

const navLinks = [
  { href: "/", key: "home" },
  { href: "/pantheon", key: "pantheon" },
  { href: "/stories", key: "stories" },
  { href: "/festivals", key: "festivals" },
  { href: "/map", key: "map" },
  { href: "/field-report", key: "field" },
] as const;

export function TopNav() {
  const pathname = usePathname();
  const { language, setLanguage, strings } = useTranslation();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-warm)] bg-[#060908]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-6 py-3.5 text-sm text-zinc-200/90">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 font-serif text-lg font-semibold tracking-[0.2em] text-amber-200 transition hover:text-amber-100"
          >
            <AuseklisMark className="h-5 w-5 text-amber-200/80 transition-transform duration-300 group-hover:rotate-45 group-hover:text-amber-200" />
            <span>BALTIC GODS</span>
          </Link>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.key}
                    href={link.href}
                    className={clsx(
                      "relative py-1 text-xs font-semibold uppercase tracking-[0.16em] transition-colors",
                      active
                        ? "text-amber-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-amber-200/80"
                        : "text-[var(--sand-muted)] hover:text-amber-100",
                    )}
                  >
                    {strings.nav[link.key]}
                  </Link>
                );
              })}
            </nav>

            <span aria-hidden="true" className="hidden h-4 w-px bg-[var(--border-warm)] sm:inline-block" />

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={strings.search.openSearch}
                title={`${strings.search.openSearch} (Ctrl+K)`}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-warm)] bg-white/[0.03] px-2.5 py-1 text-xs text-[var(--sand-muted)] transition hover:border-amber-200/40 hover:text-amber-100"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="hidden md:inline text-[0.7rem] tracking-wider opacity-75">⌘K</span>
              </button>

              <div className="flex items-center gap-0.5 text-xs tracking-wider">
                {SUPPORTED_LANGUAGES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-label={`Switch to ${code.toUpperCase()}`}
                    aria-pressed={language === code}
                    onClick={() => setLanguage(code)}
                    className={clsx(
                      "rounded px-2 py-0.5 uppercase transition-colors",
                      language === code
                        ? "border-b border-amber-200/70 text-amber-200 font-semibold"
                        : "text-zinc-400 hover:text-amber-100",
                    )}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
