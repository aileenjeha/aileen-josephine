"use client";

import { useState } from "react";

interface TabsProps {
  tabs: string[];
  children: React.ReactNode[];
  extraAction?: React.ReactNode;
}

export default function Tabs({ tabs, children, extraAction }: TabsProps) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActive(i)}
            className={`rounded border px-4 py-2 text-[13px] font-semibold transition-colors duration-200 ${
              active === i
                ? "border-foreground bg-foreground text-white"
                : "border-[var(--line-strong)] bg-transparent text-text-secondary hover:border-foreground hover:text-foreground"
            }`}
            style={{ fontFamily: "var(--font-jakarta)" }}
          >
            {tab}
          </button>
        ))}
        {extraAction && <div className="ml-auto">{extraAction}</div>}
      </div>
      <div>{children[active]}</div>
    </div>
  );
}
