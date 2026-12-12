import { STAGES } from "@/content/site";

/** One library entry on /games. */
export type Stage = {
  /** Defaults to "game"; anything else gets a kind chip on its tile. */
  kind?: "game" | "art" | "video" | "music";
  id: string;
  /** URL segment of its devlog: /games/stage/<slug>. */
  slug: string;
  name: string;
  blurb: string;
  /** One-line headline on /games, shown above the blurb. */
  hook?: string;
  genre?: string;
  engine?: string;
  platforms?: string;
  role?: string;
  team?: string;
  /** Jam or event it was made for. */
  jam?: string;
  award?: string;
  /** All placements, shown on /games; defaults to `award` alone. */
  achievements?: string[];
  status: string;
  year?: string;
  /** Front art (the piece, poster, or album art); remote hosts must be allowed in next.config.ts. */
  cover?: string;
  /** Optional object-position for the sheet cover image (e.g. "center 44%"). */
  coverPosition?: string;
  /** Square app icon in public/, shown beside the name. */
  icon?: string;
  /** Screenshots in public/, shown on /games; falls back to the cover. */
  shots?: string[];
  /** Blurred backdrop; falls back to the cover. */
  bg?: string;
  /** Video in public/; plays on a wide tile's screen. */
  video?: string;
  /** Two cells wide, the front shown on a screen. */
  wide?: boolean;
  /** Wide tiles: video or image on the screen instead of the cover. */
  screen?: string;
  /** Square tiles: logo in front instead of the cover. */
  logo?: string;
  /** Audio in public/, played from the tile. */
  audio?: string;
  /** A playable build. */
  play?: string;
  testflight?: string;
  /** GitHub repo under PERSON.github. */
  repo?: string;
  locked?: boolean;
  /** The /games case-study sheet; the description is `blurb`, the role line is `role` and `team`. */
  sheet?: {
    /** What I did, in a sentence or two, under the role line. */
    role: string;
    /** Optional heading override for the contribution section (defaults to "My contribution"). */
    contributionLabel?: string;
    contribution: { title: string; body: string }[];
    /** Optional heading override for the technical section (defaults to "Technical highlights"). */
    technicalLabel?: string;
    technical: { title: string; body: string }[];
    learned?: string;
    /** Ends the sheet with the play buttons, then screenshots: "grid" (landscape) or "phones" (portrait, side by side). */
    gallery?: "grid" | "phones";
    /** Sheet-only screenshots; defaults to the game's `shots`. */
    shots?: string[];
    /** Slugs of games shown as project cards that open their own case study, above the photos. */
    projects?: string[];
    /** Photos shown under the project cards. */
    photos?: string[];
  };
};

/** Library order: newest first, the newest with cover art leading, locked teasers last. */
export function shelve(stages: Stage[]) {
  const open = stages.filter((s) => !s.locked).reverse();
  const featured = open.find((s) => s.cover) ?? open[0];
  return [featured, ...open.filter((s) => s !== featured), ...stages.filter((s) => s.locked)].filter(Boolean);
}

/** Throws on an unknown slug; the MDX preview shows that as an error, not a crash. */
export function stageBySlug(slug: string): Stage {
  const found = STAGES.find((s) => s.slug === slug);
  if (!found) throw new Error(`Unknown stage slug: "${slug}"`);
  return found;
}
