import { SUPPLEMENT_PRODUCTS } from "./supplements";

export type IsoDate = `${number}-${number}-${number}`;
type PublicPath = `/${string}`;

export type Publication = Readonly<{
  key: string;
  path: PublicPath;
  title: string;
  description: string;
  dateModified?: IsoDate;
  datePublished?: IsoDate;
}>;

export type NutritionGuide = Publication &
  Readonly<{
    topic: string;
    summary: string;
    datePublished: IsoDate;
  }>;

export const PUBLICATIONS = {
  home: {
    key: "home",
    path: "/",
    title: "Healthy living, made clearer | Joy Health",
    description:
      "Accessible guides to food labels, hydration, protein and fiber, and supplements. We cite every source and say when the evidence is uncertain.",
  },
  standards: {
    key: "standards",
    path: "/standards",
    title: "Editorial and recommendation standards",
    description:
      "How Joy Health handles evidence, uncertainty, recommendations, corrections, and the limits of general health information.",
  },
  usana: {
    key: "usana",
    path: "/usana",
    title: "USANA supplements compared: labels, testing, limits",
    description:
      "Compare CellSentials, HealthPak, BiOmega, MagneCal D, and more label by label, then add up a daily stack against upper limits and check the quality claims.",
    // Advanced when the stack builder and its findings were added.
    dateModified: "2026-10-14",
  },
  nutrition: {
    key: "nutrition",
    path: "/nutrition",
    title: "Nutrition guides: meals, labels, and supplements",
    description:
      "Accessible guides to meals, food labels, protein and fiber, carbohydrates and fats, hydration, electrolyte drinks, and supplements. Sources included.",
    // Advanced when the older-adult protein and medicines guides were added.
    dateModified: "2026-12-21",
  },
} as const satisfies Record<string, Publication>;

export const NUTRITION_GUIDES = [
  {
    key: "building-balanced-meals",
    topic: "Building balanced meals",
    path: "/nutrition/building-balanced-meals",
    title: "How to build a balanced meal without rigid rules",
    description:
      "A flexible framework for building everyday meals from familiar foods, with room for culture, budget, access, appetite, and preference.",
    summary:
      "A flexible way to notice what a meal already has and decide whether one easy addition would help.",
    datePublished: "2026-08-28",
    // Added the guidelines' advice on protein foods at every meal.
    dateModified: "2026-09-29",
  },
  {
    key: "protein-and-fiber",
    topic: "Protein and fiber",
    path: "/nutrition/protein-and-fiber",
    title: "Protein and fiber: sources and recommended amounts",
    description:
      "Which foods contribute protein, fiber, or both, how each appears on a Nutrition Facts label, and what the RDA, Adequate Intake, and Daily Value numbers mean.",
    summary:
      "What protein and fiber are, which foods supply them, and what the numbers on labels and in guidelines mean.",
    datePublished: "2026-08-28",
    // Separated FDA's intrinsic-fiber examples from our inference.
    dateModified: "2026-09-29",
  },
  {
    key: "reading-food-labels",
    topic: "Reading food labels",
    path: "/nutrition/reading-food-labels",
    title: "How to read a Nutrition Facts label",
    description:
      "Learn how to read a U.S. Nutrition Facts label: serving size, the 5% and 20% Daily Value rule, added sugars, ingredients, and allergens.",
    summary:
      "How to read the serving size, percent Daily Value, ingredients, and allergen information on FDA-regulated packaged foods in the United States.",
    datePublished: "2026-08-28",
    // Added the 2,000-calorie basis and corrected the allergen-statement limits.
    dateModified: "2026-09-29",
  },
  {
    key: "carbohydrates-and-fats",
    topic: "Carbohydrates and fats",
    path: "/nutrition/carbohydrates-and-fats",
    title: "Carbohydrates and fats: what the label terms mean",
    description:
      "Total Carbohydrate, Dietary Fiber, Added Sugars, Saturated Fat, Trans Fat: what each label term means, which foods supply them, and why the replacement matters.",
    summary:
      "What the carbohydrate and fat lines on a label mean, and why it matters what you swap in when you cut something back.",
    datePublished: "2026-08-28",
    // Re-read the Dietary Guidelines; expanded and corrected the policy summary.
    dateModified: "2026-09-29",
  },
  {
    key: "hydration",
    topic: "Hydration",
    path: "/nutrition/hydration",
    title: "How much water should you drink each day?",
    description:
      "The 2.7- and 3.7-liter adult reference values count plain water, other beverages, and food. Learn what total water means and why needs vary.",
    summary:
      "What counts toward total water, where the adult reference values come from, and what they leave out.",
    datePublished: "2026-08-28",
  },
  {
    key: "supplement-evidence-and-safety",
    topic: "Supplement evidence and safety",
    path: "/nutrition/supplement-evidence-and-safety",
    title: "Are supplements FDA approved? Evidence and safety",
    description:
      "FDA does not approve supplements before sale. Learn how to read a Supplement Facts label, what a quality seal proves, and how to match evidence to a claim.",
    summary:
      "How to check a supplement one question at a time: its label, its claims, the research, its quality, and its safety.",
    datePublished: "2026-08-28",
  },
  {
    key: "electrolyte-drinks",
    topic: "Electrolyte drinks",
    path: "/nutrition/electrolyte-drinks",
    title: "Electrolytes vs. water: when do you need them?",
    description:
      "Learn when plain water may cover the job, when electrolyte context changes, and how to compare sodium, potassium, carbohydrate, and serving size.",
    summary:
      "How to tell what a sports drink or electrolyte powder is for, what else is in it, and when water and meals may be enough.",
    datePublished: "2026-08-29",
    // Sourced the one-hour guidance and the interaction note.
    dateModified: "2026-09-29",
  },
  {
    key: "creatine",
    topic: "Creatine",
    path: "/nutrition/creatine",
    title: "Is creatine safe, and who benefits from it?",
    description:
      "Creatine with strength training adds a small strength gain, including in older adults. What trials show on kidneys, water weight, hair, women, and memory.",
    summary:
      "What trials found for strength, which claims are still preliminary, and how to read the safety record, including the kidney-test caveat.",
    datePublished: "2026-09-24",
    // Re-read the FDA letter; corrected the bone, stomach, and weight findings.
    dateModified: "2026-09-29",
  },
  {
    key: "protein-for-older-adults",
    topic: "Protein after 60",
    path: "/nutrition/protein-for-older-adults",
    title: "How much protein do you need after 60?",
    description:
      "Protein ranges for older adults in grams by body weight, what trials show with and without strength exercise, and who should ask a doctor first.",
    summary:
      "Three published protein ranges worked out in grams a day, what trials found with and without exercise, and how to start with food.",
    datePublished: "2026-12-21",
  },
  {
    key: "supplements-and-medicines",
    topic: "Supplements and medicines",
    path: "/nutrition/supplements-and-medicines",
    title: "Which supplements interact with common medicines?",
    description:
      "What drug labels and NIH say about supplements with warfarin, Eliquis, levothyroxine, and other medicines, plus a checklist for yourself or a parent.",
    summary:
      "Which supplements the labels of common medicines warn about, and how to build one list to take to a pharmacist.",
    datePublished: "2026-12-21",
  },
] as const satisfies readonly NutritionGuide[];

type GuideKey = (typeof NUTRITION_GUIDES)[number]["key"];
type GuideByKey<K extends GuideKey> = Extract<
  (typeof NUTRITION_GUIDES)[number],
  { key: K }
>;

/** Looks a guide up by its stable key, so reordering the list is safe. */
export function getGuide<K extends GuideKey>(key: K): GuideByKey<K> {
  const guide = NUTRITION_GUIDES.find((entry) => entry.key === key);
  if (!guide) {
    throw new Error(`Unknown nutrition guide: ${key}`);
  }
  return guide as GuideByKey<K>;
}

export const BALANCED_MEALS_GUIDE = getGuide("building-balanced-meals");
export const PROTEIN_AND_FIBER_GUIDE = getGuide("protein-and-fiber");
export const READING_FOOD_LABELS_GUIDE = getGuide("reading-food-labels");
export const CARBOHYDRATES_AND_FATS_GUIDE = getGuide("carbohydrates-and-fats");
export const HYDRATION_GUIDE = getGuide("hydration");
export const SUPPLEMENT_EVIDENCE_GUIDE = getGuide("supplement-evidence-and-safety");
export const ELECTROLYTE_DRINKS_GUIDE = getGuide("electrolyte-drinks");
export const CREATINE_GUIDE = getGuide("creatine");
export const OLDER_ADULT_PROTEIN_GUIDE = getGuide("protein-for-older-adults");
export const SUPPLEMENTS_AND_MEDICINES_GUIDE = getGuide("supplements-and-medicines");

/**
 * Editorial adjacency between guides. Each list is ordered by how directly the
 * neighbouring guide continues the reader's question; it drives the visible
 * "Related guides" block, so keep every entry a real editorial neighbour.
 */
const RELATED_GUIDE_KEYS = {
  "building-balanced-meals": ["protein-and-fiber", "carbohydrates-and-fats", "reading-food-labels"],
  "protein-and-fiber": ["building-balanced-meals", "protein-for-older-adults", "reading-food-labels"],
  "reading-food-labels": ["carbohydrates-and-fats", "protein-and-fiber", "supplement-evidence-and-safety"],
  "carbohydrates-and-fats": ["reading-food-labels", "protein-and-fiber", "building-balanced-meals"],
  hydration: ["electrolyte-drinks", "building-balanced-meals", "reading-food-labels"],
  "supplement-evidence-and-safety": ["supplements-and-medicines", "reading-food-labels", "creatine"],
  "electrolyte-drinks": ["hydration", "supplement-evidence-and-safety", "creatine"],
  creatine: ["protein-for-older-adults", "supplement-evidence-and-safety", "electrolyte-drinks"],
  "protein-for-older-adults": ["protein-and-fiber", "creatine", "supplements-and-medicines"],
  "supplements-and-medicines": ["supplement-evidence-and-safety", "protein-for-older-adults", "creatine"],
} as const satisfies Record<GuideKey, readonly GuideKey[]>;

export function getRelatedGuides(guide: Pick<NutritionGuide, "key">) {
  const keys: readonly GuideKey[] = RELATED_GUIDE_KEYS[guide.key as GuideKey];
  return keys.map((key) => getGuide(key));
}

export const INDEXABLE_PUBLICATIONS = [
  PUBLICATIONS.home,
  PUBLICATIONS.standards,
  PUBLICATIONS.usana,
  PUBLICATIONS.nutrition,
  ...NUTRITION_GUIDES,
  ...SUPPLEMENT_PRODUCTS,
] as const satisfies readonly Publication[];

/**
 * The date a page shows as "Last updated", and its sitemap date. Set
 * `dateModified` when a page's facts or sources change, never for rewording,
 * styling, or a rebuild.
 */
export function lastUpdated(publication: Pick<Publication, "path" | "dateModified" | "datePublished">) {
  return publication.dateModified ?? publication.datePublished;
}

export function formatEditorialDate(isoDate: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    throw new TypeError(`Invalid editorial date: ${isoDate}`);
  }

  const date = new Date(`${isoDate}T00:00:00.000Z`);
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== isoDate) {
    throw new TypeError(`Invalid editorial date: ${isoDate}`);
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
