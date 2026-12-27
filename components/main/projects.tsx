"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { TrophyIcon } from "@heroicons/react/24/solid";
import { ACHIEVEMENTS } from "@/constants";
import { areaReveal } from "@/lib/motion";

export const Projects = () => {
  return (
    <section
      id="achievements"
      className="flex flex-col items-center justify-center py-20 px-6 sm:px-10 relative z-[20]"
    >
      <motion.h1
        {...areaReveal(0)}
        className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-400 to-amber-300 py-8 text-center tracking-tight"
      >
        Key Achievements
      </motion.h1>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACHIEVEMENTS.map((item, index) => (
          <motion.div
            key={item.title}
            {...areaReveal((index % 3) * 0.12)}
            whileHover={{ y: -6 }}
            className="exec-card flex flex-col justify-between p-6 rounded-2xl border border-slate-700/80 hover:border-amber-400/75 transition-all duration-300 shadow-lg shadow-black/25 hover:shadow-amber-500/10"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300 bg-amber-500/10 border border-amber-400/30 rounded-full px-2.5 py-0.5">
                  {item.category}
                </span>
                <TrophyIcon className="w-5 h-5 text-amber-400 flex-shrink-0" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white mb-2">
                {item.title}
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs font-medium text-sky-200 bg-sky-500/10 rounded-lg border border-sky-400/30"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        {...areaReveal(0.15)}
        className="w-full flex items-center justify-center mt-10"
      >
        <Link
          href="/projects"
          className="cursor-pointer button-primary text-center text-white font-semibold py-2.5 px-7 rounded-xl"
        >
          Explore Core Focus Areas
        </Link>
      </motion.div>

      <motion.div
        {...areaReveal(0.18)}
        className="exec-card w-full max-w-4xl flex flex-col items-center justify-center mt-16 p-8 sm:p-10 rounded-3xl border border-slate-700/80 gap-5 text-center shadow-2xl shadow-black/30"
      >
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Looking for a dedicated Bench Sales Recruiter?
          </h2>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
            Let&apos;s connect to discuss US IT staffing, Tier-1 vendor
            partnerships, consultant marketing, or C2C/W2/1099 placement
            opportunities.
          </p>
        </div>
        <Link
          href="#contact"
          className="cursor-pointer button-gold text-center font-bold py-3 px-8 rounded-xl"
        >
          Get In Touch
        </Link>
      </motion.div>
    </section>
  );
};
