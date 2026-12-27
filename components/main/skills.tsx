"use client";

import { motion } from "framer-motion";
import { SkillText } from "@/components/sub/skill-text";
import { SKILL_CATEGORIES } from "@/constants";
import { areaReveal } from "@/lib/motion";

export const Skills = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-16 sm:py-20 px-4 sm:px-8 lg:px-16"
    >
      <SkillText />

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 z-[20]">
        {SKILL_CATEGORIES.map((group, i) => {
          const isGold = group.accent === "cyan";
          return (
            <motion.div
              key={group.category}
              {...areaReveal((i % 3) * 0.1)}
              whileHover={{ y: -5 }}
              className={`exec-card rounded-2xl border p-6 transition-all duration-300 shadow-lg shadow-black/25 ${
                isGold
                  ? "border-amber-500/25 hover:border-amber-400/75"
                  : "border-sky-500/25 hover:border-sky-400/75"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3
                  className={`text-base sm:text-lg font-bold ${
                    isGold ? "text-amber-300" : "text-sky-300"
                  }`}
                >
                  {group.category}
                </h3>
                <span
                  className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                    isGold ? "bg-amber-400" : "bg-sky-400"
                  }`}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 text-xs sm:text-[13px] font-medium text-slate-100 rounded-lg border transition-colors ${
                      isGold
                        ? "bg-amber-500/10 border-amber-400/30 hover:bg-amber-500/20"
                        : "bg-sky-500/10 border-sky-400/30 hover:bg-sky-500/20"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
