"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { MediaVideo } from "@/data/media";

/** Muted looping video over a poster. Falls back to the poster when the user
 *  prefers reduced motion or the video file is missing. */
export function HeroMedia({ media }: { media: MediaVideo }) {
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    setPlayVideo(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden={!playVideo}>
      <Image src={media.poster.src} alt={media.poster.alt} fill priority sizes="100vw" className="object-cover" />
      {playVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={media.src}
          poster={media.poster.src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={(e) => (e.currentTarget.hidden = true)}
        />
      )}
    </div>
  );
}
