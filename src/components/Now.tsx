"use client";

import { useEffect, useState } from "react";

const states = [
  "Learning Python.",
  "Studying SQL & data analysis.",
  "Building this site.",
  "Exploring AI tools.",
  "Practicing English.",
  "Looking for problems worth solving.",
];

export default function Now() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setI((v) => (v + 1) % states.length),
      5000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      aria-label="Now"
      className="border-y border-line overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20 flex items-center gap-6 md:gap-10">
        <span className="marker shrink-0">Now —</span>

        <div className="relative flex-1 min-w-0">
          <span
            key={i}
            className="rise block text-xl md:text-5xl font-medium tracking-tight truncate"
          >
            {states[i]}
          </span>
        </div>

        <span
          aria-hidden
          className="block w-[3px] h-7 md:h-12 bg-accent shrink-0 animate-blink"
        />
      </div>
    </section>
  );
}
