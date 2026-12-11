import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { FOOTER, HOME, PERSON, SITE_URL } from "@/content/site";

export const alt = `${PERSON.name}: ${HOME.description}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GREEN = "#4fc17f";
const host = SITE_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");
const asset = (f: string) => readFile(join(process.cwd(), "assets/og", f));

/** HOME.tagline with its [bracketed] words as green italic sparks. */
function Tagline() {
  const parts = HOME.tagline.split(/(\[[^\]]+\][.,!?]?)/);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", marginTop: 22, fontFamily: "DM Sans", fontSize: 28, color: "rgba(250,250,250,0.72)", lineHeight: 1.35 }}>
      {parts.flatMap((p, i) =>
        p.startsWith("[")
          ? [
              <span key={i} style={{ display: "flex", marginRight: "0.28em" }}>
                <span style={{ color: GREEN, fontFamily: "Fraunces", fontStyle: "italic" }}>{p.slice(1, p.indexOf("]"))}</span>
                {p.slice(p.indexOf("]") + 1)}
              </span>,
            ]
          : p.split(" ").filter(Boolean).map((w, j) => <span key={`${i}-${j}`} style={{ marginRight: "0.28em" }}>{w}</span>),
      )}
    </div>
  );
}

// The link preview as a business card: black card, noir portrait, green sparks.
export default async function OpenGraphImage() {
  const [syne, dm, dmMedium, mono, fraunces, photo] = await Promise.all(
    ["Syne-Bold.ttf", "DMSans-Regular.ttf", "DMSans-Medium.ttf", "JetBrainsMono-Regular.ttf", "Fraunces-Italic.ttf", "portrait-noir.png"].map(asset),
  );
  const contacts = [FOOTER.email, host, `github.com/${PERSON.github}`];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#e9e6df" }}>
        <div style={{ width: 1040, height: 540, display: "flex", position: "relative", overflow: "hidden", borderRadius: 20, background: "#0a0a09", boxShadow: "0 40px 80px rgba(0,0,0,0.45)" }}>
          <div style={{ position: "absolute", left: -160, top: -160, width: 640, height: 640, borderRadius: 999, background: "radial-gradient(rgba(79,193,127,0.28), rgba(79,193,127,0) 70%)" }} />
          <img alt="" src={`data:image/png;base64,${photo.toString("base64")}`} width={390} height={539} style={{ position: "absolute", left: 30, bottom: -60 }} />
          <div style={{ position: "absolute", left: 440, top: 0, bottom: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 60px 0 30px" }}>
            <div style={{ display: "flex", fontFamily: "Mono", fontSize: 18, letterSpacing: 4, color: GREEN }}>PORTFOLIO</div>
            <div style={{ marginTop: 14, fontFamily: "Syne", fontSize: 76, color: "#fafafa", letterSpacing: -2, lineHeight: 1 }}>{PERSON.name}</div>
            <Tagline />
            <div style={{ display: "flex", width: "100%", height: 1, marginTop: 34, marginBottom: 26, background: "rgba(250,250,250,0.16)" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, fontFamily: "Mono", fontSize: 18, color: "rgba(250,250,250,0.6)" }}>
                {contacts.map((r) => (
                  <div key={r} style={{ display: "flex" }}>{r}</div>
                ))}
              </div>
              {PERSON.openToWork && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 16px", borderRadius: 999, fontFamily: "DM Sans Medium", fontSize: 18,
                  color: GREEN, background: "rgba(79,193,127,0.14)", border: "1.5px solid rgba(79,193,127,0.4)" }}>
                  <div style={{ width: 10, height: 10, borderRadius: 999, background: GREEN }} />
                  Open to work
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Syne", data: syne, weight: 700 },
        { name: "DM Sans", data: dm, weight: 400 },
        { name: "DM Sans Medium", data: dmMedium, weight: 500 },
        { name: "Mono", data: mono, weight: 400 },
        { name: "Fraunces", data: fraunces, weight: 500, style: "italic" },
      ],
    },
  );
}
