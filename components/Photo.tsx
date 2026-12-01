"use client";

import { useCallback, useState } from "react";
import { photoUrl, type Photo } from "../lib/venue";

type PhotoProps = { photo: Photo; priority?: boolean; sizes?: string };
type Result = { key: string; loaded: boolean };

export default function Photograph({ photo, priority = false, sizes = "100vw" }: PhotoProps) {
  const [result, setResult] = useState<Result | null>(null);
  const loaded = result?.key === photo.key && result.loaded;
  const failed = result?.key === photo.key && !result.loaded;
  const loading = priority ? "eager" : "lazy";

  // Network requests can finish before React hydrates the static HTML.
  const checkImage = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete) setResult({ key: photo.key, loaded: image.naturalWidth > 0 });
  }, [photo.key]);

  return (
    <div className="photo-frame">
      {!loaded && (
        <picture>
          {photo.key === "hero" && <source type="image/webp" sizes={sizes}
            srcSet="/images/concept-hero-800.webp 800w, /images/concept-hero-1280.webp 1280w, /images/concept-hero.webp 1774w" />}
          <img className="concept-photo" src={"/images/concept-" + photo.key + ".webp"}
            alt={photo.artAlt + " (concept artwork)"} loading={loading} decoding="async"
            width={photo.key === "hero" ? 1774 : 768} height={photo.key === "hero" ? 887 : 512} />
        </picture>
      )}
      {!failed && (
        <picture>
          <source type="image/jpeg" sizes={sizes}
            srcSet={[720, 1280, 1920].map(w => photoUrl(photo, w) + " " + w + "w").join(", ")} />
          <img className="stock-photo" data-loaded={loaded} ref={checkImage}
            src={photoUrl(photo, 1280)} width={photo.width} height={photo.height}
            alt={loaded ? photo.alt + " (concept photograph)" : ""} aria-hidden={!loaded}
            loading={loading} decoding="async" fetchPriority={priority ? "high" : "auto"}
            onLoad={() => setResult({ key: photo.key, loaded: true })}
            onError={() => setResult({ key: photo.key, loaded: false })} />
        </picture>
      )}
    </div>
  );
}
