import Image from "next/image";
import type { CSSProperties } from "react";
import type { FeaturedLayer } from "./gallery-home";

/** The positioned artwork layers of a diorama; place inside a `.gh-diorama-stage`. */
export function DioramaLayers({
  layers,
  priority = false,
  sizes = "(max-width: 640px) 84vw, 520px",
}: {
  layers: FeaturedLayer[];
  priority?: boolean;
  sizes?: string;
}) {
  return layers.map((layer) => (
    <span
      key={layer.src}
      className="gh-diorama-layer"
      style={
        {
          left: layer.left,
          top: layer.top,
          width: layer.w,
          zIndex: layer.z,
          "--r": layer.r,
          "--hx": layer.hx,
          "--hy": layer.hy,
          "--hr": layer.hr,
        } as CSSProperties
      }
    >
      <Image
        src={layer.src}
        alt=""
        width={layer.width}
        height={layer.height}
        sizes={sizes}
        className="gh-diorama-img"
        style={layer.pixelated ? { imageRendering: "pixelated" } : undefined}
        priority={priority}
      />
    </span>
  ));
}
