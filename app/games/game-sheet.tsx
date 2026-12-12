"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { stageBySlug, type Stage } from "./games";

/** A game's case study as a full-screen sheet, built like AboutSheet (same `jr-dialog` markup). */
export function GameSheet({ game: g, label = "Case study", badge = "Case study", className = "gs-more", children }: { game: Stage; label?: ReactNode; badge?: string; className?: string; children?: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const close = () => dialog.current?.close();
  const open = () => {
    dialog.current?.showModal();
    video.current?.play().catch(() => {}); // a blocked autoplay leaves the poster and controls
  };
  const s = g.sheet;
  if (!s) return null;
  const phones = s.gallery === "phones";
  const titleId = `gs-sheet-${g.slug}`;

  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={open}>
        {label}
      </button>

      <dialog ref={dialog} className="jr-dialog" aria-labelledby={titleId} onClick={(e) => e.target === e.currentTarget && close()} onClose={() => video.current?.pause()}>
        <div className="jr-dialog-inner">
          <button type="button" className="jr-dialog-close" aria-label="Close" onClick={close} autoFocus>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          <article className="jr-dialog-body">
            <p className="jr-dialog-meta">
              <span className="jr-dialog-badge">{badge}</span>
              {g.year && <span className="jr-dialog-badge jr-dialog-badge--date">{g.year}</span>}
            </p>

            <header className="jr-dialog-head">
              <div className="gs-title gs-title--sheet">
                {g.icon && <Image src={g.icon} alt="" width={72} height={72} className="gs-app-icon gs-app-icon--sheet" />}
                <div>
                  <h2 id={titleId} className="jr-dialog-title">{g.name}</h2>
                  {g.genre && <p className="jr-dialog-place">{g.genre}</p>}
                </div>
              </div>
              {g.hook && <p className="jr-dialog-lead">{g.hook}</p>}
            </header>

            {g.video ? (
              <div className="jr-dialog-cover jr-dialog-cover--video">
                <video ref={video} src={g.video} poster={g.cover} className="jr-dialog-cover-img" autoPlay muted loop playsInline disablePictureInPicture preload="auto" aria-label={`${g.name} gameplay video`} />
              </div>
            ) : g.cover && (
              <div className="jr-dialog-cover">
                <Image
                  src={g.cover}
                  alt={`${g.name} cover art`}
                  fill
                  sizes="(max-width: 800px) 100vw, 46rem"
                  className="jr-dialog-cover-img"
                  style={g.coverPosition ? { objectPosition: g.coverPosition } : undefined}
                />
              </div>
            )}

            <section className="jr-chapter">
              <p className="jr-eyebrow-sm">Project description</p>
              <div className="jr-dialog-prose">
                <p>{g.blurb}</p>
              </div>
            </section>

            <section className="jr-chapter">
              <p className="jr-eyebrow-sm">My role</p>
              <h3 className="jr-chapter-title">{g.role}</h3>
              {g.team && <p className="gs-sheet-team">{g.team}</p>}
              <div className="jr-dialog-prose">
                <p>{s.role}</p>
                {g.jam && <p>Made for {g.jam}.</p>}
              </div>
            </section>

            <section className="jr-chapter">
              <p className="jr-eyebrow-sm">{s.contributionLabel ?? "My contribution"}</p>
              <ul className="jr-points">
                {s.contribution.map((p) => (
                  <li key={p.title}>
                    <h4>{p.title}</h4>
                    <p>{p.body}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="jr-chapter">
              <p className="jr-eyebrow-sm">{s.technicalLabel ?? "Technical highlights"}</p>
              <ul className="jr-points">
                {s.technical.map((p) => (
                  <li key={p.title}>
                    <h4>{p.title}</h4>
                    <p>{p.body}</p>
                  </li>
                ))}
              </ul>
            </section>

            {s.learned && (
              <section className="jr-chapter">
                <p className="jr-eyebrow-sm">What I learned</p>
                <div className="jr-dialog-prose">
                  <p>{s.learned}</p>
                </div>
              </section>
            )}
            {s.projects && (
              <section className="jr-chapter">
                <p className="jr-eyebrow-sm">Projects</p>
                <ul className="gs-projects">
                  {s.projects.map((slug) => {
                    const p = stageBySlug(slug);
                    return (
                      <li key={slug}>
                        <GameSheet
                          game={p}
                          className="gs-project"
                          label={
                            <>
                              {(p.icon ?? p.logo ?? p.cover) && <Image src={(p.icon ?? p.logo ?? p.cover)!} alt="" width={64} height={64} className="gs-project-icon" />}
                              <span className="gs-project-text">
                                <strong>{p.name}</strong>
                                {p.genre && <span>{p.genre}</span>}
                                <span className="gs-project-cta">View Project Case Study →</span>
                              </span>
                            </>
                          }
                        />
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
            {s.photos && (
              <section className="jr-chapter">
                <p className="jr-eyebrow-sm">Photos</p>
                <ul className="jr-gallery" aria-label="Photos">
                  {s.photos.map((src) => (
                    <li key={src}>
                      <Image src={src} alt="" fill sizes="(max-width: 800px) 50vw, 15rem" />
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {s.gallery && (
              <>
                {(g.play || g.testflight) && (
                  <div className="gs-links">
                    {g.play && <a className="gs-play" href={g.play} target="_blank" rel="noopener noreferrer">Play on itch.io</a>}
                    {g.testflight && <a href={g.testflight} target="_blank" rel="noopener noreferrer">TestFlight</a>}
                  </div>
                )}
                {(s.shots ?? g.shots) && (
                  <ul className={`gs-sheet-shots gs-sheet-shots--${s.gallery}`}>
                    {(s.shots ?? g.shots)?.map((src) => (
                      <li key={src}>
                        <Image src={src} alt={`${g.name} screenshot`} width={phones ? 640 : 1200} height={phones ? 1326 : 672} sizes={phones ? "(max-width: 800px) 50vw, 12rem" : "(max-width: 800px) 100vw, 46rem"} />
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
            {children}
          </article>
        </div>
      </dialog>
    </>
  );
}
