'use client';

import { FormEvent, useCallback, useMemo, useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { LazyCoordinatePickerMap } from "@/components/LazyMaps";
import { JuostaDivider } from "@/components/BalticMotifs";
import { HERO_IMAGES, withBasePath } from "@/lib/deity-visuals";
import type { DeityOption } from "@/lib/page-data";

interface FormState {
  location: string;
  guardian: string;
  deities: string[];
  description: string;
  references: string;
  siteType: string;
  coordinates: string;
  uploads: string;
}

const QUICK_PICK_SLUGS = [
  "perkunas",
  "saule",
  "laima",
  "zemyna",
  "velnias",
  "gabija",
  "medine",
  "dievas",
];

export function FieldReportContent({ deities }: { deities: DeityOption[] }) {
  const { strings } = useTranslation();
  const [deityFilter, setDeityFilter] = useState("");
  const [form, setForm] = useState<FormState>({
    location: "",
    guardian: "",
    deities: [],
    description: "",
    references: "",
    siteType: "",
    coordinates: "",
    uploads: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof FormState, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  /** Derive pin position from the coordinates text field. */
  const pin = useMemo<{ lat: number; lng: number } | null>(() => {
    const parts = form.coordinates.split(",").map((s) => s.trim());
    if (parts.length !== 2) return null;
    const lat = parseFloat(parts[0]);
    const lng = parseFloat(parts[1]);
    if (Number.isNaN(lat) || Number.isNaN(lng)) return null;
    return { lat, lng };
  }, [form.coordinates]);

  /** Called when the user long-presses the map to place a pin. */
  const handlePinChange = useCallback(
    (lat: number, lng: number) => {
      setForm((prev) => ({ ...prev, coordinates: `${lat.toFixed(5)}, ${lng.toFixed(5)}` }));
    },
    [],
  );

  const toggleDeity = (slug: string) => {
    setForm((prev) => {
      const exists = prev.deities.includes(slug);
      return {
        ...prev,
        deities: exists
          ? prev.deities.filter((d) => d !== slug)
          : [...prev.deities, slug],
      };
    });
  };

  const filteredDeities = useMemo(() => {
    const q = deityFilter.trim().toLowerCase();
    if (!q) {
      return QUICK_PICK_SLUGS
        .map((slug) => deities.find((deity) => deity.slug === slug))
        .filter((deity): deity is DeityOption => Boolean(deity));
    }
    return deities
      .filter(
        (deity) =>
          deity.name.toLowerCase().includes(q) ||
          deity.slug.toLowerCase().includes(q) ||
          Object.values(deity.altNames).some((n) => n.toLowerCase().includes(q)),
      )
      .slice(0, 18);
  }, [deities, deityFilter]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "rounded-lg border border-[var(--border-warm)] bg-[#0a1230]/85 px-4 py-2.5 text-sm text-amber-50 placeholder:text-zinc-500 transition focus:border-amber-200/60 focus:outline-none";

  return (
    <div className="space-y-8">
      <section
        className="relative overflow-hidden rounded-xl border border-[var(--border-warm)] px-8 py-12 shadow-2xl"
        style={{
          backgroundImage: `linear-gradient(120deg, rgba(6,9,8,0.86) 0%, rgba(8,13,11,0.72) 55%, rgba(6,9,8,0.88) 100%), url(${withBasePath(HERO_IMAGES.field)})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
            {strings.field.eyebrow}
          </p>
          <h1 className="mt-2.5 text-4xl font-semibold text-amber-50 sm:text-5xl">
            {strings.field.title}
          </h1>
          <p className="mt-3 text-base italic text-zinc-200/90 sm:text-lg">
            {strings.field.subtitle}
          </p>
        </div>
      </section>

      <div className="glass rounded-xl p-6 sm:p-8">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <label className="flex flex-col gap-2 text-sm text-zinc-200">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)]">
              {strings.form.location}
            </span>
            <input
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              className={inputClass}
              placeholder="Forest ridge, dune hollow..."
              required
            />
          </label>

          <label className="flex flex-col gap-2 text-sm text-zinc-200">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)]">
              {strings.form.guardian}
            </span>
            <input
              value={form.guardian}
              onChange={(e) => update("guardian", e.target.value)}
              className={inputClass}
              placeholder="Name or crew"
            />
          </label>

          <div className="md:col-span-2 flex flex-col gap-2.5 text-sm text-zinc-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="deity-filter-input"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)]"
              >
                {strings.form.deities}
              </label>
              {form.deities.length > 0 && (
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-amber-200">
                    {form.deities.length} {strings.field.deitySelectedCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => update("deities", [])}
                    className="text-zinc-400 underline underline-offset-2 transition hover:text-amber-100"
                  >
                    {strings.field.clearSelection}
                  </button>
                </div>
              )}
            </div>

            {form.deities.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {form.deities.map((slug) => {
                  const deity = deities.find((option) => option.slug === slug);
                  return (
                    <button
                      type="button"
                      key={slug}
                      onClick={() => toggleDeity(slug)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-amber-200/45 bg-amber-200/15 px-2.5 py-1 text-xs font-medium text-amber-100 transition hover:bg-amber-200/25"
                    >
                      <span>{deity?.name ?? slug}</span>
                      <span aria-hidden="true" className="text-amber-200/70">×</span>
                    </button>
                  );
                })}
              </div>
            )}

            <input
              id="deity-filter-input"
              type="search"
              value={deityFilter}
              onChange={(e) => setDeityFilter(e.target.value)}
              placeholder={strings.field.deitySearchPlaceholder}
              className={inputClass}
            />

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {!deityFilter.trim() && (
                <span className="mr-1 text-xs text-zinc-400">
                  {strings.field.quickPick}
                </span>
              )}
              {filteredDeities.map((deity) => {
                const selected = form.deities.includes(deity.slug);
                return (
                  <button
                    type="button"
                    key={deity.slug}
                    onClick={() => toggleDeity(deity.slug)}
                    aria-pressed={selected}
                    className={`rounded-md border px-2.5 py-1 text-xs transition ${
                      selected
                        ? "border-amber-200/55 bg-amber-200/15 font-semibold text-amber-100"
                        : "border-[var(--border-warm)] bg-white/[0.03] text-zinc-300 hover:border-amber-200/35 hover:text-amber-100"
                    }`}
                  >
                    {deity.name}
                  </button>
                );
              })}
              {deityFilter.trim() && filteredDeities.length === 0 && (
                <span className="text-xs text-zinc-400">{strings.search.noDeities}</span>
              )}
            </div>
          </div>

          <label className="md:col-span-2 flex flex-col gap-2 text-sm text-zinc-200">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)]">
              {strings.form.description}
            </span>
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              className={`${inputClass} min-h-[140px] leading-relaxed`}
              placeholder="Tell us what endures here — landmarks, oral history, offerings, or local traditions..."
              required
            />
          </label>

          <label className="flex flex-col gap-2 text-sm text-zinc-200">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)]">
              {strings.form.references}
            </span>
            <input
              value={form.references}
              onChange={(e) => update("references", e.target.value)}
              className={inputClass}
              placeholder="Links, elders, archives"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm text-zinc-200">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)]">
              {strings.form.siteType}
            </span>
            <input
              value={form.siteType}
              onChange={(e) => update("siteType", e.target.value)}
              className={inputClass}
              placeholder="Grove, hillfort, spring, stone..."
            />
          </label>

          <label className="flex flex-col gap-2 text-sm text-zinc-200">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)]">
              {strings.form.coordinates}
            </span>
            <input
              value={form.coordinates}
              onChange={(e) => update("coordinates", e.target.value)}
              className={`${inputClass} font-mono`}
              placeholder="55.30, 26.00"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm text-zinc-200">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)]">
              {strings.form.uploads}
            </span>
            <input
              value={form.uploads}
              onChange={(e) => update("uploads", e.target.value)}
              className={inputClass}
              placeholder="https://... (link to photos or archival notes)"
            />
          </label>

          <div className="md:col-span-2 space-y-3 pt-2">
            <JuostaDivider />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="font-serif text-lg font-semibold text-amber-100">
                {strings.field.mapCta}
              </p>
              <p className="text-xs text-[var(--sand-muted)]">
                {strings.field.mapInstruction}
              </p>
            </div>
            <LazyCoordinatePickerMap pin={pin} onPinChange={handlePinChange} />
          </div>

          <div className="md:col-span-2 flex flex-wrap items-center gap-4 pt-2">
            <button
              type="submit"
              className="rounded-md bg-[var(--amber)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#22143a] shadow-lg transition hover:bg-[var(--amber-bright)]"
            >
              {strings.field.submit}
            </button>
            {submitted && (
              <p className="text-sm italic text-amber-100">
                {strings.field.confirmation}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
