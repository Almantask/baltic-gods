'use client';

import { useMemo, useState } from "react";
import { DeityCard } from "@/components/DeityCard";
import { JuostaDivider } from "@/components/BalticMotifs";
import { useTranslation } from "@/lib/i18n";
import { filterDeities } from "@/lib/search";
import { MAJOR_DEITY_SLUGS } from "@/lib/deity-visuals";
import type { DeityCardData, Domain } from "@/types/content";

const domainOrder: Domain[] = ["God", "Creature", "Person"];
const domainKey: Record<Domain, "domainGod" | "domainCreature" | "domainPerson"> = {
  God: "domainGod",
  Creature: "domainCreature",
  Person: "domainPerson",
};

function getInitialLetter(name: string): string {
  const first = name.trim().charAt(0).toUpperCase();
  const normalized = first.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return /^[A-Z]$/.test(normalized) ? normalized : "#";
}

export function PantheonContent({ deities }: { deities: DeityCardData[] }) {
  const { strings } = useTranslation();
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<Domain | undefined>(undefined);
  const [tier, setTier] = useState<"all" | "major">("all");
  const [letter, setLetter] = useState<string | undefined>(undefined);

  const domainFiltered = useMemo(
    () => filterDeities(deities, { query, domain }),
    [deities, query, domain],
  );

  const tierFiltered = useMemo(
    () =>
      tier === "major"
        ? domainFiltered.filter((deity) => MAJOR_DEITY_SLUGS.has(deity.slug))
        : domainFiltered,
    [domainFiltered, tier],
  );

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    tierFiltered.forEach((deity) => set.add(getInitialLetter(deity.name)));
    return Array.from(set).sort();
  }, [tierFiltered]);

  const filtered = useMemo(() => {
    if (!letter) return tierFiltered;
    return tierFiltered.filter((deity) => getInitialLetter(deity.name) === letter);
  }, [tierFiltered, letter]);

  const ordered = useMemo(() => {
    const priority = ["medine", "perkunas", "zemyna", "bangputys", "saule", "laima"];
    return [...filtered].sort((a, b) => {
      const aIdx = priority.indexOf(a.slug);
      const bIdx = priority.indexOf(b.slug);
      if (aIdx !== -1 || bIdx !== -1) {
        return (aIdx === -1 ? 99 : aIdx) - (bIdx === -1 ? 99 : bIdx);
      }
      return a.name.localeCompare(b.name, "lt");
    });
  }, [filtered]);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[300px_1fr]">
      <aside className="glass rounded-xl p-6 lg:sticky lg:top-24 lg:self-start">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-amber-200">
          {strings.pantheon.title}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
          {strings.pantheon.intro}
        </p>

        <label className="mt-5 block text-sm text-zinc-200">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)]">
            {strings.pantheon.searchPlaceholder}
          </span>
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLetter(undefined);
            }}
            className="mt-2 w-full rounded-lg border border-[var(--border-warm)] bg-[#0a1230]/85 px-3.5 py-2.5 text-sm text-amber-50 placeholder:text-zinc-500 transition focus:border-amber-200/60 focus:outline-none"
            placeholder="Thunder, fate, earth..."
          />
        </label>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sand-muted)]">
            {strings.pantheon.tierLabel}
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setTier("all");
                setLetter(undefined);
              }}
              aria-pressed={tier === "all"}
              className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold tracking-wide transition ${
                tier === "all"
                  ? "border-amber-200/60 bg-amber-200/15 text-amber-100"
                  : "border-[var(--border-warm)] bg-white/[0.03] text-zinc-300 hover:border-amber-200/35"
              }`}
            >
              {strings.pantheon.tierAll}
            </button>
            <button
              type="button"
              onClick={() => {
                setTier("major");
                setLetter(undefined);
              }}
              aria-pressed={tier === "major"}
              className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold tracking-wide transition ${
                tier === "major"
                  ? "border-amber-200/60 bg-amber-200/15 text-amber-100"
                  : "border-[var(--border-warm)] bg-white/[0.03] text-zinc-300 hover:border-amber-200/35"
              }`}
            >
              {strings.pantheon.tierMajor}
            </button>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sand-muted)]">
            {strings.pantheon.filters}
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setDomain(undefined);
                setLetter(undefined);
              }}
              aria-pressed={!domain}
              className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                !domain
                  ? "border-amber-200/60 bg-amber-200/15 text-amber-100"
                  : "border-[var(--border-warm)] bg-white/[0.03] text-zinc-300 hover:border-amber-200/35"
              }`}
            >
              {strings.pantheon.all}
            </button>
            {domainOrder.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setDomain(item);
                  setLetter(undefined);
                }}
                aria-pressed={domain === item}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  domain === item
                    ? "border-amber-200/60 bg-amber-200/15 text-amber-100"
                    : "border-[var(--border-warm)] bg-white/[0.03] text-zinc-300 hover:border-amber-200/35"
                }`}
              >
                {strings.pantheon[domainKey[item]]}
              </button>
            ))}
          </div>
        </div>

        <blockquote className="mt-6 rounded-lg border-l-2 border-amber-200/50 bg-[#0a1230]/70 px-4 py-3 text-xs leading-relaxed text-zinc-300">
          <p className="italic text-amber-100/90">“{strings.pantheon.quote}”</p>
          <p className="mt-1.5 text-[var(--sand-muted)]">{strings.pantheon.archivistNote}</p>
        </blockquote>
      </aside>

      <section className="min-w-0">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200">
            {strings.pantheon.title}
          </p>
          <h1 className="text-4xl font-semibold text-amber-50 sm:text-5xl">
            {strings.pantheon.editorialLedger}
          </h1>
          <p className="text-sm text-[var(--sand-muted)]">
            {filtered.length} {strings.pantheon.figuresArchived} ·{" "}
            {domain ? strings.pantheon[domainKey[domain]] : strings.pantheon.all}{" "}
            {strings.pantheon.domains}
          </p>
        </div>

        <JuostaDivider className="my-5" />

        {availableLetters.length > 3 && (
          <div
            aria-label="Alphabetical index"
            className="mb-5 flex flex-wrap items-center gap-1"
          >
            <button
              type="button"
              onClick={() => setLetter(undefined)}
              className={`rounded px-2 py-1 text-xs font-semibold uppercase tracking-wider transition ${
                !letter
                  ? "bg-amber-200/20 text-amber-100"
                  : "text-zinc-400 hover:bg-white/5 hover:text-amber-100"
              }`}
            >
              {strings.pantheon.allLetters}
            </button>
            {availableLetters.map((char) => (
              <button
                key={char}
                type="button"
                onClick={() => setLetter(letter === char ? undefined : char)}
                className={`min-w-[1.7rem] rounded px-1.5 py-1 text-xs font-semibold transition ${
                  letter === char
                    ? "bg-amber-200/20 text-amber-100"
                    : "text-zinc-400 hover:bg-white/5 hover:text-amber-100"
                }`}
              >
                {char}
              </button>
            ))}
          </div>
        )}

        {ordered.length === 0 ? (
          <div className="glass rounded-xl p-10 text-center text-sm text-[var(--sand-muted)]">
            {strings.pantheon.noResults}
          </div>
        ) : (
          <div className="card-archive grid grid-cols-1 gap-4 md:grid-cols-2">
            {ordered.map((deity) => (
              <DeityCard
                key={deity.slug}
                deity={deity}
                highlight={deity.slug === "medine"}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
