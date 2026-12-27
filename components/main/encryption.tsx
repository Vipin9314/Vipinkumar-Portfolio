"use client";

import { motion } from "framer-motion";
import { ArrowTrendingUpIcon } from "@heroicons/react/24/solid";
import { PIPELINE_STEPS } from "@/constants";
import { areaReveal } from "@/lib/motion";

const accentStyles: Record<string, { border: string; badge: string; text: string }> = {
  blue: {
    border: "border-blue-500/30 hover:border-blue-400/80",
    badge: "bg-blue-500/15 text-blue-300 border-blue-400/40",
    text: "text-blue-300",
  },
  cyan: {
    border: "border-sky-500/30 hover:border-sky-400/80",
    badge: "bg-sky-500/15 text-sky-300 border-sky-400/40",
    text: "text-sky-300",
  },
  gold: {
    border: "border-amber-500/30 hover:border-amber-400/80",
    badge: "bg-amber-500/15 text-amber-300 border-amber-400/40",
    text: "text-amber-300",
  },
  amber: {
    border: "border-amber-400/30 hover:border-amber-300/80",
    badge: "bg-amber-400/15 text-amber-200 border-amber-300/40",
    text: "text-amber-200",
  },
  emerald: {
    border: "border-emerald-500/30 hover:border-emerald-400/80",
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-400/40",
    text: "text-emerald-300",
  },
};

export const Encryption = () => {
  return (
    <section
      id="pipeline"
      className="relative flex flex-col items-center justify-center py-20 px-4 sm:px-8 lg:px-16 w-full z-[20]"
    >
      <motion.div
        {...areaReveal(0)}
        className="flex flex-col items-center text-center mb-14 max-w-3xl"
      >
        <div className="Welcome-box py-[8px] px-[14px] border border-amber-400/40 mb-4">
          <ArrowTrendingUpIcon className="w-4 h-4 text-amber-400 mr-2" />
          <span className="Welcome-text text-xs sm:text-[13px] font-semibold tracking-wide">
            End-to-End Bench Sales Execution
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-white tracking-tight">
          Placement{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-amber-300">
            Pipeline &amp; Compliance
          </span>
        </h2>
        <p className="text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">
          From Boolean requirement sourcing and resume branding through vendor
          rate negotiation, interview prep, NCA/NDA processing, and smooth
          consultant onboarding.
        </p>
      </motion.div>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PIPELINE_STEPS.map((item, idx) => {
          const style = accentStyles[item.accent] ?? accentStyles.blue;
          return (
            <motion.div
              key={item.step}
              {...areaReveal((idx % 3) * 0.12)}
              whileHover={{ y: -6 }}
              className={`exec-card relative rounded-2xl border p-6 transition-all duration-300 shadow-lg shadow-black/25 ${style.border}`}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-extrabold tracking-widest border ${style.badge}`}
                >
                  STEP {item.step}
                </span>
                <div className="h-[2px] flex-1 ml-4 bg-gradient-to-r from-slate-700/80 to-transparent" />
              </div>
              <h3 className={`text-xl font-bold mb-2 ${style.text}`}>
                {item.title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
