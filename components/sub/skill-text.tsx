"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import {
  areaRevealViewport,
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const SkillText = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={areaRevealViewport}
      className="w-full h-auto flex flex-col items-center justify-center px-4"
    >
      <motion.div
        variants={slideInFromTop}
        className="Welcome-box py-[8px] px-[14px] border border-sky-500/40"
      >
        <SparklesIcon className="text-amber-400 mr-[10px] h-4 w-4 flex-shrink-0" />
        <h2 className="Welcome-text text-xs sm:text-[13px] font-semibold tracking-wide">
          Full-Cycle Bench Sales &amp; US IT Staffing Expertise
        </h2>
      </motion.div>

      <motion.div
        variants={slideInFromLeft(0.15)}
        className="text-3xl sm:text-4xl md:text-[42px] text-white font-extrabold tracking-tight mt-4 text-center mb-3"
      >
        Technical Skills &amp;{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-400 to-amber-300">
          Core Competencies
        </span>
      </motion.div>

      <motion.p
        variants={slideInFromRight(0.25)}
        className="tagline-script text-base sm:text-lg text-slate-400 mb-10 text-center max-w-2xl"
      >
        Connecting top bench talent with Tier-1 vendors and US IT opportunities.
      </motion.p>
    </motion.div>
  );
};
