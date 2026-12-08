"use client";

import { useEffect, useState } from "react";

/** Right-edge ticks, one per game; the card (`data-slug`) crossing mid-screen is marked current. */
export function GameRail({ items }: { items: { slug: string; name: string }[] }) {
  const [current, setCurrent] = useState<string | undefined>(items[0]?.slug);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent((e.target as HTMLElement).dataset.slug);
      },
      // A thin band across the middle of the viewport: whichever card covers it is current.
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("[data-slug]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="gs-rail" aria-label="Games">
      <ul>
        {items.map(({ slug, name }) => (
          <li key={slug}>
            <a href={`#${slug}`} aria-current={slug === current ? "location" : undefined}>
              <span className="gs-rail-label">{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
