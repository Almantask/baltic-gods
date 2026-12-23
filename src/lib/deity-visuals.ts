import type { DeityMeta } from "@/types/content";
import type { CosmicMotif } from "@/components/BalticMotifs";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(assetPath: string): string {
  if (!assetPath.startsWith("/")) return assetPath;
  return `${BASE_PATH}${assetPath}`;
}

export const HERO_IMAGES = {
  grove: "/images/hero-baltic-grove.webp",
  thunder: "/images/hero-thunder-oak.webp",
  coast: "/images/hero-amber-coast.webp",
  earth: "/images/hero-earth-meadow.webp",
  hearth: "/images/hero-hearth-fire.webp",
  field: "/images/hero-field-atlas.webp",
} as const;

/**
 * Core pan-Baltic canonical deities, spirits, and mythic figures featured in
 * the "Major Figures" filter tier on the Pantheon page.
 */
export const MAJOR_DEITY_SLUGS = new Set<string>([
  "perkunas",
  "saule",
  "laima",
  "zemyna",
  "dievas",
  "velnias",
  "gabija",
  "medine",
  "ausrine",
  "menulis",
  "austeja",
  "bangputys",
  "giltine",
  "patollo",
  "patrimpas",
  "mara",
  "usins",
  "jumis",
  "teliavelis",
  "zaltys",
  "aitvaras",
  "laumes",
  "egle",
  "lacplesis",
  "dalia",
  "vakarine",
  "autrimpas",
]);

const EXPLICIT_DEITY_MOTIFS: Record<string, CosmicMotif> = {
  perkunas: "thunder",
  dievas: "thunder",
  vejopatis: "thunder",
  "veja-mate": "thunder",
  saule: "sun",
  ausrine: "sun",
  ausra: "sun",
  usins: "sun",
  swayxtix: "sun",
  "saules-meitas": "sun",
  menulis: "moon",
  vakarine: "moon",
  laima: "fate",
  dalia: "fate",
  mara: "fate",
  zemyna: "earth",
  medine: "earth",
  austeja: "earth",
  jumis: "earth",
  zemepatis: "earth",
  vaizgantas: "earth",
  pilvytis: "earth",
  bangputys: "water",
  autrimpas: "water",
  patrimpas: "water",
  "juras-mate": "water",
  "udens-mate": "water",
  "bangu-mate": "water",
  "lietus-mate": "water",
  gabija: "fire",
  velnias: "fire",
  giltine: "fire",
  patollo: "fire",
  teliavelis: "fire",
  veliuona: "fire",
  dimstipatis: "fire",
};

const THUNDER_KEYWORDS = /thunder|lightning|sky|perk|diviriks|diev|wind|vejo|veja/i;
const SUN_KEYWORDS = /sun|dawn|morning|saule|ausr|star|light|day|dienas|swayxtix/i;
const WATER_KEYWORDS = /sea|water|wave|ocean|river|lake|coast|lagoon|rain|bangp|juras|udens|autrimp|ezeru|lietus/i;
const EARTH_KEYWORDS = /earth|soil|forest|wood|grove|bee|honey|grain|harvest|field|flax|meadow|zemy|medin|austej|jumi|lauk/i;
const FIRE_KEYWORDS = /fire|hearth|flame|ember|smith|forge|death|underworld|night|gabij|giltin|veln|patoll|teliavel|kapu|veliuon|maro|dimstip/i;
const FATE_KEYWORDS = /fate|destiny|birth|fortune|thread|laim|dalia|dekla|karta|mara/i;
const MOON_KEYWORDS = /moon|lunar|menul|vakar/i;

export function getDeityMotif(deity: Pick<DeityMeta, "slug" | "domain" | "keywords" | "epithet">): CosmicMotif {
  if (deity.domain === "Creature") return "creature";
  if (deity.domain === "Person") return "person";
  if (EXPLICIT_DEITY_MOTIFS[deity.slug]) return EXPLICIT_DEITY_MOTIFS[deity.slug];

  const haystack = [
    deity.slug,
    deity.epithet?.en ?? "",
    ...(deity.keywords ?? []),
  ].join(" ");

  if (MOON_KEYWORDS.test(haystack)) return "moon";
  if (WATER_KEYWORDS.test(haystack)) return "water";
  if (THUNDER_KEYWORDS.test(haystack)) return "thunder";
  if (SUN_KEYWORDS.test(haystack)) return "sun";
  if (FATE_KEYWORDS.test(haystack)) return "fate";
  if (FIRE_KEYWORDS.test(haystack)) return "fire";
  if (EARTH_KEYWORDS.test(haystack)) return "earth";
  return "earth";
}

/**
 * Selects a curated, authentic local Baltic atmospheric backdrop for any deity
 * so no entry falls back to generic or off-theme Unsplash photography.
 */
export function getDeityHeroImage(deity: Pick<DeityMeta, "slug" | "domain" | "keywords" | "epithet">): string {
  const motif = getDeityMotif(deity);
  switch (motif) {
    case "thunder":
      return withBasePath(HERO_IMAGES.thunder);
    case "sun":
    case "water":
    case "moon":
      return withBasePath(HERO_IMAGES.coast);
    case "fire":
      return withBasePath(HERO_IMAGES.hearth);
    case "fate":
    case "earth":
      return withBasePath(HERO_IMAGES.earth);
    case "creature":
    case "person":
    default:
      return withBasePath(HERO_IMAGES.grove);
  }
}

/**
 * Deduplicates keywords case-insensitively and returns clean display labels.
 */
export function getUniqueDisplayKeywords(
  deity: Pick<DeityMeta, "keywords">,
  localize: (word: string) => string,
  limit = 6,
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const word of deity.keywords ?? []) {
    const label = localize(word).trim();
    const key = label.toLowerCase();
    if (!label || seen.has(key)) continue;
    seen.add(key);
    result.push(label);
    if (result.length >= limit) break;
  }
  return result;
}
