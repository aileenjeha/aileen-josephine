"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Works" },
  { id: "experience", label: "Experiences" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 100);

      // Active = the last section whose top has entered the upper 70% of the viewport
      const scrollPos = window.innerHeight * 0.7;
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= scrollPos) current = item.id;
      }

      // At the very bottom, the last section wins even if it is short
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-0.5 rounded-md border border-line bg-white/90 p-1 backdrop-blur-md transition-all duration-500 ${
        visible
          ? "scale-100 opacity-100"
          : "scale-95 opacity-0 pointer-events-none"
      }`}
    >
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => scrollTo(item.id)}
          className={`relative whitespace-nowrap rounded px-4 py-1.5 text-[13px] leading-normal transition-colors duration-300 ${
            active === item.id
              ? "bg-blue text-white font-bold"
              : "font-medium text-text-secondary hover:text-foreground"
          }`}
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
