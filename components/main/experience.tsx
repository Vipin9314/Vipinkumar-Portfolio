"use client";

import { motion } from "framer-motion";
import { EXPERIENCE_DATA, EDUCATION_DATA } from "@/constants";
import { areaReveal } from "@/lib/motion";

export const Experience = () => {
  return (
    <section
      id="experience"
      className="flex flex-col items-center justify-center py-20 relative z-[20]"
    >
      <motion.h1
        {...areaReveal(0)}
        className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-400 to-amber-300 py-8 text-center px-4 tracking-tight"
      >
        Experience &amp; Education
      </motion.h1>

      <div className="w-full max-w-6xl px-6 sm:px-10">
        {/* Professional Experience Section */}
        <div className="mb-16">
          <motion.h2
            {...areaReveal(0.1)}
            className="text-2xl sm:text-3xl font-bold text-white mb-8 border-b-2 border-amber-400 pb-3 w-fit"
          >
            Professional Experience
          </motion.h2>
          <div className="space-y-8">
            {EXPERIENCE_DATA.map((exp) => (
              <motion.div
                key={exp.company}
                {...areaReveal(0.15)}
                className="exec-card relative p-6 sm:p-8 rounded-2xl border border-slate-700/80 hover:border-sky-400/75 transition-all duration-300 shadow-2xl shadow-black/30 group"
              >
                <div className="hidden sm:block absolute -left-3 top-9 w-6 h-6 bg-amber-400 rounded-full border-4 border-[#060b16] group-hover:scale-125 transition-transform duration-300" />

                <motion.div
                  {...areaReveal(0.08)}
                  className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 gap-3 pb-5 border-b border-slate-800"
                >
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                      {exp.company}
                    </h3>
                    <p className="text-lg text-amber-300 font-semibold mt-0.5">
                      {exp.role}
                    </p>
                  </div>
                  <div className="text-left md:text-right">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-200 text-xs sm:text-sm font-semibold">
                      {exp.duration}
                    </span>
                    <p className="text-slate-400 text-sm mt-1.5">
                      {exp.location}
                    </p>
                  </div>
                </motion.div>

                <div className="space-y-6 mb-6">
                  {exp.highlights.map((section, idx) => (
                    <motion.div
                      key={section.heading}
                      {...areaReveal(idx * 0.08)}
                      className="pl-4 border-l-2 border-sky-500/45 hover:border-amber-400/70 transition-colors"
                    >
                      <h4 className="text-base sm:text-lg font-bold text-sky-300 mb-2">
                        {section.heading}
                      </h4>
                      <ul className="list-disc list-inside space-y-2 text-slate-300 text-sm sm:text-base leading-relaxed">
                        {section.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  {...areaReveal(0.1)}
                  className="flex flex-wrap gap-2 pt-4 border-t border-slate-800"
                >
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-semibold text-amber-200 bg-amber-500/10 rounded-full border border-amber-400/35"
                    >
                      {tech}
                    </span>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div>
          <motion.h2
            {...areaReveal(0.05)}
            className="text-2xl sm:text-3xl font-bold text-white mb-8 border-b-2 border-sky-400 pb-3 w-fit"
          >
            Education
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION_DATA.map((edu, index) => (
              <motion.div
                key={edu.degree}
                {...areaReveal((index % 2) * 0.12)}
                whileHover={{ y: -4 }}
                className="exec-card relative p-6 rounded-2xl border border-slate-700/80 hover:border-sky-400/75 transition-all duration-300 shadow-lg shadow-black/25 group"
              >
                <div className="hidden sm:block absolute -left-2.5 top-7 w-5 h-5 bg-sky-400 rounded-full border-4 border-[#060b16] group-hover:scale-125 transition-transform duration-300" />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-2">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-sky-300">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="text-amber-300 text-xs sm:text-sm font-bold bg-amber-500/10 border border-amber-400/35 rounded-full px-3 py-0.5 w-fit">
                    {edu.duration}
                  </span>
                </div>

                <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                  {edu.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
