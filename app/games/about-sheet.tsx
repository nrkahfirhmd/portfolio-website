"use client";

import Image from "next/image";
import { useRef } from "react";
import { ABOUT, GAMES, PERSON } from "@/content/site";
import type { Stage } from "./games";
import { GameSheet } from "./game-sheet";

/** "**bold**" spans in the About bio, as on /about. */
function rich(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
  );
}

/** An experience entry as the Stage a case-study sheet reads. */
const caseOf = (x: (typeof GAMES.about.experience)[number]): Stage => ({
  id: x.org,
  slug: x.org.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name: x.org,
  genre: x.type,
  blurb: x.study.blurb,
  cover: "cover" in x.study ? x.study.cover : undefined,
  coverPosition: "coverPosition" in x.study ? x.study.coverPosition : undefined,
  role: x.role,
  status: x.when,
  sheet: {
    contributionLabel: "How I worked",
    technicalLabel: "Design and Engineering",
    ...x.study,
  },
});

/**
 * The /about page as a full-screen sheet, built like the Journey story panel
 * (same `jr-dialog` markup and styles): a native modal <dialog>, no route
 * change; Esc or ✕ close it. The trigger is stretched over the name card.
 */
export function AboutSheet() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  const a = GAMES.about;
  // Photos and the quote are shared with /about; the rest is the games-industry copy in GAMES.about.
  const [cover, ...gallery] = ABOUT.photos;

  return (
    <>
      <button
        type="button"
        className="gs-name-open"
        aria-haspopup="dialog"
        aria-label={`About ${PERSON.name}`}
        onClick={() => dialog.current?.showModal()}
      />

      <dialog
        ref={dialog}
        className="jr-dialog"
        aria-label={`About ${PERSON.name}`}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="jr-dialog-inner">
          <button type="button" className="jr-dialog-close" aria-label="Close" onClick={close} autoFocus>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          <article className="jr-dialog-body">
            <p className="jr-dialog-meta">
              <span className="jr-dialog-badge">About me</span>
              {cover?.caption ? <span className="jr-dialog-badge jr-dialog-badge--date">{cover.caption}</span> : null}
            </p>

            <header className="jr-dialog-head">
              <h2 className="jr-dialog-title">{PERSON.name}</h2>
              <p className="jr-dialog-place">{a.place}</p>
              <p className="jr-dialog-lead">{a.lead}</p>
            </header>

            {cover ? (
              <div className="jr-dialog-cover">
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  fill
                  sizes="(max-width: 800px) 100vw, 46rem"
                  className="jr-dialog-cover-img"
                  // The /about crop is for a tall tile; this banner is wide, so keep the face in frame.
                  style={{ objectPosition: "center 55%" }}
                />
              </div>
            ) : null}

            <div className="jr-dialog-prose">
              {a.bio.map((p) => <p key={p.slice(0, 24)}>{rich(p)}</p>)}
            </div>

            <ul className="jr-stats">
              {a.stats.map((st) => (
                <li key={st.label}>
                  <strong>{st.value}</strong>
                  <span>{st.label}</span>
                  <small>{st.note}</small>
                </li>
              ))}
            </ul>

            <section className="jr-chapter" aria-labelledby="gs-about-exp">
              <p className="jr-eyebrow-sm">Experience</p>
              <h3 id="gs-about-exp" className="jr-chapter-title">Where I make games now</h3>
              <ol className="gs-timeline">
                {a.experience.map((x) => (
                  <li key={x.org}>
                    <div className="gs-tl-head">
                      <h4>{x.org}</h4>
                      <span className="gs-tl-when">{x.when}</span>
                    </div>
                    <p className="gs-tl-role">
                      {x.role} <span>• {x.type}</span>
                    </p>
                    <p className="gs-tl-summary">{x.summary}</p>
                    {x.study && (
                      <div className="gs-tl-case">
                        <GameSheet game={caseOf(x)} label="Story" badge="Story" />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </section>

            <blockquote className="jr-box jr-reflection">
              <p className="jr-eyebrow-sm">{ABOUT.quote.author}</p>
              <p>&ldquo;{ABOUT.quote.text}&rdquo;</p>
            </blockquote>

            <section className="jr-chapter">
              <p className="jr-eyebrow-sm">My values</p>
              <h3 className="jr-chapter-title">{a.valuesTitle}</h3>
              <ul className="jr-points">
                {a.values.map((v) => (
                  <li key={v.number}>
                    <h4>{v.title}</h4>
                    <p>{v.body}</p>
                  </li>
                ))}
              </ul>
            </section>

            {gallery.length ? (
              <ul className="jr-gallery" aria-label="Photos">
                {gallery.map((ph) => (
                  <li key={ph.src}>
                    <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 800px) 50vw, 15rem" />
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        </div>
      </dialog>
    </>
  );
}
