import { headers } from "next/headers";
import { gamesMarkdown } from "../games/agent-text";

/** The games site as Markdown for AI agents; the main domain has no llms.txt yet. */
export async function GET() {
  if (!((await headers()).get("host") ?? "").startsWith("games.")) return new Response("Not found", { status: 404 });
  return new Response(gamesMarkdown(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
