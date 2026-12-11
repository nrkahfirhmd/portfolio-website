import type { Metadata } from "next";
import { GAMES, GAMES_URL, PERSON } from "@/content/site";
import "../home.css";
import { GameRail } from "./game-rail";
import { GameCard, Sidebar, games } from "./parts";
import "../journey/journey.css";
import "./glass.css";
import "./showcase.css";

export const metadata: Metadata = {
  title: `${PERSON.shortName} | Games`,
  description: GAMES.description,
  // Points agents at the plain-Markdown copy of this page.
  alternates: { types: { "text/markdown": `${GAMES_URL}/llms.txt` } },
};

export default function GamesPage() {
  return (
    <main className="gs">
      <Sidebar />

      <div className="gs-feed">
        <div className="gs-list">
          {games.map((s) => (
            <GameCard key={s.slug} game={s} />
          ))}
        </div>
      </div>

      <GameRail items={games.map(({ slug, name }) => ({ slug, name }))} />
    </main>
  );
}
