---
name: generate-authentic-deity
description: >-
  Orchestrates authentic Baltic deity and mythological creature image
  generation strictly grounded in each entity's website description, ensuring a
  unique visual identity per entity. Defaults to 1 active style
  (generate-image-epic-fantasy) generating 3 distinct full-body appearance
  variants (2:3, fullbody-45deg) per entity, then advancing to the next
  incomplete entity in the priority queue until quota is exhausted.
---

# Generate Authentic Deity — Orchestrator (Baltic Mythology)

Generates **3 distinct full-body visual interpretations** (`fullbody-45deg`, `2:3`) in the currently active style (**`epic-fantasy`** via [generate-image-epic-fantasy](../generate-image-epic-fantasy/SKILL.md)) for each Baltic deity or mythological being, strictly grounded in its website description, and advances continuously through the priority queue until image-generation quota is reached.

All shared strict website-first appearance rules, anti-clone uniqueness checks, subtle symbolism, aspect ratio (`2:3` full-body), save-path, and verification standards are defined in [baltic-image-guidelines.md](../_shared/baltic-image-guidelines.md).

## Child Skills

By default, execute **only the active style (`epic-fantasy`)** unless the user explicitly requests additional styles:

| # | Skill | Style Slug | Status | Visual Aesthetic |
| :--- | :--- | :--- | :--- | :--- |
| 1 | [generate-image-epic-fantasy](../generate-image-epic-fantasy/SKILL.md) | `epic-fantasy` | **Active (Default)** | Classical Epic Fantasy Art oil painting, dramatic dark-studio chiaroscuro |
| 2 | [generate-image-colored-folk-illustration](../generate-image-colored-folk-illustration/SKILL.md) | `folk-pastel` | *Paused (on request only)* | Colored pencil & soft pastel on aged paper, warm ochre/amber/gold + 1 vibrant accent, Art Nouveau lines |
| 3 | [generate-image-art-nouveau-fantasy](../generate-image-art-nouveau-fantasy/SKILL.md) | `art-nouveau-fantasy` | *Paused (on request only)* | Expressive oil/acrylic canvas painting, high fantasy magical realism, ethereal directional light, Art Nouveau elements |

## Input

- **Subject**: `<dievybė ar jos aprašymas>` — a Baltic deity or mythological creature name/slug (e.g., *Perkūnas*, *Laima*, *Žemyna*, *Velnias*, *Laumė*), a file path to a deity entry, or a custom description.
- **Symbolism (when attached/provided)**: Reference image(s), emblem file(s), or a written description of the required symbol(s). Follow the fallback policy in [baltic-image-guidelines.md](../_shared/baltic-image-guidelines.md) if none is attached.
- **Optional Save Directory**: Defaults to `public/images/deities/<slug>/<style-slug>/` (or conversation artifacts if the user asks for drafts without modifying the repository).

## Workflow

### Step 1: Gather Lore & Resolve Symbolism (Once)
1. Read [baltic-image-guidelines.md](../_shared/baltic-image-guidelines.md).
2. If given a deity or creature name/slug, inspect its page in `src/content/deities/` (and any festival in `src/content/festivals/` that lists it) once to extract attested visual traits (looks, hair, eyes, facial hair, clothing, wearables, accessories, attributes, and domain).
3. Identify any attached symbolism (or canonical symbol per the fallback policy) and decide 1–2 subtle, period-authentic placements.

### Step 2: Design 3 Distinct Character Concepts (Strictly Website-Derived)
Before generating, briefly inspect previously generated entities of similar gender/archetype in `public/images/deities/` so this entity never clones another deity. Then create **3 meaningfully distinct visual interpretations** (`v1`, `v2`, `v3`) of the entity—**all strictly grounded in the entity's website page**, varying across attested aspects, age/posture/expression, facial structure, garment cut/layering, color nuances, headwear, and held attributes:
- **Concept `v1`**: First distinct website-grounded interpretation (e.g., primary folkloric archetype).
- **Concept `v2`**: Second distinct website-grounded interpretation (different face, silhouette, garment cut/drape, and attested aspect/attribute).
- **Concept `v3`**: Third distinct website-grounded interpretation (different face, mood/posture, color emphasis, and attested regional/mythic facet).

For each concept, specify:
- **Identity, Looks & Historical Expression**: Distinct facial structure, age nuance, hair/beard style, **a vivid facial expression and emotional temperament strictly grounded in the entity's historical/folkloric personality** (explicitly varied across `v1`, `v2`, `v3` and across entities—never a uniform blank/stoic stare), monumental build, and wind-touched or archetypal posture (strictly attested on the website).
- **Website-Derived Attire & Attributes**: Distinct garments, colors, materials, headwear, footwear, and attributes attested for this entity rendered with ancient mythic gravity—never paste a generic costume template.
- **Grounded Mythic Atmosphere, Scale & Silhouette**: Subtle domain-reactive elemental air, painterly chiaroscuro light-break behind the head/shoulders, dark minimal sacred ground beneath their feet (never a flat studio floor), plus **Monumental Scale (*Colossus Effect*)** (low-angle upward camera + distant real-world landmarks like pine canopies, misty valleys, or tiny wheeling birds) and **Dramatic Silhouette & Massive Draperies** (heavy, wind-billowed sculptural folds for attested cloaks/shawls/robes) wherever applicable to the entity's domain and attire.
- **Mandatory Divine Detail (The Living Shrine Mandorla)**: Explicitly apply **The Living Shrine Mandorla** (axial domain-native *koplytstulpis* nature-arch + monumental mythic presence), while keeping all garments, hems, and hair 100% physically solid and cleanly separated from the environment (never morphing or blending clothing into roots, smoke, mist, foam, or foliage).
- **Subtle Symbolism Plan**: Exact diegetic placement(s) where the attached/canonical symbol appears.

### Step 3: Generate 3 Distinct Full-Body Variants Independently (`epic-fantasy`)
Run [generate-image-epic-fantasy](../generate-image-epic-fantasy/SKILL.md) (and any other style skill only if explicitly requested by the user):

- Follow both `ai/skills/generate-image-epic-fantasy/SKILL.md` and [baltic-image-guidelines.md](../_shared/baltic-image-guidelines.md) strictly.
- **Do NOT pass `v1` as an image reference/anchor to `v2` or `v3`** — each variant must be generated independently from its own distinct concept brief so all 3 look like genuinely different visual designs.
- Skip any variant that already exists on disk (an existing `<slug>-epic-fantasy-fullbody-45deg.png` counts as `v1`).
- Save verified genuine PNGs to:
  - `<base-dir>/epic-fantasy/<slug>-epic-fantasy-fullbody-45deg-v1.png` *(or existing `fullbody-45deg.png`)*
  - `<base-dir>/epic-fantasy/<slug>-epic-fantasy-fullbody-45deg-v2.png`
  - `<base-dir>/epic-fantasy/<slug>-epic-fantasy-fullbody-45deg-v3.png`
- Visually verify every newly generated PNG with `read_file`.

### Step 4: Audit, Update Progress & Continue Until Quota
Confirm for each generated variant:
- [ ] Full-body `2:3` 45° framing is uncropped from head to toe, using **Monumental Scale** and **Dramatic Silhouette & Massive Draperies** where applicable to the entity's domain and attire.
- [ ] Appearance strictly matches the entity's website description without unattested template accessories.
- [ ] **Grounded Mythic presence, Distinct Expression & Mandatory Divine Detail**: Unmistakably reads as a mythic deity/being (domain-reactive atmosphere, minimal sacred threshold, **distinct historically grounded facial expression** rather than a repeated stoic/blank stare, and **The Living Shrine Mandorla** authentically tailored to the entity's domain) with all clothing and hair physically solid and cleanly separated from the environment (no AI-looking fabric-to-environment morphing like roots or smoke growing out of hems)—not a mundane human reenactor in a studio.
- [ ] All 3 variants (`v1`, `v2`, `v3`) look **genuinely distinct from one another** AND **visually distinct from other deities** in `public/images/deities/`.

**Progress Update & Queue Continuation Rule (`ai/plans/deity-image-generation-plan.md`)**:
- **Immediately after verifying each image (or completed entity `3/3`)**: Update `ai/plans/deity-image-generation-plan.md` (entity count `1/3`, `2/3`, `[x]` at `3/3`, **Live Overall Progress** counters, and Section 4 **Live Progress Log**).
- **Advance automatically to the next entity**: Once an entity reaches `3/3`, immediately move to the next incomplete entity in the Priority Queue (`Phase 1 → 2 → 3 → 4`) and repeat Steps 1–4 **until `image-generator` hits quota (`HTTP 429 RESOURCE_EXHAUSTED`) or a server error**.
- **On quota/error stop**: Stop immediately without retrying in a loop. If at least 1 new image was verified during the run, ensure `deity-image-generation-plan.md` reflects all verified outputs. If **0 new images** were verified, **do nothing** to `ai/plans/deity-image-generation-plan.md`.

### Step 5: Deliver the Summary
Present a concise summary listing for each entity processed in the run:
- How the 3 variants (`v1`, `v2`, `v3`) differ visually while staying strictly faithful to the website description.
- Where canonical symbolism was subtly integrated.
- Clickable links to all newly verified full-body PNGs.
