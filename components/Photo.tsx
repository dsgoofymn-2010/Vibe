"use client";

import { useCallback, useState } from "react";
import { useLocalPhotos, type Photo } from "../lib/venue";

type PhotoProps = { photo: Photo; priority?: boolean; sizes?: string };

export default function Photograph({ photo, priority = false, sizes = "100vw" }: PhotoProps) {
  const [unavailable, setUnavailable] = useState<string | null>(null);
  const useJpeg = useLocalPhotos && unavailable !== photo.key;
  const hero = photo.key === "hero";
  const artwork = "/images/concept-" + photo.key + ".webp";
  const jpegBase = "/images/" + photo.key + "-";

  // Network requests can finish before React hydrates the static HTML.
  const checkImage = useCallback((image: HTMLImageElement | null) => {
    if (useJpeg && image?.complete && image.naturalWidth === 0) setUnavailable(photo.key);
  }, [photo.key, useJpeg]);

  return (
    <div className="photo-frame">
      <picture>
        {useJpeg && <source type="image/jpeg" sizes={sizes}
          srcSet={[720, 1280, 1920].map(w => jpegBase + w + ".jpg " + w + "w").join(", ")} />}
        {!useJpeg && hero && <source type="image/webp" sizes={sizes}
          srcSet="/images/concept-hero-800.webp 800w, /images/concept-hero-1280.webp 1280w, /images/concept-hero.webp 1774w" />}
        <img src={useJpeg ? jpegBase + "1280.jpg" : artwork}
          width={useJpeg ? photo.width : hero ? 1774 : 768} height={useJpeg ? photo.height : hero ? 887 : 512}
          alt={useJpeg ? photo.alt : photo.artAlt + " (concept artwork)"}
          loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : "auto"}
          ref={useJpeg ? checkImage : undefined} onError={useJpeg ? () => setUnavailable(photo.key) : undefined} />
      </picture>
    </div>
  );
}
