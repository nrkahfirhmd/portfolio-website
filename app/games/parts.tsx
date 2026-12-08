import Image from "next/image";
import type { ReactNode } from "react";
import { FOOTER, GAMES, PERSON, STAGES, STUDIO } from "@/content/site";
import type { Stage } from "./games";
import { BaliClock } from "../bali-clock";
import { ICONS, SOCIALS } from "../socials";
import { ThemeToggle } from "../theme-toggle";
import { WorkWithMeButton } from "../work-with-me";
import { AboutSheet } from "./about-sheet";
import { GameSheet } from "./game-sheet";
import { BRAND_ICONS } from "./brand-icons";
import { ShotCycle } from "./shot-cycle";

// Your own itch.io page (SOCIALS), not the studio's.
const ITCH = SOCIALS.find((s) => s.icon === "itch");
const ITCH_ICON = ITCH?.d;

/** The @playdissected channel as a Stage, so it opens in the same case-study sheet as a game. */
const { study } = GAMES.videoEssays;
const CHANNEL: Stage = {
  id: "playdissected",
  slug: "playdissected",
  name: study.name,
  genre: study.genre,
  hook: study.hook,
  blurb: study.blurb,
  role: "Content Creator",
  status: "Ongoing",
  sheet: study,
};

const order: readonly string[] = GAMES.order;
const rank = (s: Stage) => (order.includes(s.slug) ? order.indexOf(s.slug) : order.length);

/** Released games in GAMES.order; the rest after, newest first (sort is stable). */
export const games = STAGES.filter((s) => !s.locked).reverse().sort((a, b) => rank(a) - rank(b));

/** Games with a "Featured" chip. */
export const highlights = games.filter((g) => (GAMES.featured as readonly string[]).includes(g.slug));

/** The /games sidebar; `children` render right after the bio card. */
export function Sidebar({ children }: { children?: ReactNode }) {
  return (
    <aside className="gs-side">
      <section className="gs-card gs-name">
        <div>
          <h1>{PERSON.name}</h1>
          <p className="gs-role">Game Developer</p>
          <span className="gs-name-hint" aria-hidden="true">About me</span>
        </div>
        <AboutSheet />
      </section>

      <section className="gs-card">
        <p className="gs-bio">
          {GAMES.role} of <a href={STUDIO.url}>{STUDIO.name}</a>. {GAMES.summary}
        </p>
      </section>

      {children}

      <GameSheet
        game={CHANNEL}
        className="gs-card gs-action gs-action-ext"
        label={
          <span className="gs-action-label">
            <StrokeIcon d={ICONS.instagram} />
            {GAMES.videoEssays.handle}
            <span className="gs-action-note">video essays</span>
          </span>
        }
      >
        <div className="gs-links">
          <a className="gs-play" href={GAMES.videoEssays.url} target="_blank" rel="noopener noreferrer">Watch on Instagram</a>
        </div>
        {/* GAMES.videoEssays.reels is already most-viewed first. */}
        <ul className="gs-reels">
          {GAMES.videoEssays.reels.map((r) => (
            <li key={r.url}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="gs-reel">
                <Image src={r.cover} alt={r.about} width={360} height={640} sizes="(max-width: 800px) 25vw, 11rem" />
                <span className="gs-reel-views">{r.views} views</span>
              </a>
            </li>
          ))}
        </ul>
      </GameSheet>

      <div className="gs-row">
        <WorkWithMeButton label="Let's talk" className="gs-card gs-action" />
        <a className="gs-card gs-action" href={ITCH?.href}>
          <span className="gs-action-label">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={ITCH_ICON} />
            </svg>
            itch.io
          </span>
        </a>
      </div>

      <div className="gs-row gs-row-clock">
        <section className="gs-card gs-clock">
          <BaliClock seconds />
        </section>
        <div className="gs-card gs-theme">
          <ThemeToggle />
        </div>
      </div>

      <section className="gs-card gs-logos" aria-labelledby="gs-toolkit">
        <h2 id="gs-toolkit">Toolkit</h2>
        <ul>
          {GAMES.toolkit.map((t) => (
            <li key={t}>
              <Logo name={t} />
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section className="gs-card gs-logos" aria-labelledby="gs-socials">
        <h2 id="gs-socials">Socials</h2>
        {/* Same icons and style as the site footer's social links. */}
        <nav className="gs-social-row" aria-label="Socials">
          {SOCIALS.filter((s) => s.icon !== "itch").map((s) => (
            <a key={s.href} href={s.href} className="gh-social-link" aria-label={s.label} title={s.label}>
              <StrokeIcon d={s.d} />
            </a>
          ))}
          <a href={`mailto:${FOOTER.email}`} className="gh-social-link" aria-label="Email" title={FOOTER.email}>
            <StrokeIcon d={ICONS.email} />
          </a>
          <a href={GAMES.cv} className="gh-social-link" aria-label="Game design CV (PDF)" title="Game design CV (PDF)" target="_blank" rel="noopener noreferrer">
            <StrokeIcon d={ICONS.cv} />
          </a>
          <a href={GAMES.discord.url} className="gh-social-link" aria-label={`Discord: ${GAMES.discord.username}`} title={`Discord: ${GAMES.discord.username}`} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d={BRAND_ICONS.Discord} />
            </svg>
          </a>
        </nav>
      </section>
      <p className="gs-copy">
        <span className="gs-copy-avatar">
          <Image src="/kv_avatar.webp" alt="" width={24} height={24} />
        </span>
      </p>
    </aside>
  );
}

/** Outline icon in the site footer's style (paths from socials.ts). */
export function StrokeIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** A brand logo from brand-icons.ts, sized by CSS and coloured by the text. */
function Logo({ name }: { name: string }) {
  const d = BRAND_ICONS[name];
  return d ? (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  ) : null;
}

/** Up to three slots: cover, gameplay video, first screenshot. */
export const shotsOf = (s: Stage) => [s.cover, s.video, s.shots?.[0]].filter((x): x is string => Boolean(x));

/** Role, then the jam and its theme; stacked under the description. */
export function Facts({ game }: { game: Stage }) {
  // `jam` reads "<event> · theme(s) <themes>"; an event without a theme has no split.
  const [, event = game.jam, themes] = game.jam?.match(/^(.*?) · themes? (.*)$/) ?? [];
  return (
    <>
      {game.role && <p className="gs-role-line">{game.role}</p>}
      {event && (
        <dl className="gs-jam">
          <dt>{/jam/i.test(event) ? "Jam" : "Made for"}</dt>
          <dd>{event}</dd>
          {themes && (
            <>
              <dt>Theme</dt>
              <dd>{themes}</dd>
            </>
          )}
        </dl>
      )}
    </>
  );
}

export function Links({ game }: { game: Stage }) {
  return (
    <div className="gs-links">
      {game.play && <a href={game.play} className="gs-play">Play on itch.io</a>}
      {game.testflight && <a href={game.testflight}>TestFlight</a>}
      <GameSheet game={game} />
    </div>
  );
}

/** Facts column beside the screenshots; stacks under them on narrow widths. */
export function GameCard({ game, copy = false }: { game: Stage; copy?: boolean }) {
  const shots = shotsOf(game);
  const featured = highlights.includes(game);
  return (
    <article id={copy ? undefined : game.slug} data-slug={game.slug} data-featured={featured || undefined} className="gs-game gs-split">
      {featured && <span className="gs-featured">Featured</span>}
      <div className="gs-split-info">
        {/* Date, then the game's placements as green chips. */}
        <ul className="gs-chips">
          <li><time>{game.year}</time></li>
          {(game.achievements ?? (game.award ? [game.award] : [])).map((w) => (
            <li key={w} className="gs-win">{w}</li>
          ))}
        </ul>
        <h2>{game.name}</h2>
        {game.genre && <p className="gs-genre">{game.genre}</p>}
        {game.hook && <p className="gs-hook">{game.hook}</p>}
        <p className="gs-tagline">{game.blurb}</p>
        <Facts game={game} />
        <Links game={game} />
      </div>
      <div className="gs-split-media">
        {shots.length > 0 && <ShotCycle shots={shots} alt={`${game.name} screenshot`} />}
      </div>
    </article>
  );
}
