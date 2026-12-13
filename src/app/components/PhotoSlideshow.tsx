"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const DEFAULT_PHOTOS = ["/opt/foto-1.webp", "/opt/foto-2.webp", "/opt/foto-3.webp", "/opt/foto-4.webp"];

interface PhotoSlideshowProps {
  photos?: string[];
  interval?: number;
  alt?: string;
  className?: string;
  minHeight?: string;
  objectFit?: "cover" | "contain";
  positions?: string[];
}

export default function PhotoSlideshow({
  photos = DEFAULT_PHOTOS,
  interval = 3000,
  alt = "Aileen photo",
  className = "",
  minHeight = "320px",
  objectFit = "cover",
  positions,
}: PhotoSlideshowProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % photos.length);
    }, interval);
    return () => clearInterval(timer);
  }, [photos.length, interval]);

  return (
    <div className={`relative h-full ${className}`} style={{ minHeight }}>
      {photos.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={`${alt} ${i + 1}`}
          fill
          style={positions?.[i] ? { objectPosition: positions[i] } : undefined}
          className={`${objectFit === "contain" ? "object-contain" : "object-cover"} transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
