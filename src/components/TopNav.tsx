'use client';

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Link } from "@/components/Link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useTranslation } from "@/lib/i18n";
import { SUPPORTED_LANGUAGES } from "@/lib/constants";
import { SunMark } from "@/components/BalticMotifs";
import { loadSearchIndex } from "@/lib/search-index";

const importSearchModal = () => import("@/components/GlobalSearchModal");
const GlobalSearchModal = dynamic(
  () => importSearchModal().then((module) => module.GlobalSearchModal),
  { ssr: false },
);

/** Fetches the search code and data early; opening the search reports any failure. */
function warmSearch() {
  importSearchModal().catch(() => undefined);
  loadSearchIndex().catch(() => undefined);
}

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
  // Stays mounted once opened, so the query survives closing the search.
  const [searchMounted, setSearchMounted] = useState(false);

  const toggleSearch = useCallback(() => {
    setSearchMounted(true);
    setSearchOpen((prev) => !prev);
  }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        toggleSearch();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleSearch]);

  const onHome = pathname === "/";
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={clsx(
          "inset-x-0 top-0 z-40",
          onHome
            ? "header-sky fixed"
            : "sticky border-b border-[var(--border-warm)] bg-[#0b1430]/85 backdrop-blur-md",
        )}
      >
        <div
          className={clsx(
            "mx-auto flex flex-wrap items-center gap-x-2 gap-y-0.5 py-2 text-[var(--sand)] sm:gap-x-7 lg:py-3",
            onHome ? "px-[max(4vw,20px)]" : "max-w-6xl px-6",
          )}
        >
          <Link
            href="/"
            className="group mr-auto inline-flex items-center gap-2.5 whitespace-nowrap font-serif text-xl leading-none sm:gap-3 sm:text-2xl text-[var(--sand)]"
          >
            <SunMark className="h-7 w-7 text-amber-200 transition-transform duration-500 group-hover:rotate-45" />
            <span>Baltic Gods</span>
          </Link>

          <div className="contents">
            <nav
              aria-label="Main navigation"
              className="-mx-5 flex w-[calc(100%+2.5rem)] items-center gap-x-5 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:w-auto lg:gap-x-6 lg:overflow-visible lg:px-0 max-lg:order-last"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.key}
                    href={link.href}
                    className={clsx(
                      "relative whitespace-nowrap py-2 text-[1.06rem] transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-amber-200 after:transition-opacity",
                      active
                        ? "text-amber-200 after:opacity-100"
                        : "text-[var(--sand)] after:opacity-0 hover:after:opacity-100",
                      link.href === "/" && "max-lg:hidden",
                    )}
                  >
                    {strings.nav[link.key]}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center sm:gap-2">
              <button
                type="button"
                onClick={toggleSearch}
                onPointerEnter={warmSearch}
                onFocus={warmSearch}
                aria-label={strings.search.openSearch}
                title={`${strings.search.openSearch} (Ctrl+K)`}
                className="inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-full px-3 text-[var(--sand)] transition hover:bg-white/10 hover:text-amber-100"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-[1.1rem] w-[1.1rem]"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="hidden text-sm opacity-75 xl:inline">⌘K</span>
              </button>

              <div className="flex items-center text-base">
                {SUPPORTED_LANGUAGES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-label={`Switch to ${code.toUpperCase()}`}
                    aria-pressed={language === code}
                    onClick={() => setLanguage(code)}
                    className={clsx(
                      "h-10 min-w-9 px-2 uppercase transition-colors",
                      language === code
                        ? "border-b-2 border-amber-200 text-amber-200"
                        : "border-b-2 border-transparent text-[var(--sand)] opacity-80 hover:text-amber-100 hover:opacity-100",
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
      {searchMounted && <GlobalSearchModal open={searchOpen} onClose={closeSearch} />}
    </>
  );
}
