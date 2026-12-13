"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/* Every photo in /public, dealt round-robin into the 5 tiles */
const ALL_PHOTOS = [
  "/opt/ui-1.webp", "/opt/paragon-1.webp", "/opt/ristek-1.webp", "/opt/ui-2.webp", "/opt/foto-1.webp",
  "/opt/ristek-2.webp", "/opt/paragon-2.webp", "/opt/ui-3.webp", "/opt/foto-2.webp", "/opt/ristek-3.webp",
  "/opt/ui-4.webp", "/opt/paragon-3.webp", "/opt/ristek-4.webp", "/opt/ui-5.webp", "/opt/foto-3.webp",
  "/opt/ristek-5.webp", "/opt/ui-6.webp", "/opt/ui-7.webp", "/opt/foto-4.webp", "/opt/ristek-6.webp",
  "/opt/ui-8.webp", "/opt/ui-9.webp",
];

const TILES = [
  { w: "md:w-[160px]", h: "h-[190px]", off: "md:translate-y-8", hide: "hidden md:block", delay: 0 },
  { w: "md:w-[180px]", h: "h-[150px] md:h-[160px]", off: "md:-translate-y-8", hide: "", delay: 1200 },
  { w: "md:w-[230px]", h: "h-[220px] md:h-[290px]", off: "", hide: "", delay: 600 },
  { w: "md:w-[180px]", h: "h-[150px] md:h-[160px]", off: "md:-translate-y-8", hide: "", delay: 1800 },
  { w: "md:w-[160px]", h: "h-[190px]", off: "md:translate-y-8", hide: "hidden md:block", delay: 2400 },
];

function Tile({ photos, delay, className }: { photos: string[]; delay: number; className: string }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      setCurrent((p) => (p + 1) % photos.length);
      timer = setInterval(() => setCurrent((p) => (p + 1) % photos.length), 3000);
    }, 3000 + delay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [photos.length, delay]);

  return (
    <div className={`${className} relative w-[30%] shrink-0 overflow-hidden rounded-lg bg-blue-soft`}>
      {photos.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={`Journey photo ${i + 1}`}
          fill
          sizes="240px"
          className={`object-cover transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export default function HeroPhotos() {
  return (
    <div className="flex items-center justify-center gap-3">
      {TILES.map((t, i) => (
        <Tile
          key={i}
          delay={t.delay}
          photos={ALL_PHOTOS.filter((_, idx) => idx % TILES.length === i)}
          className={`${t.hide} ${t.w} ${t.h} ${t.off}`}
        />
      ))}
    </div>
  );
}
