# Baltic Gods — Complete Deity & Mythological Being Image Generation Plan

## Live Overall Progress

- **Completed Entities (`3/3` distinct `epic-fantasy` full-body variants)**: `6 / 162`
- **In-Progress Entities**: `2`
- **Total Verified Images (Active: `epic-fantasy` distinct full-body variants)**: `22 / 486`
- **Last Updated**: `2026-12-22 13:37 (Europe/Vilnius)`

---

## 1. Scope & Inventory

Every deity, mythological creature, and mythological hero/person in `src/content/deities/` will receive **3 distinct full-body appearance variants** (`v1`, `v2`, `v3`; `2:3` three-quarter 45° view) in the currently active style using the [generate-authentic-deity](../skills/generate-authentic-deity/SKILL.md) skill and [baltic-image-guidelines.md](../skills/_shared/baltic-image-guidelines.md):

- **1 Active Artistic Style**:
  1. `epic-fantasy` — [generate-image-epic-fantasy](../skills/generate-image-epic-fantasy/SKILL.md) *(active default)*
- **Paused Styles (on explicit request only)**:
  - `folk-pastel` — [generate-image-colored-folk-illustration](../skills/generate-image-colored-folk-illustration/SKILL.md)
  - `art-nouveau-fantasy` — [generate-image-art-nouveau-fantasy](../skills/generate-image-art-nouveau-fantasy/SKILL.md)
- **3 Distinct Full-Body Variants per Entity (`epic-fantasy`)**:
  - `<slug>-epic-fantasy-fullbody-45deg-v1.png` *(existing `<slug>-epic-fantasy-fullbody-45deg.png` counts as `v1`)*
  - `<slug>-epic-fantasy-fullbody-45deg-v2.png`
  - `<slug>-epic-fantasy-fullbody-45deg-v3.png`
- **Output Path**: `public/images/deities/<slug>/epic-fantasy/`

### Total Volume
| Category | Source Folder | Count | Target Images (×3) |
| :--- | :--- | ---: | ---: |
| **Gods & Deities** | `src/content/deities/gods/en/*.mdx` | 136 | 408 |
| **Mythological Creatures** | `src/content/deities/creatures/en/*.mdx` | 11 | 33 |
| **Mythological People & Heroes** | `src/content/deities/people/en/*.mdx` | 15 | 45 |
| **Total** | | **162** | **486** |

---

## 2. Priority Queue & Progress Checklist

> **Marking Rules**: Update each entity's line **immediately after verifying each generated variant** (`1/3`, `2/3`, `[x]` at `3/3`) and update **Live Overall Progress** above. After finishing `3/3` for one entity, immediately move to the next incomplete entity until quota is exhausted.

### Phase 1 — Core Pantheon & Flagship Deities (20 gods)
- [x] `perkunas` — **3/3** (`v1`, `v2`, `v3` verified)
- [ ] `dievas` — **2/3** (`v2`, `v3` verified; `v1` pending redo)
- [x] `laima` — **3/3** (`v1`, `v2`, `v3` verified)
- [x] `zemyna` — **3/3** (`v1`, `v2`, `v3` verified)
- [x] `velnias` — **3/3** (`v1`, `v2`, `v3` verified)
- [x] `saule` — **3/3** (`v1`, `v2`, `v3` verified)
- [x] `menulis` — **3/3** (`v1`, `v2`, `v3` verified)
- [ ] `gabija` — **2/3** (`v1`, `v3` verified)
- [ ] `milda` — 0/3
- [ ] `medine` — 0/3
- [ ] `zvoruna` — 0/3
- [ ] `ausrine` — 0/3
- [ ] `austeja` — 0/3
- [ ] `giltine` — 0/3
- [ ] `mara` — 0/3
- [ ] `patrimpas` — 0/3
- [ ] `patollo` — 0/3
- [ ] `bangputys` — 0/3
- [ ] `vejopatis` — 0/3
- [ ] `usins` — 0/3

### Phase 2 — Mythological Creatures (11 creatures)
- [ ] `aitvaras` — 0/3
- [ ] `kaukas` — 0/3
- [ ] `markopoles` — 0/3
- [ ] `milzinai` — 0/3
- [ ] `slogute` — 0/3
- [ ] `smok` — 0/3
- [ ] `sumpurnis` — 0/3
- [ ] `vadatajs` — 0/3
- [ ] `veles` — 0/3
- [ ] `vilkacis` — 0/3
- [ ] `zaltys` — 0/3

### Phase 3 — Mythological People & Legendary Figures (15 people)
- [ ] `birute` — 0/3
- [ ] `egle` — 0/3
- [ ] `herkus-monte` — 0/3
- [ ] `kangars` — 0/3
- [ ] `kurbads` — 0/3
- [ ] `lacplesis` — 0/3
- [ ] `lizdeika` — 0/3
- [ ] `namejs` — 0/3
- [ ] `neringa` — 0/3
- [ ] `pajauta` — 0/3
- [ ] `prutenis` — 0/3
- [ ] `sovijus` — 0/3
- [ ] `spidola` — 0/3
- [ ] `sventaragis` — 0/3
- [ ] `videvutis` — 0/3

### Phase 4 — Extended Pantheon, Regional Deities & Latvian *Mātes* (116 gods)
- [ ] `algis` — 0/3
- [ ] `apideme` — 0/3
- [ ] `aspelenie` — 0/3
- [ ] `asvieniai` — 0/3
- [ ] `atlaibos` — 0/3
- [ ] `auschauts` — 0/3
- [ ] `ausra` — 0/3
- [ ] `autrimpas` — 0/3
- [ ] `bangu-mate` — 0/3
- [ ] `bendikas` — 0/3
- [ ] `birzulis` — 0/3
- [ ] `bubilas` — 0/3
- [ ] `cela-mate` — 0/3
- [ ] `cerklicing` — 0/3
- [ ] `dalia` — 0/3
- [ ] `dausos` — 0/3
- [ ] `debesu-kareivis` — 0/3
- [ ] `deive` — 0/3
- [ ] `deives-valdytojos` — 0/3
- [ ] `dekla` — 0/3
- [ ] `devintos` — 0/3
- [ ] `dimstipatis` — 0/3
- [ ] `drebkulys` — 0/3
- [ ] `duobkasis` — 0/3
- [ ] `ejaguste` — 0/3
- [ ] `erketus` — 0/3
- [ ] `ezeru-seimininke` — 0/3
- [ ] `gabjauja` — 0/3
- [ ] `ganiklis` — 0/3
- [ ] `gardaitis` — 0/3
- [ ] `gegute` — 0/3
- [ ] `giraitis` — 0/3
- [ ] `gulbi` — 0/3
- [ ] `indraja` — 0/3
- [ ] `janis` — 0/3
- [ ] `javine` — 0/3
- [ ] `jievaras` — 0/3
- [ ] `jumis` — 0/3
- [ ] `junda` — 0/3
- [ ] `juras-mate` — 0/3
- [ ] `kapu-mate` — 0/3
- [ ] `karta` — 0/3
- [ ] `kaupolis` — 0/3
- [ ] `kelukis` — 0/3
- [ ] `kempe` — 0/3
- [ ] `kirnis` — 0/3
- [ ] `kizmas` — 0/3
- [ ] `kovas` — 0/3
- [ ] `krumine` — 0/3
- [ ] `kurke` — 0/3
- [ ] `kurvaitis` — 0/3
- [ ] `ladutis` — 0/3
- [ ] `lauksargis` — 0/3
- [ ] `laumes` — 0/3
- [ ] `lazdona` — 0/3
- [ ] `lietus-mate` — 0/3
- [ ] `lietuvonis` — 0/3
- [ ] `linksmine` — 0/3
- [ ] `lopu-mate` — 0/3
- [ ] `lygyna` — 0/3
- [ ] `majas-mate` — 0/3
- [ ] `maro-deive` — 0/3
- [ ] `martins` — 0/3
- [ ] `miglas-mate` — 0/3
- [ ] `miline` — 0/3
- [ ] `negali` — 0/3
- [ ] `pagirnis` — 0/3
- [ ] `pergrubrijus` — 0/3
- [ ] `perkuno-kulka` — 0/3
- [ ] `perkuno-ozelis` — 0/3
- [ ] `perkuno-rykste` — 0/3
- [ ] `piena-mate` — 0/3
- [ ] `pilvytis` — 0/3
- [ ] `pirts-mate` — 0/3
- [ ] `pizius` — 0/3
- [ ] `pjutis-dievas` — 0/3
- [ ] `prigirstis` — 0/3
- [ ] `puskaitis` — 0/3
- [ ] `ragana` — 0/3
- [ ] `ragutis` — 0/3
- [ ] `rasa` — 0/3
- [ ] `ratainica` — 0/3
- [ ] `rungis` — 0/3
- [ ] `salaus` — 0/3
- [ ] `salna-mate` — 0/3
- [ ] `samanis` — 0/3
- [ ] `saukstis` — 0/3
- [ ] `saules-meitas` — 0/3
- [ ] `sietynas` — 0/3
- [ ] `silinytis` — 0/3
- [ ] `skalsa` — 0/3
- [ ] `slaitis` — 0/3
- [ ] `spindulys` — 0/3
- [ ] `srutis` — 0/3
- [ ] `sutartiniu-dievaiciai` — 0/3
- [ ] `sutvaras` — 0/3
- [ ] `swayxtix` — 0/3
- [ ] `tavalas` — 0/3
- [ ] `teliavelis` — 0/3
- [ ] `tiklis` — 0/3
- [ ] `tiruma-mate` — 0/3
- [ ] `udens-mate` — 0/3
- [ ] `ugniazaltis` — 0/3
- [ ] `upes-mate` — 0/3
- [ ] `upinis` — 0/3
- [ ] `vaiva` — 0/3
- [ ] `vaizgantas` — 0/3
- [ ] `vakarine` — 0/3
- [ ] `veja-mate` — 0/3
- [ ] `veliuona` — 0/3
- [ ] `velnio-motina` — 0/3
- [ ] `vetustis` — 0/3
- [ ] `vilku-mate` — 0/3
- [ ] `zaltvyksles` — 0/3
- [ ] `zemepatis` — 0/3
- [ ] `ziburinis` — 0/3

---

## 3. Execution Protocol for Each 2-Hour Automated Run

Each scheduled run (every 2 hours, `Europe/Vilnius`) must execute the following idempotent loop:

1. **Audit Disk State**:
   - Inspect `public/images/deities/<slug>/epic-fantasy/` for entities in Priority Queue order (Phase 1 → 2 → 3 → 4).
   - An entity is **complete** (`3/3`) when 3 distinct full-body PNGs exist and are verified (`fullbody-45deg-v1.png` or legacy `fullbody-45deg.png`, plus `fullbody-45deg-v2.png` and `fullbody-45deg-v3.png`).
   - Select the **first incomplete entity** (finishing partial entities first, then moving to the next).
2. **Gather Lore & Design 3 Distinct Website-Derived Concepts**:
   - Read the entity's `.mdx` file under `src/content/deities/{gods,creatures,people}/en/<slug>.mdx`. (`ai/research/` was retired on 2026-12-18; its content now lives in the deity pages.)
   - Follow [baltic-image-guidelines.md](../skills/_shared/baltic-image-guidelines.md) to design **3 genuinely distinct appearance concepts (`v1`, `v2`, `v3`)** strictly from the entity's website page (check existing entities in `public/images/deities/` so no deity clones another; never paste generic costume templates; **give every entity—and each of its 3 variants—a distinct facial expression and emotional temperament grounded in its historical/folkloric personality**, avoiding a uniform stoic/blank stare). Resolve canonical symbolism without asking interactive questions during unattended runs.
3. **Generate Missing Distinct Variants & Continue Until Quota**:
   - Never overwrite existing verified PNGs.
   - Generate each missing variant (`v1`, `v2`, `v3`) **independently** (do **not** pass `v1` as an image reference to `v2` or `v3`, so all 3 are distinct visual designs), save as genuine PNGs, and visually verify each via `read_file`.
   - **Mark progress as you go**: Immediately after verifying each image (or completed entity `3/3`), update this file (`ai/plans/deity-image-generation-plan.md`):
     - Update the entity's count (`1/3`, `2/3`, `[x]` at `3/3`) and the **Live Overall Progress** counters at the top (`Completed Entities`, `In-Progress Entities`, `Total Verified Images`, `Last Updated`).
   - **Run until quota**: Once an entity reaches `3/3`, immediately advance to the next incomplete entity in the Priority Queue and keep generating until `image-generator` hits quota (`HTTP 429 RESOURCE_EXHAUSTED`) or fails.
4. **Handle Failures & Quota Limits Gracefully**:
   - If `image-generator` fails or returns `HTTP 429 RESOURCE_EXHAUSTED` (quota exhausted), **stop generating immediately** without retrying in a loop.
   - **If at least 1 new image was successfully generated and verified** before stopping: update the entity's checklist line, **Live Overall Progress** counters, and append a row to Section 4 (**Live Progress Log**).
   - **If generation failed with 0 new verified images**: **Do nothing** to this file — do not edit counters, checkboxes, or append a failed/zero-output row to Section 4.

---

## 4. Live Progress Log

| Timestamp (Europe/Vilnius) | Entity | Generated This Run | Entity Status | Notes |
| :--- | :--- | ---: | :--- | :--- |
| 2026-12-18 17:06 | `perkunas` | 7 (active styles) | 7/12 (`epic-fantasy` 4/4, `art-nouveau-fantasy` 2/4, `folk-pastel` 1/4) | Hit HTTP 429 quota (~22:03 reset). All 3 style anchors saved on disk. |
| 2026-12-18 17:28 | `perkunas` | 0 (test run) | 7/12 | Verified automation test run: picked `art-nouveau-fantasy` Portrait Profile, stopped gracefully on HTTP 429 (~22:02 reset). |
| 2026-12-18 22:57 | `perkunas` | 5 | 12/12 (`epic-fantasy` 4/4, `folk-pastel` 4/4, `art-nouveau-fantasy` 4/4) | Completed `art-nouveau-fantasy` (Portrait Profile, Full-Body Profile) and `folk-pastel` (Portrait 45°, Portrait Profile, Full-Body Profile; storm-blue accent) from existing 45° anchors. All 12 active PNGs verified on disk. Next up: `dievas`. |
| 2026-12-19 10:52 | `dievas` | 0 (reset) | 0/12 | Discarded initial 8 `dievas` images because they reused Perkūnas's silhouette/costume template. Updated `baltic-image-guidelines.md` to enforce strictly website-derived, unique visual designs per entity. Ready to regenerate `dievas` from scratch after quota reset (~15:33). |
| 2026-12-19 15:15 | `dievas` | 2 | 2/4 (`epic-fantasy`: 2/4) | Generated and visually verified `fullbody-45deg` (visual anchor) and `portrait-45deg` using strictly website-derived humble elder design (ash-grey coat-mantle *pelēks mētelis*, silver-grey shoulder-mantle *sudrabiņa mētelītis*, gnarled walking staff, subtle *Dieva zīme* upward-triangle embroidery/carving). Hit HTTP 429 quota (~15:33 reset) on `portrait-profile` and `fullbody-profile`; next run resumes `dievas` from anchor. |
| 2026-12-19 15:42 | `perkunas` | 2 | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Generated and visually verified `v2` (*Pērkoņtēvs* older thunder-hammer *milna* & *Perkūno kulkos* aspect in burnt-ember wool kaftan without cloak) and `v3` (*Diviriks* / *Perkūnas Tikras* sovereign martial aspect with bronze oak-leaf brow-band, riveted leather cuirass, symmetric oxblood mantle, golden-bronze *zobens* sword, and stone belt axe). Completed `perkunas` 3/3; advancing to `dievas`. |
| 2026-12-19 15:43 | `dievas` | 1 | 2/3 (`epic-fantasy`: `v1`, `v2`) | Generated and visually verified `v2` (*Dievaitis* / *Dieviņš* approachable field-walker & celestial rider aspect in bone-toggled dove-grey wool coat, hooded silver-grey capelet, silver-inlaid horse bridle, linen seed pouch, ash-wood rod, and subtle *Dieva zīme* upward-triangle motifs on sash and bridle). Hit HTTP 429 `RESOURCE_EXHAUSTED` quota (~18h52m reset) on the remaining `dievas` variant; stopped immediately. Next run finishes `dievas` (`v3`) then starts `laima`. |
| 2026-12-19 17:01 | `dievas` | 1 | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Generated and visually verified `v3` (*Praamžius* / *Okopirmus* / *Debesu Tēvs* transcendent sky-father aspect in floor-grazing silver-grey wool mantle *sudrabiņa mētelītis*, ivory homespun linen tunic, woven ash-grey girdle, taupe leather turnshoes, holding ripe golden rye stalks and a hazelnut shell *riešuto kevalas*, with subtle *Dieva zīme* upward-triangle engraving on the matte-silver clasp and hem trim). Completed `dievas` 3/3; hit HTTP 429 `RESOURCE_EXHAUSTED` quota (~17h35m reset) immediately after generation and stopped without retrying. Next run starts `laima`. |
| 2026-12-19 18:22 | `laima` | 1 | 1/3 (`epic-fantasy`: `v1`) | Generated and visually verified `v1` (youthful festive fate-allotter aspect in unbleached cream Baltic linen blouse, deep-burgundy velvet skirt *samta svārki*, multicolored rainbow-striped *Laimos juosta* belt with subtle woven herringbone *Laimas slotiņa* chevron motif, burnished gold-leather turnshoes *zelta kurpes*, loose wavy chestnut hair *vaļējiem matiem*, holding a tied birch/linden *Laimas slotiņa* broom and antique brass keys). Hit HTTP 429 `RESOURCE_EXHAUSTED` quota (~16h13m reset) immediately after generation and stopped without retrying. Next run continues `laima` (`v2`, `v3`). |
| 2026-12-20 13:01 | `laima` | 1 | 2/3 (`epic-fantasy`: `v1`, `v2`) | Generated and visually verified `v2` (elder *māmiņa* birthbed & fate-spinner aspect in deep forest-moss velvet dress/skirt *samta svārki*, slate-grey wool shawl with subtle woven herringbone *Laimas slotiņa* chevron border, muted mineral rainbow *Laimos juosta* belt, antique keys and leather-sheathed birth-knife, burnished bronze-gold turnshoes *zelta kurpes*, loose silver-streaked hair *vaļējiem matiem*, holding a carved lindenwood distaff and drop spindle spinning luminous flax-gold thread and pale ivory silk birth-cloth with linden/fir twigs). Continuing to `laima` `v3`. |
| 2026-12-20 13:03 | `laima` | 1 | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Generated and visually verified `v3` (sovereign mature-maiden *Laimīte* walking-guest aspect beneath a sacred linden tree, wearing a linden-blossom wreath, ochre-gold wool over-tunic with subtle *Laimas slotiņa* chevron hem, deep peacock-spruce velvet skirt *samta svārki*, woven rainbow *Laimos juosta* sash with antique brass keys, burnished antique-gold leather turnshoes *zelta kurpes*, holding a forged bronze-and-iron crescent sickle *sirpis* and a bound sheaf of golden oats and linden blossoms). Completed `laima` 3/3; advancing to `zemyna`. |
| 2026-12-20 13:04 | `zemyna` | 1 | 1/3 (`epic-fantasy`: `v1`) | Generated and visually verified `v1` (chthonic living-soil spring-awakening *Žemė Motina* aspect barefoot on rain-darkened tilled soil and mossy granary stone, wearing earth-dyed homespun flax and peat-brown wool bound with hemp cord, thick dark hair threaded with roots and rye sprouts, pouring sacred ale from a carved oak *kaušelis* ladle *žemyneliauti* and cradling a crusty dark rye loaf subtly marked with the Baltic sown-field Earth lozenge sign). Continuing to `zemyna` `v2`. |
| 2026-12-20 13:05 | `zemyna` | 1 | 2/3 (`epic-fantasy`: `v1`, `v2`) | Generated and visually verified `v2` (agrarian harvest matron *Žemynėlė* aspect in unbleached linen *nuometas* headwrap, coarse grey-flax shift, dark terracotta-rust wool apron-dress with subtle woven sown-field Earth lozenge hem, braided wool belt, and rawhide *naginės*, holding a ceremonially braided last rye sheaf with dark rye bread and salt plus a stamped dark clay harvest-ale pitcher on a flat granary stone amidst harvested stubble). Stopped immediately on `HTTP 503 UNAVAILABLE` (no server capacity for `gemini-nano-banana-3`) when attempting `zemyna` `v3`. Next run finishes `zemyna` (`v3`) then starts `velnias`. |
| 2026-12-20 18:18 | `zemyna` | 1 | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Generated and visually verified `v3` (*Zemes Māte* ancestral keeper-of-souls aspect) as the first test of the updated Mandatory Divine Detail rules (**#1 The Unwoven Seam**: dark peat-wool mantle fringe unbraiding into living pale woodland roots and tiny blossoms on the forest floor; **#2 The Living Shrine Mandorla**: ancient mossy sacred-grove trees arching symmetrically behind her head/shoulders into a peaked *koplytstulpis* niche around a pale twilight sky rift, paired with carved-oak hieratic stillness). Completed `zemyna` 3/3; next up: `velnias`. |
| 2026-12-20 19:53 | *(all)* | 0 (full reset) | 0/486 | Reset active `epic-fantasy` plan to `0 / 162` (`0 / 486`) and cleared prior `epic-fantasy` outputs on user request to regenerate the entire pantheon from scratch starting with `perkunas` under the upgraded Mandatory Divine Detail guidelines (#1 The Unwoven Seam & #2 The Living Shrine Mandorla). |
| 2026-12-20 19:55 | `perkunas` | 1 | 1/3 (`epic-fantasy`: `v1`) | Generated and visually verified `v1` (*Perkūnas Rudabarzdis* storm-awakener aspect atop wet hilltop basalt and oak roots with #1 Unwoven Seam: red-brown beard tips and charcoal mantle hem fraying into dark storm-smoke and dry oak-cinders; #2 Living Shrine Mandorla: twin gnarled sacred oak trees arching into a peaked *koplytstulpis* niche framing a storm-lit sky rift; holding a carved Baltic battle-axe and two *Perkūno kulkos* thunderstones). Continuing to `perkunas` `v2`. |
| 2026-12-20 19:57 | `perkunas` | 1 | 2/3 (`epic-fantasy`: `v1`, `v2`) | Generated and visually verified `v2` (*Percunis of the Prussian Romuva Banner* black-bearded aspect in rust-ember wool kaftan without cloak, holding a stone-and-iron *milna* thunder-hammer incised with the Baltic fire-cross, atop ash-dusted scorched hilltop altar stones; #1 Unwoven Seam: black hair crown and frayed kaftan hem smoldering into hearth-orange oak flames and woodsmoke; #2 Living Shrine Mandorla: rising Romuva oak-fire smoke and storm clouds arching into a peaked *koplytstulpis* niche around a warm amber sky rift). Continuing to `perkunas` `v3`. |
| 2026-12-20 19:59 | `perkunas` | 1 | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Generated and visually verified `v3` (*Diviriks / Perkūnas Tikras* sovereign martial aspect with bronze oak-leaf brow-band, riveted leather cuirass, crimson tunic and floor-length sovereign cloak with engraved fire-cross disc brooches, golden-bronze *zobens* sword, and stone thunder-axe atop a rain-slicked basalt crag; #2 Living Shrine Mandorla: towering peaked storm-cloud and silver-rain niche framing a cold lightning-lit sky rift in carved-oak stillness; subtle #1 Unwoven Seam: lower cloak hem fraying into driving rain-streaks and mist). Completed `perkunas` 3/3; next up: `dievas`. |
| 2026-12-20 23:40 | `dievas` | 1 | 1/3 (`epic-fantasy`: `v1`) | Generated and visually verified `v1` (*Dievas Senelis* disguised wandering elder & hospitality-tester aspect in coarse ash-grey wool coat-mantle *pelēks mētelis* with wooden toggles, raw-linen tunic, flax cord, traveler's pouch, worn leather turnshoes, and gnarled ash walking staff with subtle carved and cuff-woven *Dieva zīme* upward triangles; #1 Unwoven Seam: tattered coat hem unraveling into pale dawn mist; #2 Living Shrine Mandorla: parted dawn clouds forming a peaked *koplytstulpis* sky-roof niche over a damp Baltic field-boundary path). Continuing to `dievas` `v2`. |
| 2026-12-20 23:41 | `dievas` | 1 | 2/3 (`epic-fantasy`: `v1`, `v2`) | Generated and visually verified `v2` (*Dievaitis / Dieviņš* youthful celestial field-walker & dawn-rider aspect—clean-shaven ash-blond figure in dove-grey coat *pelēks mētelītis* and silver-grey shoulder-capelet *sudrabiņa mētelītis*, carrying a silver-bossed leather horse bridle and dew-glistened rye sheaf with subtle *Dieva zīme* upward triangles on capelet trim and bridle bosses; #1 Unwoven Seam: capelet fringe unraveling into shimmering morning dew-mist filaments; #2 Living Shrine Mandorla: tall wind-bowed rye stalks and dawn clouds arching into a peaked *koplytstulpis* niche over dark plowed furrow earth). Continuing to `dievas` `v3`. |
| 2026-12-20 23:42 | `dievas` | 1 | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Generated and visually verified `v3` (*Praamžius / Okopirmus* transcendent primordial sky-father aspect in floor-grazing silver-grey wool mantle *sudrabiņa mētelītis* and ivory linen robe with woven ash-and-silver girdle, holding golden rye stalks and cradling a weathered wooden half-nutshell *riešuto kevalas* with subtle *Dieva zīme* upward triangles on the matte-silver clasp and robe border; #2 Living Shrine Mandorla: parted high-altitude twilight clouds arching into a peaked *koplytstulpis* sky-vault niche under faint stars; #1 Unwoven Seam: trailing mantle hem fraying into cloud-strands and silver frost atop a mist-veiled stone summit). Completed `dievas` 3/3; advancing to `laima`. |
| 2026-12-20 23:44 | `laima` | 1 | 1/3 (`epic-fantasy`: `v1`) | Generated and visually verified `v1` (youthful festive fate-allotter aspect in cream homespun linen blouse, deep-burgundy velvet skirt *samta svārki*, burnished antique-gold turnshoes *zelta kurpes*, antique keys, loose chestnut hair *vaļējiem matiem*, holding a tied linden-and-birch *Laimas slotiņa* broom beside a mossy *Laimos pėda* footprint stone; #1 Unwoven Seam: woven rainbow *Laimos juosta* chevron sash tassel unbraiding into spun-gold flax threads and linden petals; #2 Living Shrine Mandorla: gnarled sacred linden boughs arching into a peaked *koplytstulpis* woodland niche). Continuing to `laima` `v2`. |
| 2026-12-20 23:45 | `laima` | 1 | 2/3 (`epic-fantasy`: `v1`, `v2`) | Generated and visually verified `v2` (elder *māmiņa* birthbed fate-spinner aspect at the ancient timber *pirtis* threshold in moss-green velvet skirt *samta svārki*, slate-grey herringbone-bordered wool shawl, woven *juosta* belt with antique iron keys and sheathed birth-knife, bronze-gold turnshoes *zelta kurpes*, loose silver-streaked hair *vaļējiem matiem*, holding a carved lindenwood distaff, drop spindle, taut flax thread, and ivory silk birth-cloth; #1 Unwoven Seam: shawl fringe unraveling into *pirtis* hearth-steam and flax fibers; #2 Living Shrine Mandorla: birch-and-fir boughs and rising bathhouse steam framing a peaked *koplytstulpis* doorway niche). Continuing to `laima` `v3`. |
| 2026-12-20 23:46 | `laima` | 1 | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Generated and visually verified `v3` (sovereign *Laimīte* walking-guest aspect with linden-blossom wreath, loose golden-auburn hair *vaļējiem matiem*, ochre-gold wool over-tunic with subtle *Laimas slotiņa* chevron hem, deep peacock-spruce velvet skirt *samta svārki*, woven rainbow *Laimos juosta* sash with antique brass keys, burnished antique-gold turnshoes *zelta kurpes*, holding a forged crescent sickle *sirpis* and golden oats with linden sprigs; #2 Living Shrine Mandorla: tall wind-swept oat-stalks and storm-clearing clouds arching into a peaked *koplytstulpis* niche; subtle #1 Unwoven Seam: spruce-velvet skirt hem fraying into oat-awns and evening pollen over damp farmyard flagstones). Completed `laima` 3/3; advancing to `zemyna`. |
| 2026-12-20 23:48 | `zemyna` | 1 | 1/3 (`epic-fantasy`: `v1`) | Generated and visually verified `v1` (*Žemė Motina* chthonic living-soil spring-awakening aspect standing barefoot on rain-darkened plowed black loam beside a flat mossy granary stone, wearing homespun linen and hemp-tied peat-brown wool wrap-dress, pouring sacred amber ale from a carved oak *kaušelis* ladle *žemyneliauti* and cradling a dark rye loaf scored with the Baltic sown-field Earth lozenge; #1 Unwoven Seam: peat-wool hem unbraiding into living pale roots anchoring into the soil; #2 Living Shrine Mandorla: arching mossy roots and post-storm clouds forming a peaked *koplytstulpis* niche). Continuing to `zemyna` `v2`. |
| 2026-12-20 23:49 | `zemyna` | 1 | 2/3 (`epic-fantasy`: `v1`, `v2`) | Generated and visually verified `v2` (*Žemynėlė* agrarian harvest matron aspect in folded unbleached linen *nuometas* headwrap, grey-flax shift, terracotta-rust wool apron-dress with subtle sown-field Earth lozenge border, dark braided wool belt, and laced rawhide *naginės*, holding a stamped clay *ąsotis* pitcher and cradling the braided last rye sheaf with dark rye loaf and salt-bundle beside a flat granary stone; #1 Unwoven Seam: trailing *nuometas* edge fraying into golden rye-husks and winnowing chaff; #2 Living Shrine Mandorla: tall harvested rye-sheaves arching into a peaked *koplytstulpis* harvest niche against amber dusk). Continuing to `zemyna` `v3`. |
| 2026-12-20 23:53 | `zemyna` | 0 (redo reset) | 0/3 | Cleared prior `zemyna` `v1`/`v2` on user request to redo `zemyna` with distinct personality-grounded facial expressions and without any tree roots above her head. |
| 2026-12-21 12:52 | `zemyna` | 3 | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Generated, converted to PNG, and visually verified all 3 distinct `zemyna` variants with personality-grounded expressions and zero tree roots above her head: `v1` (*Žemė Motina* spring-awakening warm maternal half-smile pouring ale from oak *kaušelis* with lozenge-scored rye loaf, hem unweaving into ground roots under golden parted-cloud arch), `v2` (*Žemynėlė* exacting harvest matron in fraying white-flax *nuometas* and terracotta pinafore with lozenge border, clay *ąsotis* pitcher, rye sheaf with bread & salt under arched golden-rye niche), and `v3` (*Zemes Māte* tender compassionate elder in hooded peat-wool shawl with lozenge trim, funeral bread bowl, and pale woodland blossoms beneath peaked pine-bough twilight arch). Completed `zemyna` 3/3; advancing to `velnias`. |
| 2026-12-21 12:55 | `velnias` | 3 | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Generated, converted to PNG, and visually verified all 3 distinct `velnias` variants with trickster/chthonic personality-grounded expressions: `v1` (half-human chthonic bog spirit with feral crooked trickster grin, goat horns/beard, cloven hooves on mossy *Velnio akmuo*, zigzag-socket Baltic spear, coiled hemp noose, and fraying soot-black mantle beneath bog-alders), `v2` (*Velns / Melnais Kungs* Latvian manor-lord with sly aristocratic smirk, dark felt hat with curved horns, oxblood-red German-fashion tailcoat fraying into soot/embers, engraved iron staff, hoof-print in mud, black cat, and arched birch-fog crossroads niche), and `v3` (*Pinčukas / Pelkių Velnias* bog smith with mischievous squinting glee, mossy-green cap over stubby horns, scorched-leather apron with serpentine belt motif, iron smith's tongs, and coin pouch beneath peaked marsh-reed niche). Completed `velnias` 3/3; advancing to `saule`. |
| 2026-12-21 13:01 | `saule` | 2 | 2/3 (`epic-fantasy`: `v1`, `v2`) | Generated, converted to PNG, and visually verified `v1` (*Saulīte Māmuliņa* warm maternal aspect with pale-blue flax-flower wreath, sunlit-gold silk gown, cream-white *sagša* shawl with subtle geometric gold *Saules zīme* border and domed silver-and-amber *sakta* brooch, golden oak twig, shawl fringe unbraiding into spun-gold threads and morning dew-drops beneath arched golden *Austras koks* oaks over *debess kalns*) and `v2` (sovereign noon-zenith aspect with proud serene half-smile, hammered golden oak-leaf crown, patterned ochre-gold silk robe, sweeping golden-amber cloak with embossed eight-rayed *saulutė* clasp and hem fraying into wheat-awns/embers, holding a weathered iron-and-oak solar wheel on hilltop basalt beneath towering sunlit cumulus clouds). Hit HTTP 429 `RESOURCE_EXHAUSTED` quota (~4h50m reset) on `saule` `v3`; stopped immediately without retrying. Next run finishes `saule` (`v3`) then starts `menulis`. |
| 2026-12-22 00:08 | `saule` | 1 | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Generated, converted to PNG, and visually verified `v3` (dusk-sea & *ābeļu dārzs* aspect as a mature noble early-40s woman with a tender wistful evening half-smile, hammered silver crown *sudraba vainags*, domed silver-and-amber *sakta* brooch, burnt-amber silk dress, embroidered cream-linen apron, massive wind-billowed silver-grey *sagša* shawl with subtle geometric *Saules zīme* border and 100% solid edges, holding a wild-apple branch and weathered oak steering-oar on coastal basalt above distant pines and wheeling seabirds beneath a peaked *koplytstulpis* sunset cloud arch). Completed `saule` 3/3; advancing to `menulis`. |
| 2026-12-22 00:11 | `menulis` | 3 | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Generated, converted to PNG, and visually verified all 3 distinct `menulis` variants with solid fabrics, Colossus scale, Living Shrine Mandorla, and personality-grounded expressions: `v1` (Rėza's wounded waning husband with melancholic sorrowful expression, vertical pale-silver sword-cleft scar, midnight-indigo tunic & billowing solid cloak with subtle *Mēness krusts* trim, cradling jagged silver shards atop Aušrinė's hill), `v2` (nocturnal suitor & rider with wistful lovelorn gaze and single glistening tear, dark silver-grey *sermėga* coat, indigo-and-silver sash, silver-fox-trimmed slate mantle, crescent-bossed horse bridle, and loyal Baltic wolf beneath arched silver-birch niche), and `v3` (Latvian *Mēness kā karavīrs* night warrior with fierce brooding resolve, short iron-grey beard, mottled lunar mark, dark iron-lamellar leather armor, billowing pewter war-mantle, crescent-crossguard broadsword, and oak shield with four-crescent *Mēness krusts*). Completed `menulis` 3/3; advancing to `gabija`. |
| 2026-12-22 00:13 | `gabija` | 2 | 2/3 (`epic-fantasy`: `v1`, `v3`) | Generated, converted to PNG, and visually verified `v1` (*Šventoji Gabija* winged red-robed hearth guardian with warm serene half-smile, solid russet-umber feathered wings, floor-sweeping crimson-red wool dress & mantle with subtle stepped fire-diamond weave, cradling a stamped clay pot of ash-banked oak embers beside a wooden bowl of clear water beneath a peaked ancient Baltic timber hearth threshold) and `v3` (*Rūstaujančioji Gabija* offended fire goddess with fierce wrathful expression, wild copper-red hair, deep oxblood kirtle, bronze fire-cross belt clasp, billowing solid scarlet cloak, blazing oak torch, and forged-iron hearth tongs atop hilltop basalt above distant Baltic homesteads and pine forests). Hit HTTP 429 `RESOURCE_EXHAUSTED` quota (~4h20m reset) on `gabija` `v2`; stopped immediately without retrying. Next run finishes `gabija` (`v2`) then starts `milda`. |
| 2026-12-22 13:34 | `perkunas` | 3 (redo) | 3/3 (`epic-fantasy`: `v1`, `v2`, `v3`) | Redid, converted to genuine PNGs (`832×1248`), and visually verified all 3 distinct `perkunas` variants under the upgraded guidelines (100% solid fabrics with zero unraveling/morphing hems, Colossus low-angle scale over distant Baltic valleys/homesteads/wheeling birds, Living Shrine Mandorla, and vivid Rembrandt personality-grounded expressions): `v1` (*Perkūnas Rudabarzdis* elder storm-awakener with fierce righteous wrath, red-brown beard, burnt-vermilion wool tunic with geometric trim, solid billowing charcoal cloak with bronze brooch, Baltic battle-axe, stone thunder-axe, and belt *Perkūno kulkos* beneath twin arching sacred oaks), `v2` (*Percunis of Romuva* angry black-bearded middle-aged Prussian banner aspect with roaring expression, forged iron-and-bronze circlet bearing a clean crown of flames, cloakless embroidered rust-crimson wool coat-kaftan, and stone-and-iron *milna* thunder-hammer incised with a Baltic thunder-cross beneath amber-lit storm clouds), and `v3` (*Diviriks / Īstais Pērkons* sovereign martial aspect with implacable royal sternness, bronze oak-leaf circlet, woven oxblood-and-charcoal Baltic surcoat without unattested cuirass, solid billowing scarlet mantle with twin thunder-cross disc brooches, golden-bronze *zobens* broadsword, and belt stone thunder-axe over Rambynas Hill beneath a lightning-veined storm-cloud shrine niche). |
| 2026-12-22 13:37 | `dievas` | 2 (redo) | 2/3 (`epic-fantasy`: `v2`, `v3`) | Redid, converted to genuine PNGs (`832×1248`), and visually verified `v2` (*Dievaitis / Dieviņš* youthful ash-blond dawn field-blesser with radiant warm smile, archaic collarless dove-grey Baltic wool tunic, woven sash, matte-silver penannular brooch, solid billowing silver-grey *sudrabiņa mētelītis* mantle with woven *Dieva zīme* triangle hem, silver-bossed horse bridle, and golden rye sheaf towering above miniature Baltic farmsteads and sunrise clouds) and `v3` (*Praamžius / Okopirmus / Debesu Tēvs* primordial sky creator with serene compassionate majesty, ivory Baltic linen robe, ash-grey geometric sash, colossal solid billowing silver-grey mantle with *Dieva zīme* disc clasp and border, cradling a wooden half-hazelnut shell *riešuto kevalas* and golden rye with oak sprig atop *Debesu kalns* above winding rivers, eagles, and a subtle painterly rainbow *Linksminė* beneath starry sapphire sky-vault clouds). Cleared deprecated `v1` for redo; `v1` hit `HTTP 503 UNAVAILABLE` and `image-generator` subsequently hit `HTTP 429 RESOURCE_EXHAUSTED` quota (~116h58m reset). Stopped immediately without retrying. Next run finishes `dievas` (`v1`), then `gabija` (`v2`). |
