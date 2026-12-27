"use client";

import { TICKER_ITEMS } from "@/constants";

export const MarqueeStrip = () => {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-label="Staffing skills and platforms ticker"
      className="relative w-full overflow-hidden border-y border-slate-800/80 bg-[#080f1f]/80 backdrop-blur-md py-4 z-[20]"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#060b16] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#060b16] to-transparent z-10" />

      <div className="animate-marquee flex items-center gap-6">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 whitespace-nowrap"
          >
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-slate-300 hover:text-amber-400 transition-colors">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-sky-400 to-amber-400 flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
