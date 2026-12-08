"use client";

import { useEffect } from "react";

/**
 * Loops the game list both ways. The page renders it three times: a copy
 * before, the original, a copy after. Scroll is kept within one list length
 * of the original: past it either way, it jumps by exactly one list length,
 * where the copies look identical, so the jump can't be seen. Where the
 * sidebar isn't pinned (phones, short windows) the "before" copy is hidden by
 * CSS, so the sidebar above stays reachable, and the list only loops downward.
 */
export function InfiniteLoop() {
  useEffect(() => {
    const before = document.querySelector<HTMLElement>("[data-loop='before']");
    const list = document.querySelector<HTMLElement>("[data-loop='original']");
    const after = document.querySelector<HTMLElement>("[data-loop='after']");
    if (!before || !list || !after) return;

    // "instant": the page sets scroll-behavior: smooth, which would animate the jump.
    const jump = (by: number) => window.scrollTo({ top: window.scrollY + by, behavior: "instant" });
    const cycle = () => after.getBoundingClientRect().top - list.getBoundingClientRect().top;
    const loopsUp = () => before.getClientRects().length > 0;

    // Page-space top of an element. `pad` is the gap above the first visible list
    // at scroll 0; keeping scrollY in [list - pad, after - pad) shows the original.
    const top = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;
    const pad = () => (loopsUp() ? top(before) : 0);

    // Open on the original list, not the copy above it (unless a #game link already scrolled).
    if (loopsUp() && !location.hash) jump(top(list) - pad() - window.scrollY);

    let frame = 0;
    const check = () => {
      frame = 0;
      const c = cycle();
      if (c <= 0) return;
      const y = window.scrollY;
      if (y >= top(after) - pad()) jump(-c);
      else if (loopsUp() && y < top(list) - pad()) jump(c);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
