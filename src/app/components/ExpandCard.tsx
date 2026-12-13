"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface ExpandCardProps {
  color: string;
  badgeColor: string;
  period: string;
  title: string;
  role: string;
  desc: string | string[];
  img: string;
  slideshow?: string[];
}

function Slideshow({ images, alt }: { images: string[]; alt: string }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <>
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={`${alt} ${i + 1}`}
          fill
          sizes="240px"
          className={`object-cover transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  );
}

export default function ExpandCard({
  period,
  title,
  role,
  desc,
  img,
  slideshow,
}: ExpandCardProps) {
  const bullets = Array.isArray(desc) ? desc : [desc];

  return (
    <div className="card card-blue">
      <div className="grid md:grid-cols-[240px_1fr]">
        <div className="relative min-h-[170px] self-stretch overflow-hidden bg-blue-soft">
          {slideshow ? (
            <Slideshow images={slideshow} alt={title} />
          ) : (
            <Image src={img} alt={title} fill sizes="240px" className="object-cover" />
          )}
        </div>

        <div className="p-5">
          <span className="badge badge-blue">{period}</span>
          <h3 className="mt-2 text-base font-bold text-foreground">{role}</h3>
          <p className="mt-0.5 text-[13px] font-semibold text-text-secondary">{title}</p>

          <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-text-secondary">
            {bullets.map((b, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
