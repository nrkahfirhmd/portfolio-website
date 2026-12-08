"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const INTERVAL = 5000;
const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src);
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)");
const onReducedChange = (cb: () => void) => {
  const q = reduced();
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};

/**
 * Cover, gameplay video, screenshot. Images hold for 5s; the video plays to its end, then advances.
 * Thumbnails pick a slot and restart it. Hover/focus pauses; reduced motion stops autoplay.
 */
export function ShotCycle({ shots, alt }: { shots: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Reduced motion: no autoplay, the video gets controls instead.
  const still = useSyncExternalStore(onReducedChange, () => reduced().matches, () => false);
  const video = useRef<HTMLVideoElement>(null);
  const next = () => setActive((i) => (i + 1) % shots.length);

  // Restart the video when its slot comes up; pause it otherwise.
  useEffect(() => {
    const v = video.current;
    if (!v || still) return;
    if (isVideo(shots[active])) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else v.pause();
  }, [active, still, shots]);

  useEffect(() => {
    if (shots.length < 2 || paused || still || isVideo(shots[active])) return;
    const t = setTimeout(next, INTERVAL);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, paused, still, shots]);

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* All slots stacked and cross-faded, so switching never waits on a load. */}
      <div className="gs-shot">
        {shots.map((src, i) =>
          isVideo(src) ? (
            <video
              key={src}
              ref={video}
              src={src}
              muted
              playsInline
              preload="metadata"
              // Paused by hover: replay instead of moving on.
              loop={paused}
              controls={still && i === active}
              onEnded={next}
              aria-label={`${alt} gameplay video`}
              aria-hidden={i !== active}
              data-active={i === active}
            />
          ) : (
            <Image key={src} src={src} alt={i === active ? alt : ""} fill sizes="(max-width: 900px) 95vw, 45vw" data-active={i === active} />
          ),
        )}
      </div>
      {shots.length > 1 && (
        <div className="gs-strip">
          {shots.map((src, i) => (
            <button
              key={src}
              type="button"
              className="gs-shot gs-thumb"
              aria-label={`Show ${isVideo(src) ? "gameplay video" : `image ${i + 1}`} of ${shots.length}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {isVideo(src) ? (
                <>
                  {/* #t jumps to a real frame so the thumbnail isn't black. */}
                  <video src={`${src}#t=0.5`} muted playsInline preload="metadata" tabIndex={-1} aria-hidden="true" />
                  <svg className="gs-thumb-play" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
                  </svg>
                </>
              ) : (
                <Image src={src} alt="" fill sizes="15vw" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
