import { FOOTER, GAMES, GAMES_URL, PERSON, SOCIALS, STUDIO } from "@/content/site";
import type { Stage } from "./games";
import { games } from "./parts";

/** Public paths ("/project-media/...") as absolute URLs, so the text works outside the page. */
const abs = (path: string) => (path.startsWith("/") ? encodeURI(`${GAMES_URL}${path}`) : path);
const list = (items: { title: string; body: string }[]) => items.map((p) => `- **${p.title}:** ${p.body}`).join("\n");

function game(g: Stage) {
  const awards = g.achievements ?? (g.award ? [g.award] : []);
  const facts = [
    ["Genre", g.genre],
    ["Released", g.year],
    ["Role", g.role],
    ["Team", g.team],
    ["Engine", g.engine],
    ["Platforms", g.platforms],
    ["Made for", g.jam],
    ["Awards", awards.join(", ")],
    ["Play", g.play],
    ["TestFlight", g.testflight],
    ["Trailer", g.video && abs(g.video)],
  ].filter(([, v]) => v);
  const s = g.sheet;
  return [
    `## ${g.name}`,
    g.hook && `> ${g.hook}`,
    facts.map(([k, v]) => `- ${k}: ${v}`).join("\n"),
    g.blurb,
    s && `### My role\n${s.role}`,
    s && `### My contribution\n${list(s.contribution)}`,
    s && `### Technical highlights\n${list(s.technical)}`,
    s?.learned && `### What I learned\n${s.learned}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

/** The /games page as Markdown: served at /llms.txt on the games site. */
export function gamesMarkdown() {
  const a = GAMES.about;
  const ch = GAMES.videoEssays;
  return [
    `# ${PERSON.name}: Game Designer & Developer`,
    `> ${GAMES.summary}`,
    `${GAMES.role} of ${STUDIO.name} (${STUDIO.url}). ${a.lead}`,
    `## About\n${a.bio.join("\n\n")}`,
    `## Highlights\n${a.stats.map((s) => `- ${s.value} ${s.label} (${s.note})`).join("\n")}`,
    `## Experience\n${a.experience.map((x) => `- **${x.role}, ${x.org}** (${x.when}): ${x.summary}`).join("\n")}`,
    `## ${a.valuesTitle}\n${a.values.map((v) => `- **${v.title}:** ${v.body}`).join("\n")}`,
    `## Toolkit\n${GAMES.toolkit.join(", ")}`,
    `# Games\nOrdered most featured first. Featured: ${games.filter((g) => (GAMES.featured as readonly string[]).includes(g.slug)).map((g) => g.name).join(", ")}.`,
    ...games.map(game),
    `## ${ch.study.name} (${ch.handle}): ${ch.study.genre}`,
    `> ${ch.study.hook}`,
    `- Channel: ${ch.url}\n- Role: ${ch.study.role}`,
    ch.study.blurb,
    `### Videos, most viewed first\n${ch.reels.map((r) => `- [${r.about}](${r.url}): ${r.views} views`).join("\n")}`,
    `# Contact\n${[
      `- Email: ${FOOTER.email}`,
      ...SOCIALS.map((s) => `- ${s.label}: ${s.href}`),
      `- Discord: ${GAMES.discord.username} (${GAMES.discord.url})`,
      `- Game design CV (PDF): ${abs(GAMES.cv)}`,
      `- Games site: ${GAMES_URL}/`,
    ].join("\n")}`,
  ].join("\n\n");
}
