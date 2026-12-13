"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface ExpandAwardCardProps {
  color: string;
  place: string;
  comp: string;
  organizer: string;
  project: string;
  desc: string;
  img: string;
  slideshow?: string[];
}

export default function ExpandAwardCard({
  color,
  place,
  comp,
  organizer,
  project,
  desc,
  img,
  slideshow,
}: ExpandAwardCardProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!slideshow || slideshow.length < 2) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slideshow.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slideshow]);

  return (
    <div className={`card card-${color}`}>
      <div className="grid md:grid-cols-[240px_1fr]">
        <div className="relative min-h-[170px] self-stretch overflow-hidden bg-blue-soft md:min-h-[200px]">
          {slideshow ? (
            slideshow.map((src, i) => (
              <Image key={src} src={src} alt={`${project} ${i + 1}`} fill sizes="240px" className={`object-cover transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`} />
            ))
          ) : (
            <Image src={img} alt={project} fill sizes="240px" className="object-cover" />
          )}
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold text-foreground">{place.includes("Runner") ? place : `${place} Place`}</h3>
          <p className="mt-1 text-[13px] font-bold text-text-secondary">{comp}</p>
          <p className="mt-0.5 text-xs text-text-muted">{organizer}</p>
          <hr className="my-3 border-t border-line" />
          <p className="text-[13px] leading-relaxed text-text-secondary">{desc}</p>
        </div>
      </div>
    </div>
  );
}
