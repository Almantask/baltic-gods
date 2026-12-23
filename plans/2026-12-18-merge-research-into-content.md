# Merge `ai/research` into the content pages

Date: 2026-12-18

## Goal

1. Every unique, verified detail in `ai/research/` ends up on a content page (deity, creature, person, location, or story): MDX body in `en`/`lt`/`lv` plus the `meta` fields.
2. `ai/research/` is deleted.
3. No agent, skill, or workflow writes to `ai/research/` again. Research goes straight into the content pages.

## What exists today

| Item | Count | Notes |
|---|---|---|
| `ai/research/translations/*.md` dossiers | 235 | Each has: Overview (EN/LT/LV paragraphs), Primary Source Details, Key Metadata (region, tribe, period, symbols, animals, day, function, etymology, references) |
| `ai/research/baltic_mythology_checklist.md` | 1 | Source-abbreviation table + status checklist |
| Deity/creature/person pages | 162 × 3 langs | Already structured into the 6 deity-details sections, and many are richer than their dossier |
| Location pages | 121 × 3 langs | |
| Story pages | 16 × 3 langs | |

How the dossiers map onto pages, by filename:

- **94 dossiers → one deity page each** (e.g. `perkunas.md` → `gods/*/perkunas.mdx`).
- **21 dossiers → one location page each** (e.g. `aukstaitija-oaks.md`).
- **120 dossiers have no page with a matching slug.** They fall into these groups:
  - **Aliases and already-merged entities.** Examples: `medeina` → `medine`, `perkunas_tikras` / `diviriks` / `proto_perkunas` → `perkunas`, `potrimpas` → `patrimpas`, `pergrubrius` → `pergrubrijus`, `gabijos_ugnis` → `gabija`. Also the four goddesses whose MDX was just deleted (`bird_goddess`, `deer_mother`, `snake_goddess`, `white_lady`).
  - **Group dossiers covering many beings.** `creatures_lt_1/2`, `creatures_lv_1`, `creatures_pr`, `minor_spirits_1/2`, `household_spirits`, `water_spirits`, `field_lords`, `*_mates`, `legendary_*`, `pr_warriors`, `sudovian_spirits`, and similar. Each must be split, and its parts routed to several pages.
  - **Festivals and calendar days.** `kucios`, `jani`, `uzgavenes`, `velu_laiks`, `vellines`, `lieldienas`, `sekmines`, `zoline`, `martindiena`, `mikelis`, `meteni`, `grabnycios`, `jurgi`, `peterdiena`, `usindiena`, `maras_diena`, and others. **There is no festival content type.** See decision D1.
  - **Concepts and themes.** `basic_myth`, `cosmic_forest`, `sacred_animals`, `sacred_locations`, `supreme_titles`, `roman_mapped_gods`, `vaidilos_vaidilutes`, `romowe_fire`, `laime_abstract`. These fold into the most relevant deity, location, or story pages.

## Decisions needed before bulk work

- **D1 — Festivals. ✅ Decided (2026-12-18): new `festivals` content type** with its own route, `meta`, and trilingual MDX. Built in Phase 1b, before any festival content is merged. Patron pages get a short cross-link to the festival, not a copy of its content.
- **D2 — Beings with only a dossier.** Group files name beings that have no page. For each one: create a new page if it has ≥2 references; otherwise fold it into a parent page's "Regional Variants & Alternate Names". *(Recommended: this threshold.)*
- **D3 — Conflicts.** When a dossier contradicts a page, keep the page. Log the conflict in Section 6 as `disputed` rather than silently choosing one. Some dossiers contain claims the pages already corrected (e.g. the goat-chariot note on Perkūnas).

## Phase 0 — Safety net

1. Commit or stash the current uncommitted work. There are many modified and deleted files on `main`. Then branch `merge-research-into-content`.
2. Tag the pre-merge state (`pre-research-merge`), so the dossiers stay recoverable from git history after deletion.

## Phase 1 — Build the routing manifest

Write a one-off script, `scripts/research-merge/build-manifest.ts`. It produces `research-manifest.json` with one row per dossier section:

```jsonc
{ "dossier": "creatures_lt_1.md", "section": "Laumė",
  "target": { "kind": "deity", "slug": "laume" },   // or location / story / new / drop
  "status": "pending" }                             // pending | merged | no-unique-content | flagged
```

- Auto-route the 115 exact slug matches.
- Auto-route aliases by matching the dossier title and its names against each page's `meta.altNames` and `meta.keywords`.
- Route the remaining sections by hand (group files, festivals per D1, concepts). Review this manifest in a PR before any content changes.
- **Routing decisions live in [2026-12-18-research-routing-choices.md](2026-12-18-research-routing-choices.md).** It has 328 entries, each with option A / option B and a Choice column. The manifest script takes its targets from the Choice column.
- Festival rows get `"target": { "kind": "festival", "slug": "..." }`. Candidate festival dossiers to confirm while routing:
  - **Calendar feasts:** `kucios`, `ziemassvétki`, `kaladu_vakaras`, `bluka_vakars`, `grabnycios`, `meteni`, `uzgavenes`, `pavasario_lygiadienis`, `lieldienas`, `jurgi`, `sekmines`, `jani`, `rasos_jonines`, `peterdiena`, `zoline`, `mikelis`, `martindiena`, `maras_diena`, `usindiena`, `velu_laiks`, `vellines`, `perkunas_svente`, `perkunos_festival`.
  - **Agrarian and life-cycle rites:** `pirmoji_arba`, `apjumibas`, `atlaibos`, `devintos`, `ilges`, `sambariai`, `budeli`.
  - **Duplicates to merge into one festival page:** `jani` + `rasos_jonines` (one midsummer page with LT/LV variants), `velu_laiks` + `vellines` + `ilges`, `perkunas_svente` + `perkunos_festival`, `kucios` + `ziemassvétki` (to confirm).
  - **Not festivals despite similar names:** beings such as `janis`, `martins`, `mikelis` if a being page exists, `velu_mate`, `kupole`, `dozinktuvejs`. These stay deity pages.

## Phase 1b — Build the festival content type

Mirror the stories/locations pattern so it slots into the existing pipeline:

| Area | Change |
|---|---|
| `src/types/content.ts` | Add `FestivalMeta` / `FestivalEntry`. Fields:<br>• `slug`, plus `name` / `summary` / `altNames` per language<br>• `date`: a fixed date, or a movable rule such as "Shrove Tuesday" or "around the solstice"<br>• `season`, `traditions` (LT / LV / PR)<br>• `beings`: deity slugs<br>• `locationIds`, `storySlugs`<br>• the mandatory `regionDetails` / `tribe` / `period` / `references` (≥2)<br>• `heroImage`, `accent` |
| `src/content/festivals/` | `meta.ts`, `index.ts`, `{en,lt,lv}/[slug].mdx`. The MDX uses fixed sections: 1. Name & Attestation; 2. Date & Calendar Place; 3. Customs & Rites; 4. Foods, Songs & Masks; 5. Beings & Places; 6. Academic Fact-Check & Navigation Brief |
| `scripts/generate-content.ts` | Add `FESTIVALS_DIR` generation, the same way as stories and locations |
| `src/app/festivals/page.tsx` | Calendar-ordered list, grouped by season |
| `src/app/festivals/[slug]/` | `page.tsx` + `FestivalDetailContent.tsx` with `generateStaticParams`, because the site is a static export on GitHub Pages |
| `src/components/TopNav.tsx`, `Footer.tsx`, `src/lib/i18n.tsx` | Nav entry and EN/LT/LV labels |
| `src/lib/search.ts` | Include festivals in search |
| Deity and location detail pages | A "Festivals" block that lists festivals whose `beings` / `locationIds` include this page (a reverse lookup, so festival data is stored only once) |
| Tests | Jest tests for list and detail, following `stories.test.tsx` / `story-detail.test.tsx`; a Playwright route check in `e2e/pages.spec.ts`; the validator checks festival links |

Run this as its own PR, with 2–3 seed festivals (e.g. Jāņi/Joninės, Užgavėnės, Vėlinės), so the type, route, and design get reviewed by code-reviewer and product-designer before the bulk merge.

**Status (2026-12-18): built on branch `merge-research-into-content`, not committed.**

- **Seeds:** `uzgavenes`, `jani`, `velines`, each written in `en`/`lt`/`lv` and checked against VLE, Šaknys 2015 (*Folklore* 60), LSM and LRT.
- **Section 4 heading** is "Foods, Songs and Symbols" rather than "…Masks", so it fits festivals that have no masks.
- **Shared fix:** `DeityLoreBody` now keys its container by `contentKey`. This fixes an existing crash (`removeChild`) when switching language on any deity page.
- **Findings that affect routing:**
  - **Ilgės is the older name of Vėlinės, not a separate feast.** Rows 197–198 should merge into one page (`fest: velines`); this is pre-empted by `velines.altNames`.
  - **Several dossier claims are wrong or unsourced:**
    - the *užgauti* etymology;
    - the Winter-vs-Spring framing of the Užgavėnės fight (it is Lašininis vs Kanapinis);
    - Velnias and Giltinė presiding over Vėlinės;
    - the UNESCO listing of Jāņi.

    Phase 2 should treat dossier claims as leads to verify, not as facts.

## Phase 2 — Diff each dossier against its target page

For each manifest row, extract the **unique** facts: anything in the dossier that the target page (all 3 languages and `meta`) does not already say. Check these categories:

| Dossier field | Destination on page |
|---|---|
| Overview facts (EN/LT/LV) | Matching section 1–5 of the MDX, in all three languages |
| Primary Source Details | Section 6 (Fact-Check & Navigation Brief), plus the `meta.references` array |
| Region / Tribe / Period | `meta.regionDetails` / `tribe` / `period` (only where more specific than the current value) |
| Symbols / Animals / Day | `meta.symbols`, the Section 3 visuals, and the Section 5 calendar |
| Etymology | Section 1 |
| Alternate names | `meta.altNames` + `keywords` / `keywordsByLang` |
| Related locations | `meta.locations` / the location page's `deity` field |

Write the result per row as a small "delta" note in the manifest. If nothing is new, mark the row `no-unique-content`. Expect many rows here, because pages like `perkunas.mdx` already go beyond their dossier.

**Status (2026-12-18):**

- **Finder built:** `scripts/research-merge/find-new-facts.ts` writes `new-facts.json`.
- **Coverage:** 7,330 claims checked; 4,295 are not on their target page. They spread across 222 target pages; 9 targets have nothing new.
- **By kind:**
  - metadata items: 2,356
  - source notes: 717
  - overview sentences: 972
  - references: 250
- **Spot-check result:** most of them are generic or unsourced (e.g. Apidėmė "Dog (guardian)", Dievaitis "Symbol: Plow"). Per the `deity-details` / `fact-check` house rules, each one needs verifying before it can be written to a page; unverified claims go to chat, never to a page.

## Phase 3 — Apply the deltas (batched, parallelisable)

- Batch by target page, not by dossier, so each page is edited once. Batch size: about 15 pages. Sequence: deities (gods → creatures → people), then festivals (new pages, from Phase 1b), then locations, then stories.
- When a deity page already holds festival details (e.g. Jāņi customs on `janis`), move them to the festival page and leave a one-line summary plus a link. This avoids keeping the same content in two places.
- For each page:
  - Insert the facts in the deity-details section style.
  - Keep Sections 1–5 free of citations; citations go in Section 6 only, per the research skill.
  - Write `en`, `lt`, and `lv` together. Use the dossier's own LT/LV paragraphs as source text, not machine-translated English.
- Apply AGENTS.md rules: never add unverified claims. Any delta the dossier itself marks uncertain, or that conflicts with the page (D3), is flagged into Section 6, not stated as fact.
- New pages from D2 follow the existing `meta/part-*.ts` and `gods|creatures|people/{en,lt,lv}` layout, then run `scripts/generate-content.ts`.
- Mark each manifest row `merged` once its page is done.
- Pipeline fit: research-orchestrator handles fact checking for flagged rows; code-reviewer and product-designer review each batch PR.

## Phase 4 — Relocate what isn't per-entity content

- **The checklist's source-abbreviation table** (Łas, Str, Prae, Vel…) → merge into `ai/agents/resources/sources.md`. Keep that file; it's a source register, not research output.
- **The checklist's status tracking** → drop it. The content index (`src/content/*/index.ts`) is now the source of truth for what exists. If a "to research" backlog is still wanted, make it a short list in `ai/agents/resources/backlog.md` (names only, no content).

## Phase 5 — Stop `ai/research` from being filled

Update every reference so research flows straight into content:

| File | Change |
|---|---|
| `AGENTS.md` | Remove `research/` from the tree and drop the checklist line. State that research output goes directly into `src/content/**` pages, and that `ai/research/` must not be recreated |
| `ai/skills/research/SKILL.md` | Delete step "Update `ai/research/baltic_mythology_checklist.md`"; output goes through the deity-details skill only. Also fix the stale `file:///c:/Users/ITWORK/...` link |
| `ai/agents/llm-researcher.agent.md` | Use `sources.md` + the existing content pages as context instead of the checklist |
| `ai/skills/generate-authentic-deity/SKILL.md`, `ai/skills/_shared/baltic-image-guidelines.md` | Read visual traits from `src/content/deities/` only |
| `ai/agents/research-orchestrator.agent.md`, `ai/workflows/*research*.md`, `browser-researcher.agent.md` | Check for any dossier/translation output step and redirect it to the content pages |
| `plans/2026-07-26-plan.md` | Add a note that `ai/research` was retired on this date |
| `.github/agents`, `.gemini/agents` symlinks | Verify they still resolve |
| `AGENTS.md` project structure, `ai/skills/deity-details`, research skill | Add `src/content/festivals/` and its 6-section layout, so festival research lands there directly |

**Guard:** add a check to the content validator/CI (or a Jest test in `src/__tests__/`) that fails if `ai/research/` exists. This keeps it from being refilled.

## Phase 6 — Delete and verify

1. Confirm every manifest row is `merged`, `no-unique-content`, or `flagged` with a Section 6 entry. Zero `pending` rows.
2. `git rm -r ai/research`. Then delete `scripts/research-merge/` and the manifest, or keep the manifest in the PR description as the audit trail.
3. `grep -r "ai/research"` returns nothing outside git history and the dated plan note.
4. Run `npm run lint`, `npm test`, `npm run build`, and `npx playwright test`.
5. Spot-check about 10 pages in all three languages: several group-file beings, two festival pages, and one location. Also confirm that `/festivals` and every `/festivals/[slug]` are generated in the static export, and that the reverse links from deity pages resolve.

## Effort and risk

- The heavy part is Phases 2–3: about 235 dossiers, many-to-many, trilingual. Run them as parallel batches (subagents or sessions, one per page batch). Phase 1's manifest is what makes that safe, because no two batches touch the same page.
- **Biggest risk:** reintroducing claims the pages already corrected. D3 and the "flag, don't state" rule cover this.
- **Second biggest risk:** the deity-index merges in the uncommitted changes. Commit those first (Phase 0), so the manifest is built against the final slugs.

### Wave log

- **Wave 1 (pilot, 2026-12-18).** The 5-hour usage limit stopped all 4 agents, using about 615k subagent tokens in total.
  - **Finished and merged** (meta via `scripts/research-merge/merge-meta-out.ts`): festivals `jani`, `uzgavenes`, `rasos`, `peterdiena`, `zoline`, `usindiena`.
  - **Parked, incomplete:** `kucios` (EN+LT only) and `lieldienas` (no meta) are in `scripts/research-merge/partial/`.
  - **Not started:** `ziemassvetki`, `grabnycios`, `meteni`, `pavasario-lygiadienis`, `maras-diena`, `jurgi`, `pirmoji-arba`, `sekmines`.
  - **Lost:** the agents' rejected-claim lists for the 6 finished pages. If needed, recover them from the agent transcripts under the workflow `wf_fb4b0004-9da` directory.
- **Cost guide:** roughly 25k–40k subagent tokens per page. The remaining ~225 pages need several usage windows; run waves of 4 agents per window.
- **Waves 2–5 (2026-12-19), all merged and tested (80/80):**
  - **Festivals:** all 23 festival pages. Perkunos, Romowe fire, Sodnu and Spring Equinox were declined as not genuine festivals; Jurģi was folded into Ūsiņi.
  - **Deity, location and new pages:** `_batches.json` batches 0–9 are done.
  - **Next:** batch index 10 of `scripts/research-merge/briefs/_batches.json`; 31 batches remain.
  - **Per-page reports:** `scripts/research-merge/reports/` (merge meta with `merge-meta-out.ts`, backfill with `journal-to-reports.ts`).
